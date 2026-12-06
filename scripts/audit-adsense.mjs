#!/usr/bin/env node
/**
 * 애드센스 '가치 없는 콘텐츠' 자체 점검.
 *
 *   npm run build        (먼저 빌드해야 합니다 — 검사 대상이 .next/server/app 의 HTML 입니다)
 *   npm run audit:adsense
 *
 * 심사자가 실제로 받는 것은 자바스크립트 없는 초기 HTML 이므로, 그 HTML 만 보고
 * 아래를 페이지 단위로 셉니다.
 *
 *   - 본문 글자 수(공백 제외)와 문단 수        → 상대적으로 얇은 페이지 찾기
 *   - 내부 링크 수(본문 안)                     → 고립 페이지 찾기
 *   - '계산 근거와 출처' 블록 유무              → E-E-A-T 신호
 *   - 기준 연도(2026) 표기 유무                 → 최신성 신호
 *   - JSON-LD 타입                              → 구조화 데이터 누락
 *   - canonical·meta description·h1             → 기본기
 *   - 제목·설명 중복                            → 템플릿 복제 신호
 *
 * 종료 코드 1 은 '고칠 것이 확실한' 실패(중복 제목·canonical 누락·깨진 내부 링크)
 * 가 있을 때만 돌려줍니다. 분량은 참고 지표라 실패로 처리하지 않습니다.
 *
 *   --json  결과를 JSON 으로 출력 (다른 스크립트에서 읽을 때)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP_HTML = path.join(ROOT, '.next', 'server', 'app');
const JSON_OUT = process.argv.includes('--json');

if (!fs.existsSync(APP_HTML)) {
  console.error('✗ .next/server/app 이 없습니다. 먼저 npm run build 를 실행하세요.');
  process.exit(2);
}

/** 얇은 페이지로 볼 본문 글자 수 (공백 제외) */
const THIN = 2000;

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (entry.name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

const stripTags = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");

const squash = (s) => s.replace(/\s+/g, '');
const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

/** 사이트맵의 경로·lastmod (sitemap.ts 를 정규식으로 읽음) */
function readSitemap() {
  const file = path.join(ROOT, 'src', 'app', 'sitemap.ts');
  if (!fs.existsSync(file)) return new Map();
  const src = fs.readFileSync(file, 'utf8');
  const map = new Map();
  for (const m of src.matchAll(/\{\s*path:\s*'([^']+)'[^}]*lastmod:\s*'([^']+)'/g)) {
    map.set(m[1], m[2]);
  }
  return map;
}

const sitemap = readSitemap();
const rows = [];
const brokenLinks = [];
const files = walk(APP_HTML);

/** 모든 라우트(빌드 산출물 기준) — 내부 링크 검사에 사용 */
const builtRoutes = new Set();
for (const file of files) {
  let route = '/' + path.relative(APP_HTML, file).replace(/\.html$/, '');
  route = route.replace(/\/index$/, '') || '/';
  builtRoutes.add(route);
}

/**
 * searchParams 를 읽는 페이지는 빌드 시 HTML 을 만들지 않고 요청 때 SSR 합니다.
 * 그런 라우트는 .html 이 없어서 위 집합에 안 들어오므로, 라우트 매니페스트를 함께 씁니다.
 */
const dynamicRoutes = new Set();
try {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, '.next', 'app-path-routes-manifest.json'), 'utf8'));
  for (const route of Object.values(manifest)) {
    if (typeof route !== 'string') continue;
    if (route.includes('[') || route.startsWith('/api') || route.startsWith('/embed')) continue;
    if (!builtRoutes.has(route)) dynamicRoutes.add(route);
  }
} catch {
  /* 매니페스트가 없으면 .html 기준으로만 검사 */
}
const allRoutes = new Set([...builtRoutes, ...dynamicRoutes]);

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  let route = '/' + path.relative(APP_HTML, file).replace(/\.html$/, '');
  route = route.replace(/\/index$/, '') || '/';
  if (route === '/_not-found' || route.startsWith('/_global') || route.startsWith('/_')) continue;

  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const main = mainMatch ? mainMatch[1] : html;
  const text = decode(stripTags(main)).replace(/\s+/g, ' ').trim();
  const chars = squash(text).length;
  const words = text ? text.split(/\s+/).length : 0;
  const paragraphs = (main.match(/<p[\s>]/gi) || []).length;
  const headings = (main.match(/<h[123][\s>]/gi) || []).length;

  /** 본문 안 내부 링크 (자기 자신 제외) */
  const internal = new Set();
  const external = new Set();
  for (const m of main.matchAll(/<a\s[^>]*href="([^"]+)"/gi)) {
    const href = decode(m[1]);
    if (href.startsWith('/') && !href.startsWith('//')) {
      if (href.startsWith('/_next') || href.startsWith('/api') || href.startsWith('/embed')) continue;
      const clean = href.split('#')[0].split('?')[0].replace(/\/$/, '') || '/';
      if (/\.[a-z0-9]{2,5}$/i.test(clean)) continue;
      if (clean !== route) internal.add(clean);
      if (!allRoutes.has(clean) && !brokenLinks.some((b) => b.href === clean)) {
        brokenLinks.push({ href: clean, from: route });
      }
    } else if (/^https?:\/\//.test(href)) {
      external.add(href);
    }
  }

  const ld = [];
  let faqCount = 0;
  for (const block of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(block[1].replace(/&quot;/g, '"'));
      const items = Array.isArray(data) ? data : [data];
      for (const item of items) {
        if (!item || !item['@type']) continue;
        ld.push(item['@type']);
        if (item['@type'] === 'FAQPage') faqCount += (item.mainEntity || []).length;
      }
    } catch {
      /* 깨진 JSON-LD 는 다른 스크립트에서 잡음 */
    }
  }

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  const canonical = decode((html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || '');
  const h1 = decode(stripTags((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '')).replace(/\s+/g, ' ').trim();
  const noindex = /<meta name="robots" content="[^"]*noindex/i.test(html);
  const hasSource = text.includes('계산 근거와 출처');
  const hasBasis = /2026년|2026년 기준|기준일|기준 시점/.test(text);
  const hasReview = /검수|검토|운영자|편집/.test(text);

  rows.push({
    route, chars, words, paragraphs, headings,
    internal: internal.size, external: external.size,
    ld: [...new Set(ld)], faqCount, title, desc, canonical, h1,
    noindex, hasSource, hasBasis, hasReview,
    lastmod: sitemap.get(route) || null,
    inSitemap: sitemap.has(route),
  });
}

const indexable = rows.filter((r) => !r.noindex);
const ko = indexable.filter((r) => !r.route.startsWith('/en'));
const en = indexable.filter((r) => r.route.startsWith('/en'));

const group = (arr, key) => {
  const map = new Map();
  for (const r of arr) {
    if (!r[key]) continue;
    if (!map.has(r[key])) map.set(r[key], []);
    map.get(r[key]).push(r.route);
  }
  return [...map.entries()].filter(([, v]) => v.length > 1);
};

const dupTitles = group(indexable, 'title');
const dupDescs = group(indexable, 'desc');
const missingCanonical = indexable.filter((r) => !r.canonical);
const missingDesc = indexable.filter((r) => !r.desc || r.desc.length < 50);
const missingH1 = indexable.filter((r) => !r.h1);
const notInSitemap = indexable.filter((r) => !r.inSitemap);
const sitemapNotBuilt = [...sitemap.keys()].filter((p) => !allRoutes.has(p));
const thinKo = ko.filter((r) => r.chars < THIN).sort((a, b) => a.chars - b.chars);
const thinEn = en.filter((r) => r.chars < THIN).sort((a, b) => a.chars - b.chars);
const noSource = ko.filter((r) => !r.hasSource && /^\/(salary|tax|pension|realestate|savings|loan|health|daily)/.test(r.route));
const noLd = indexable.filter((r) => r.ld.length === 0);
const noFaq = ko.filter((r) => r.faqCount === 0);
const noInternal = ko.filter((r) => r.internal === 0);

const summary = {
  checked: rows.length,
  indexable: indexable.length,
  ko: ko.length,
  en: en.length,
  thinKo: thinKo.length,
  thinEn: thinEn.length,
  brokenLinks,
  dupTitles: dupTitles.map(([k, v]) => ({ title: k, routes: v })),
  dupDescs: dupDescs.map(([k, v]) => ({ desc: k.slice(0, 60), routes: v })),
  missingCanonical: missingCanonical.map((r) => r.route),
  missingDesc: missingDesc.map((r) => ({ route: r.route, len: r.desc.length })),
  missingH1: missingH1.map((r) => r.route),
  notInSitemap: notInSitemap.map((r) => r.route),
  sitemapNotBuilt,
  dynamicRoutes: [...dynamicRoutes],
  noLd: noLd.map((r) => r.route),
  noFaq: noFaq.map((r) => r.route),
  noInternal: noInternal.map((r) => r.route),
  noSource: noSource.map((r) => r.route),
  rows,
};

if (JSON_OUT) {
  console.log(JSON.stringify(summary, null, 2));
  process.exit(0);
}

const line = (s = '') => console.log(s);
line(`검사 페이지: ${summary.checked} (색인 대상 ${summary.indexable} — 한국어 ${summary.ko}, 영문 ${summary.en})`);

line('\n1) 본문 분량 (공백 제외 글자 수)');
line(`   한국어 ${THIN}자 미만 ${thinKo.length}개`);
for (const r of thinKo) line(`   · ${String(r.chars).padStart(5)}자  ${r.route}  (문단 ${r.paragraphs}, 내부링크 ${r.internal})`);
line(`   영문 ${THIN}자 미만 ${thinEn.length}개 (noindex 정책이라 참고만)`);

line('\n2) E-E-A-T 신호');
line(`   계산 근거·출처 없음(한국어 계산기·허브): ${summary.noSource.length}개`);
line(`   기준 연도·기준일 표기 없음: ${ko.filter((r) => !r.hasBasis).length}개`);
line(`   JSON-LD 없음: ${summary.noLd.length}개  ${summary.noLd.slice(0, 8).join(', ')}`);
line(`   FAQ 없음(한국어): ${summary.noFaq.length}개  ${summary.noFaq.slice(0, 8).join(', ')}`);
line(`   본문 내부 링크 0개: ${summary.noInternal.length}개  ${summary.noInternal.slice(0, 8).join(', ')}`);

line('\n3) 기본기');
line(`   canonical 없음: ${summary.missingCanonical.length}개 ${summary.missingCanonical.slice(0, 6).join(', ')}`);
line(`   description 없음/짧음: ${summary.missingDesc.length}개`);
line(`   h1 없음: ${summary.missingH1.length}개 ${summary.missingH1.slice(0, 6).join(', ')}`);
line(`   제목 중복: ${summary.dupTitles.length}쌍`);
for (const d of summary.dupTitles.slice(0, 6)) line(`     - ${d.title.slice(0, 40)} : ${d.routes.join(' / ')}`);
line(`   설명 중복: ${summary.dupDescs.length}쌍`);
for (const d of summary.dupDescs.slice(0, 6)) line(`     - ${d.desc} : ${d.routes.join(' / ')}`);

line('\n4) 사이트맵·링크');
line(`   사이트맵 ${sitemap.size}개 · 색인 대상인데 사이트맵에 없음 ${summary.notInSitemap.length}개 ${summary.notInSitemap.slice(0, 8).join(', ')}`);
if (summary.dynamicRoutes.length) line(`   SSR 로만 제공(정적 HTML 없음) ${summary.dynamicRoutes.length}개: ${summary.dynamicRoutes.join(', ')}`);
if (summary.sitemapNotBuilt.length) line(`   사이트맵에 있으나 빌드 산출물 없음 ${summary.sitemapNotBuilt.length}개: ${summary.sitemapNotBuilt.join(', ')}`);
line(`   깨진 내부 링크(빌드 HTML 기준): ${summary.brokenLinks.length}개`);
for (const b of summary.brokenLinks.slice(0, 10)) line(`     - ${b.href} (from ${b.from})`);

const hardFail = summary.brokenLinks.length + summary.missingCanonical.length + summary.dupTitles.length;
line(hardFail ? '\n✗ 고칠 항목이 있습니다.' : '\n✓ 하드 실패 없음');
process.exit(hardFail ? 1 : 0);

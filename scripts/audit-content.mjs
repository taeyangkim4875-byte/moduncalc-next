#!/usr/bin/env node
/**
 * 본문 분량·FAQ 구조화 데이터 점검.
 *
 *   npm run build        (먼저 빌드해야 합니다 — 검사 대상이 .next/server/app 의 HTML 입니다)
 *   npm run audit:content
 *
 * 두 가지를 봅니다.
 *
 * 1) FAQ 구조화 데이터: JSON-LD 로 마크업한 질문이 그 페이지 HTML 의 본문에도 있는지.
 *    화면에 없는 Q&A 를 마크업하면 리치 결과에서 제외되거나 스팸으로 분류될 수 있어,
 *    "마크업 ⊆ 화면" 을 자동으로 확인합니다. (2026-12 감사에서 131개 페이지가 어긋나 있었음)
 * 2) 본문 분량: <main> 안의 실제 텍스트 글자 수. 계산기 본문이 2,000자 아래로 떨어지면
 *    얇은 페이지로 보고 목록에 올립니다. 리뷰용 참고 지표이고 실패로 처리하지는 않습니다.
 *
 * 종료 코드 1 은 1) 위반이 있을 때만 돌려줍니다.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP_HTML = path.join(ROOT, '.next', 'server', 'app');

if (!fs.existsSync(APP_HTML)) {
  console.error('✗ .next/server/app 이 없습니다. 먼저 npm run build 를 실행하세요.');
  process.exit(2);
}

/** 얇은 페이지 기준 (본문 글자 수, 공백 제외) */
const THIN_THRESHOLD = 2000;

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
const visibleText = (html) => squash(stripTags(html));

const rows = [];
const faqProblems = [];

for (const file of walk(APP_HTML)) {
  const html = fs.readFileSync(file, 'utf8');
  let route = '/' + path.relative(APP_HTML, file).replace(/\.html$/, '');
  route = route.replace(/\/index$/, '') || '/';
  if (route === '/_not-found' || route.startsWith('/_global')) continue;

  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const body = visibleText(mainMatch ? mainMatch[1] : html);
  const noindex = /<meta name="robots" content="noindex/i.test(html);

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  let faqMarked = 0;
  let faqPages = 0;
  const missing = [];
  for (const block of ldBlocks) {
    let data;
    try {
      data = JSON.parse(block[1].replace(/&quot;/g, '"'));
    } catch {
      continue;
    }
    const type = Array.isArray(data) ? null : data['@type'];
    if (type !== 'FAQPage') continue;
    faqPages += 1;
    for (const entity of data.mainEntity || []) {
      if (!entity.name) continue;
      faqMarked += 1;
      if (!body.includes(squash(entity.name).slice(0, 50))) missing.push(entity.name);
    }
  }

  if (missing.length) faqProblems.push({ route, missing });
  rows.push({ route, chars: body.length, noindex, faqMarked, faqPages });
}

const thin = rows.filter((r) => !r.noindex && r.chars < THIN_THRESHOLD).sort((a, b) => a.chars - b.chars);
const thinEn = thin.filter((r) => r.route.startsWith('/en'));
const thinKo = thin.filter((r) => !r.route.startsWith('/en'));
const dupFaq = rows.filter((r) => r.faqPages > 1);

console.log(`검사 페이지: ${rows.length}`);
console.log(`\n1) FAQ 구조화 데이터`);
if (faqProblems.length === 0) {
  console.log('   ✅ 마크업한 Q&A 가 모두 화면에 있습니다.');
} else {
  for (const p of faqProblems) {
    console.log(`   ✗ ${p.route} — 화면에 없는 문항 ${p.missing.length}개 (예: ${p.missing[0].slice(0, 40)})`);
  }
}
if (dupFaq.length) {
  for (const r of dupFaq) console.log(`   ✗ ${r.route} — FAQPage 마크업이 ${r.faqPages}개`);
}

console.log(`\n2) 본문 분량 (색인 대상 ${rows.filter((r) => !r.noindex).length}개 중 ${THIN_THRESHOLD}자 미만)`);
console.log(`   한국어 ${thinKo.length}개 · 영문 ${thinEn.length}개`);
for (const r of thin.slice(0, 20)) console.log(`   · ${String(r.chars).padStart(5)}자 ${r.route}`);

const failed = faqProblems.length > 0 || dupFaq.length > 0;
console.log(failed ? '\n✗ FAQ 구조화 데이터 점검 실패' : '\n✓ FAQ 구조화 데이터 점검 통과');
process.exit(failed ? 1 : 0);

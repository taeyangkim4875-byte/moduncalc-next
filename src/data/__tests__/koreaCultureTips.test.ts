import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { getEnCalcs, getCalc } from '../calculators';
import { KOREA_CULTURE_TIPS, getKoreaCultureTip } from '../koreaCultureTips';

const root = path.resolve(__dirname, '../../..');

describe('영문 한국 문화 팁 (koreaCultureTips)', () => {
  it('영문 계산기 46곳 모두에 팁이 있다', () => {
    const routes = getEnCalcs().map(c => c.href);
    expect(routes.length).toBe(46);
    for (const route of routes) {
      const tip = getKoreaCultureTip(route);
      expect(tip, `${route} 팁 없음`).toBeTruthy();
      expect(tip!.title.trim().length, `${route} 제목`).toBeGreaterThan(8);
      expect(tip!.body.trim().length, `${route} 본문`).toBeGreaterThan(60);
      expect(tip!.emoji.length).toBeGreaterThan(0);
    }
  });

  it('팁 키는 모두 영문 계산기 경로다', () => {
    const routes = new Set(getEnCalcs().map(c => c.href));
    for (const key of Object.keys(KOREA_CULTURE_TIPS)) {
      expect(routes.has(key), `${key} 는 영문 계산기가 아님`).toBe(true);
    }
  });

  it('가이드 링크는 실제 존재하는 /en/guide/* 페이지다', () => {
    for (const [route, tip] of Object.entries(KOREA_CULTURE_TIPS)) {
      if (!tip.guide) continue;
      expect(tip.guide.href.startsWith('/en/guide/'), `${route} guide`).toBe(true);
      const slug = tip.guide.href.replace('/en/guide/', '');
      const target = path.resolve(root, `src/app/en/guide/${slug}/page.tsx`);
      expect(existsSync(target), `${route} → ${tip.guide.href} 페이지 없음`).toBe(true);
      expect(tip.guide.label.trim().length).toBeGreaterThan(3);
    }
  });

  it('도구 링크는 영문 계산기를 가리키고 자기 자신은 아니다', () => {
    for (const [route, tip] of Object.entries(KOREA_CULTURE_TIPS)) {
      if (!tip.tool) continue;
      expect(tip.tool.href.startsWith('/en/'), `${route} tool`).toBe(true);
      expect(getCalc(tip.tool.href), `${route} → ${tip.tool.href} 없음`).toBeTruthy();
      expect(tip.tool.href).not.toBe(route);
      expect(tip.tool.label.trim().length).toBeGreaterThan(2);
    }
  });

  it('모든 계산기 페이지가 KoreaCultureTip 을 실제로 렌더한다', () => {
    for (const calc of getEnCalcs()) {
      const slug = calc.href.replace('/en/', '');
      const page = readFileSync(
        path.resolve(root, `src/app/en/${slug}/page.tsx`),
        'utf8',
      );
      expect(page.includes(`<KoreaCultureTip route="${calc.href}" />`), `${slug} 누락`).toBe(true);
    }
  });
});

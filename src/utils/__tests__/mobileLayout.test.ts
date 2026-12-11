import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

/**
 * 모바일 레이아웃 회귀 테스트.
 *
 * 2026-12-12 점검에서 실제로 났던 넘침은 딱 두 가지였다.
 *   1) flex 안의 input 이 min-width:auto 로 "제 최소 폭(20자)"을 주장해
 *      '입력 + 단위' 한 줄이 카드 밖으로 39px 삐져나갔다 — 계산기 82개 페이지.
 *   2) 검색창 래퍼에 min-w-0 이 없어 '내 정보' 버튼과 함께 화면을 넘겼다.
 * 브라우저 없이 눈으로 잡기 어려운 종류라, 소스가 그 규칙을 지키는지 여기서 막는다.
 * (실제 픽셀 검증은 배포 후 375×812 라이브 스크린샷으로 확인한다.)
 */

const root = path.resolve(__dirname, '../../..');
const read = (rel: string) => readFileSync(path.join(root, rel), 'utf8');

describe('전역 넘침 방지 규칙', () => {
  const css = read('src/app/globals.css');

  it('폼 요소의 flex 최소 폭을 0 으로 낮춘다', () => {
    expect(css).toMatch(/input,\s*select,\s*textarea\s*\{\s*min-width:\s*0;?\s*\}/);
  });

  it('문서 수준의 가로 넘침 안전망이 있다', () => {
    expect(css).toMatch(/html\s*\{\s*overflow-x:\s*clip;?\s*\}/);
  });

  it('모바일 입력 글자 크기를 16px 로 보장한다(아이폰 포커스 확대 방지)', () => {
    expect(css).toMatch(/@media \(hover: none\) and \(pointer: coarse\)/);
    expect(css).toMatch(/font-size:\s*16px/);
  });

  it('표 칸에 좌우 최소 여백이 있다(숫자와 옆 칸 글자가 붙지 않게)', () => {
    expect(css).toMatch(/table :where\(th, td\)\s*\{\s*padding-inline:\s*6px;?\s*\}/);
  });
});

describe('검색창', () => {
  const src = read('src/components/SearchBar.tsx');

  it('flex-1 래퍼에 min-w-0 이 있다', () => {
    expect(src).toMatch(/className="relative min-w-0 flex-1"/);
  });

  it('입력란도 min-w-0 을 갖는다', () => {
    expect(src).toMatch(/w-full min-w-0 rounded-2xl/);
  });

  it('검색 입력에 모바일 검색 키가 붙는다', () => {
    expect(src).toContain('enterKeyHint="search"');
  });
});

describe('숫자 입력 공통 컴포넌트', () => {
  const field = read('src/components/NumberField.tsx');

  it('type=text + inputMode 로 숫자 키패드를 띄운다', () => {
    expect(field).toContain('type="text"');
    expect(field).toMatch(/inputMode=\{decimals > 0 \? 'decimal' : 'numeric'\}/);
  });

  it('입력란이 flex 안에서 줄어들 수 있다', () => {
    expect(field).toMatch(/className="min-w-0 flex-1 rounded-xl/);
  });

  it('프리셋·지우기 버튼이 손가락 크기(40px/36px)를 지킨다', () => {
    expect(field).toContain('min-h-[40px]');
    expect(field).toMatch(/h-9 w-9/);
  });

  it('프리셋 활성 상태가 실제 클래스로 계산된다(템플릿 리터럴)', () => {
    // className="...${...}" 처럼 따옴표로 열면 조건이 문자열로 굳어 활성 색이 사라진다.
    expect(field).toMatch(/className=\{`flex min-h-\[40px\][\s\S]*?\$\{[\s\S]*?bg-\[var\(--primary\)\]/);
  });

  it('슬라이더는 24px 높이로 잡기 쉽게 둔다', () => {
    expect(field).toContain('h-6 w-full cursor-pointer');
  });
});

describe('공용 입력 컴포넌트가 하나의 구현을 쓴다', () => {
  it('SliderInput 은 NumberField 에 위임한다', () => {
    const src = read('src/components/SliderInput.tsx');
    expect(src).toContain("from './NumberField'");
    expect(src).not.toMatch(/<input\s+type="number"/);
  });

  it('MoneyInput 은 천 단위 표시를 켜고 NumberField 에 위임한다', () => {
    const src = read('src/components/MoneyInput.tsx');
    expect(src).toContain("from './NumberField'");
    expect(src).toMatch(/^\s*thousand$/m);
    expect(src).not.toMatch(/<input/);
  });
});

describe('주요 계산기가 공용 입력을 쓴다', () => {
  const pages: [string, RegExp][] = [
    ['src/app/daily/pyeong/PyeongCalc.tsx', /NumberField/],
    ['src/app/health/water/WaterIntakeCalc.tsx', /NumberField/],
    ['src/app/daily/gold/GoldCalc.tsx', /NumberField/],
    ['src/app/salary/live/LiveCounter.tsx', /NumberField/],
    ['src/app/loan/LoanCalculator.tsx', /SliderInput/],
    ['src/app/realestate/convert/ConvertCalc.tsx', /NumberField/],
  ];

  for (const [file, pattern] of pages) {
    it(`${file} — 공용 입력 사용, 맨 flex-1 input 없음`, () => {
      const src = read(file);
      expect(src).toMatch(pattern);
      // 예전 넘침 패턴: flex-1 을 단 input 을 직접 그리는 것
      expect(src).not.toMatch(/<input[^>]*className="[^"]*\bflex-1\b/);
    });
  }
});

describe('제휴 카드는 계산 결과 바로 뒤에 온다', () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap(name => {
      const full = path.join(dir, name);
      return statSync(full).isDirectory() ? walk(full) : full.endsWith('.tsx') ? [full] : [];
    });

  const appFiles = walk(path.join(root, 'src/app'));
  const pagesWithCard = appFiles.filter(f => readFileSync(f, 'utf8').includes('<AffiliateCard'));

  it('제휴 카드가 붙은 페이지가 15개 이상이다', () => {
    expect(pagesWithCard.length).toBeGreaterThanOrEqual(15);
  });

  it('모든 페이지가 카드를 계산기 컴포넌트의 afterResult 슬롯으로 넘긴다', () => {
    for (const file of pagesWithCard) {
      const src = readFileSync(file, 'utf8');
      // 계산기 컴포넌트가 자체 FAQ·면책 카드를 들고 있어서, 페이지 끝에 두면
      // 카드가 FAQ 아래로 밀린다. 슬롯으로 넘겨 결과 카드 바로 뒤에 그린다.
      expect(src, path.relative(root, file)).toMatch(/afterResult=\{<AffiliateCard route="[^"]+" \/>\}/);
    }
  });

  it('슬롯은 계산기 안에서 FAQ·면책 카드보다 앞에 그려진다', () => {
    for (const file of appFiles) {
      const src = readFileSync(file, 'utf8');
      if (!src.includes('{afterResult}')) continue;
      const slot = src.indexOf('{afterResult}');
      const faq = src.indexOf('이 계산기는요');
      const faq2 = src.indexOf('자주 묻는 질문');
      const limit = [faq, faq2].filter(i => i > -1).sort((a, b) => a - b)[0];
      if (limit === undefined) continue;
      expect(slot, path.relative(root, file)).toBeLessThan(limit);
    }
  });
});

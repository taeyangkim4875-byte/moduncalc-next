import { describe, it, expect } from 'vitest';
import { koCount, realityComparison, shortWon } from '../reality';

describe('shortWon', () => {
  it('만원 미만은 그대로', () => {
    expect(shortWon(4200)).toBe('4,200원');
  });
  it('만원 단위는 만/원으로 나눠 쓴다', () => {
    expect(shortWon(42000)).toBe('4만 2,000원');
    expect(shortWon(600000)).toBe('60만원');
  });
  it('억 단위', () => {
    expect(shortWon(123_000_000)).toBe('1억 2,300만원');
  });
});

describe('koCount', () => {
  it('한 자리', () => {
    expect(koCount(1)).toBe('한');
    expect(koCount(2)).toBe('두');
    expect(koCount(3)).toBe('세');
  });
  it('두 자리', () => {
    expect(koCount(10)).toBe('열');
    expect(koCount(21)).toBe('스물한');
  });
});

describe('realityComparison', () => {
  it('4만 2천원은 치킨 두 마리', () => {
    expect(realityComparison(42000)).toBe('치킨 두 마리 값이에요.');
  });
  it('600만원은 유럽 여행 한 번', () => {
    expect(realityComparison(6_000_000)).toBe('유럽 여행 한 번 값이에요.');
  });
  it('작은 금액도 단위를 찾는다', () => {
    expect(realityComparison(3000)).toBe('라면 세 봉지 값이에요.');
  });
  it('1,200원 미만은 표시하지 않는다', () => {
    expect(realityComparison(900)).toBeNull();
    expect(realityComparison(0)).toBeNull();
    expect(realityComparison(NaN)).toBeNull();
  });
});

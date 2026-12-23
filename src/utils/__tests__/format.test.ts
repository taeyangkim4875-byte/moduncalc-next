import { describe, it, expect } from 'vitest';
import { compactWon, won, fmtSalary, manWon, fmtPct } from '../format';

describe('compactWon — 한도·큰 금액 표기', () => {
  it('1억 이상은 억원(소수 첫째 자리, .0 생략)', () => {
    expect(compactWon(100000000)).toBe('1억원');
    expect(compactWon(261826551)).toBe('2.6억원');
    expect(compactWon(150000000)).toBe('1.5억원');
    expect(compactWon(187884460)).toBe('1.9억원');
  });

  it('1억 미만은 만원, 1만원 미만은 원', () => {
    expect(compactWon(37121633)).toBe('3,712만원');
    expect(compactWon(99999999)).toBe('1억원');
    expect(compactWon(99940000)).toBe('9,994만원');
    expect(compactWon(9999)).toBe('9,999원');
    expect(compactWon(5000)).toBe('5,000원');
    expect(compactWon(0)).toBe('0원');
  });

  it('음수·NaN 은 절댓값 기준으로 표기(부호는 호출부가 붙인다)', () => {
    expect(compactWon(-37121633)).toBe('3,712만원');
    expect(compactWon(Number.NaN)).toBe('0원');
  });

  it('DSR 한도 차이 배지 표기 예: 원 단위 나열 대신 억·만원', () => {
    const diff = 37121633;
    expect(`+${compactWon(Math.abs(diff))}`).toBe('+3,712만원');
  });
});

describe('기존 포맷 함수 회귀', () => {
  it('won / manWon / fmtSalary / fmtPct', () => {
    expect(won(1432246)).toBe('1,432,246원');
    expect(manWon(43200000)).toBe('4,320만');
    expect(fmtSalary(4500)).toBe('4,500만');
    expect(fmtSalary(12000)).toBe('1억 2,000만');
    expect(fmtSalary(10000)).toBe('1억');
    expect(fmtPct(0.5)).toBe('0.50');
    expect(fmtPct(4.25)).toBe('4.3');
    expect(fmtPct(45.2)).toBe('45');
  });
});

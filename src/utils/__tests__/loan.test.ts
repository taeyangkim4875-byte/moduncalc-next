import { describe, it, expect } from 'vitest';
import { calcLoan } from '../loan';

describe('calcLoan', () => {
  it('3억·연 4%·30년 — 원리금균등과 원금균등', () => {
    const r = calcLoan(30000, 4, 30, 0);
    expect(Math.round(r.eqMonthly)).toBe(1432246);
    expect(Math.round(r.eqTotalInterest)).toBe(215608519);
    expect(Math.round(r.eqTotal)).toBe(515608519);
    expect(Math.round(r.prFirst)).toBe(1833333);
    expect(Math.round(r.prLast)).toBe(836111);
    expect(Math.round(r.prTotalInterest)).toBe(180500000);
    expect(Math.round(r.saving)).toBe(35108519);
    expect(r.payMonths).toBe(360);
  });

  it('거치기간 이자는 총 이자·총 상환액에 그대로 더해진다', () => {
    const grace = calcLoan(30000, 4, 30, 12);
    const expectedGrace = 30000 * 10000 * (0.04 / 12) * 12;
    expect(Math.round(grace.graceInterest)).toBe(Math.round(expectedGrace));
    expect(grace.payMonths).toBe(348);
    /* 총 상환액 = 원금 + (거치기간 이자 + 원금 상환 348개월의 납입액 − 원금) */
    expect(Math.round(grace.eqTotal)).toBe(
      Math.round(30000 * 10000 + grace.eqMonthly * 348 - 30000 * 10000 + grace.graceInterest),
    );
  });

  it('금리가 0%면 이자가 붙지 않는다', () => {
    const r = calcLoan(1200, 0, 1, 0);
    expect(r.eqTotalInterest).toBe(0);
    expect(r.prTotalInterest).toBe(0);
    expect(Math.round(r.eqMonthly)).toBe(1000000);
  });

  it('숫자가 아닌 입력은 0으로 방어한다', () => {
    const r = calcLoan(NaN, NaN, NaN, NaN);
    expect(Number.isFinite(r.eqMonthly)).toBe(true);
    expect(r.eqMonthly).toBe(0);
    expect(r.eqTotalInterest).toBe(0);
  });

  it('거치기간이 기간보다 길면 원금 상환 개월을 1개월 이상 남긴다', () => {
    const r = calcLoan(1000, 5, 1, 120);
    expect(r.payMonths).toBeGreaterThanOrEqual(1);
  });
});

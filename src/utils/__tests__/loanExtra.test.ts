import { describe, it, expect } from 'vitest';
import { calcLoan, calcExtraRepayment } from '../loan';

describe('월 추가 상환 계산', () => {
  it('추가 상환이 0원이면 기본 상환과 총 이자가 같다', () => {
    const base = calcLoan(30000, 3.5, 30, 0);
    const extra = calcExtraRepayment(30000, 3.5, 30, 0, 0);
    expect(extra.baseInterest).toBeCloseTo(base.eqTotalInterest, 2);
    expect(extra.newInterest).toBeCloseTo(base.eqTotalInterest, 2);
    expect(extra.savedInterest).toBeCloseTo(0, 2);
    expect(extra.newMonths).toBe(360);
    expect(extra.monthlyPayment).toBeCloseTo(base.eqMonthly, 6);
  });

  it('매달 50만원을 더 갚으면 이자와 기간이 줄어든다', () => {
    const base = calcLoan(30000, 3.5, 30, 0);
    const extra = calcExtraRepayment(30000, 3.5, 30, 0, 50);
    expect(extra.monthlyPayment).toBeCloseTo(base.eqMonthly + 500000, 6);
    expect(extra.newInterest).toBeLessThan(base.eqTotalInterest);
    expect(extra.savedInterest).toBeCloseTo(base.eqTotalInterest - extra.newInterest, 4);
    expect(extra.newMonths).toBeLessThan(360);
    expect(extra.newMonths).toBeGreaterThan(0);
    expect(extra.savedMonths).toBe(360 - extra.newMonths);
  });

  it('추가 상환액이 클수록 이자를 더 아낀다', () => {
    const small = calcExtraRepayment(30000, 4.0, 30, 0, 20);
    const big = calcExtraRepayment(30000, 4.0, 30, 0, 80);
    expect(big.newInterest).toBeLessThan(small.newInterest);
    expect(big.newMonths).toBeLessThanOrEqual(small.newMonths);
  });

  it('거치기간이 있으면 거치 이자도 총 이자에 포함된다', () => {
    const grace = calcExtraRepayment(10000, 4.0, 10, 12, 0);
    const noGrace = calcExtraRepayment(10000, 4.0, 10, 0, 0);
    expect(grace.newInterest).toBeGreaterThan(noGrace.newInterest);
  });

  it('금액이 0이면 0을 돌려준다', () => {
    const r = calcExtraRepayment(0, 4.0, 30, 0, 50);
    expect(r.newInterest).toBe(0);
    expect(r.newMonths).toBe(0);
  });
});

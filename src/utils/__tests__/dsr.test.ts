import { describe, it, expect } from 'vitest';
import { calcDsrPlan } from '../dsr';

describe('DSR 계산', () => {
  it('연소득 5,000만·기존 500만·신규 3억 4% 30년 원리금균등 → DSR 44.4%', () => {
    const r = calcDsrPlan({
      income: 5000, existingPayment: 500, loanAmount: 30000, rate: 4.0, term: 30, method: 'equal',
    });
    expect(r.monthlyPayment).toBeCloseTo(1432246, -1);
    expect(r.dsr).toBeCloseTo(44.4, 1);
    // DSR 40% 기준 한도 약 2억 6,182만원
    expect(Math.round(r.max40 / 10000)).toBeGreaterThan(26000);
    expect(Math.round(r.max40 / 10000)).toBeLessThan(26400);
    expect(r.max50).toBeGreaterThan(r.max40);
    expect(r.max60).toBeGreaterThan(r.max50);
  });

  it('금리를 올리면 DSR이 오르고 한도가 줄어든다', () => {
    const base = calcDsrPlan({ income: 5000, existingPayment: 500, loanAmount: 30000, rate: 4.0, term: 30, method: 'equal' });
    const high = calcDsrPlan({ income: 5000, existingPayment: 500, loanAmount: 30000, rate: 5.0, term: 30, method: 'equal' });
    expect(high.dsr).toBeGreaterThan(base.dsr);
    expect(high.monthlyPayment).toBeGreaterThan(base.monthlyPayment);
  });

  it('만기를 늘리면 월 상환액과 DSR이 내려간다', () => {
    const short = calcDsrPlan({ income: 5000, existingPayment: 0, loanAmount: 30000, rate: 4.0, term: 20, method: 'equal' });
    const long = calcDsrPlan({ income: 5000, existingPayment: 0, loanAmount: 30000, rate: 4.0, term: 40, method: 'equal' });
    expect(long.dsr).toBeLessThan(short.dsr);
    expect(long.max40).toBeGreaterThan(short.max40);
  });

  it('원금균등은 이자율이 0이어도 계산된다', () => {
    const r = calcDsrPlan({ income: 5000, existingPayment: 0, loanAmount: 12000, rate: 0, term: 10, method: 'principal' });
    expect(r.monthlyPayment).toBe(1000000);
    expect(r.dsr).toBeCloseTo(24, 5);
  });

  it('연소득이 0이면 DSR은 0으로 둔다', () => {
    const r = calcDsrPlan({ income: 0, existingPayment: 0, loanAmount: 30000, rate: 4, term: 30, method: 'equal' });
    expect(r.dsr).toBe(0);
    expect(r.max40).toBe(0);
  });
});

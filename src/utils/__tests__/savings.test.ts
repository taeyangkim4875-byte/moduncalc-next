import { describe, it, expect } from 'vitest';
import {
  calcDoyakPlan,
  calcMiraePlan,
  calcCompoundPlan,
  dohyakTier,
  dohyakSchedule,
  rentInterestSchedule,
  miraeType,
  rentInterest,
} from '../savings';

describe('청년도약계좌 계산', () => {
  it('총급여 구간별 정부기여금 한도·비율', () => {
    expect(dohyakTier(2400)?.ratio).toBe(0.06);
    expect(dohyakTier(3000)?.ratio).toBe(0.046);
    expect(dohyakTier(3000)?.limit).toBe(500000);
    expect(dohyakTier(4800)?.ratio).toBe(0.037);
    expect(dohyakTier(6000)?.ratio).toBe(0.03);
    expect(dohyakTier(7000)?.ratio).toBe(0);
    expect(dohyakTier(8000)).toBeNull();
  });

  it('월 70만원·총급여 3,000만원 5년 만기 — 원금·기여금·이자', () => {
    const plan = calcDoyakPlan({
      pay: 70, salary: 3000, baseRate: 4.5, varRate: 3.0, dohyakBonus: 1.5, bonusStart: 13,
    });
    expect(plan.ok).toBe(true);
    expect(plan.principal).toBe(700000 * 60);
    expect(plan.contrib).toBeCloseTo(500000 * 0.046 * 60, 0);
    expect(plan.monthlyContrib).toBeCloseTo(23000, 5);

    // 같은 값을 계산기 본체와 같은 방식으로 따로 계산해 대조
    const incomeBonus = 0; // 3,000만원 > 2,400만원
    const sched = dohyakSchedule(4.5, 3.0, 1.5, incomeBonus, 13);
    const expectedInterest =
      rentInterestSchedule(700000, sched) + rentInterestSchedule(23000, sched);
    expect(plan.interest).toBeCloseTo(expectedInterest, 4);
    expect(plan.total).toBeCloseTo(plan.principal + plan.contrib + plan.interest, 4);
  });

  it('총급여 7,500만원 초과는 기여금 없음', () => {
    const plan = calcDoyakPlan({
      pay: 70, salary: 8000, baseRate: 4.5, varRate: 3.0, dohyakBonus: 1.5, bonusStart: 13,
    });
    expect(plan.ok).toBe(false);
    expect(plan.total).toBe(0);
  });
});

describe('청년미래적금 계산', () => {
  it('우대형·일반형·비과세형 구분', () => {
    expect(miraeType(3000, 75, 3, false).type).toBe('우대형');
    expect(miraeType(3000, 170, 3, false).type).toBe('일반형');
    expect(miraeType(5000, 150, 3, false).type).toBe('일반형');
    expect(miraeType(6500, 100, 3, false).type).toBe('비과세형');
    expect(miraeType(8000, 100, 3, false).type).toBe('이용불가');
  });

  it('월 50만원·연 8% 우대형 — 기여금·이자', () => {
    const plan = calcMiraePlan({ pay: 50, salary: 3000, size: 3, houseIncome: 400, dual: false, totalRate: 8 });
    expect(plan.ok).toBe(true);
    expect(plan.type).toBe('우대형');
    expect(plan.principal).toBe(500000 * 36);
    expect(plan.contrib).toBeCloseTo(60000 * 36, 0);
    const expectedInterest = rentInterest(500000, 0.08, 36) + rentInterest(60000, 0.08, 36);
    expect(plan.interest).toBeCloseTo(expectedInterest, 4);
    expect(plan.total).toBeCloseTo(plan.principal + plan.contrib + plan.interest, 4);
  });

  it('납입액은 월 50만원까지만 반영', () => {
    const a = calcMiraePlan({ pay: 50, salary: 3000, size: 3, houseIncome: 400, dual: false, totalRate: 8 });
    const b = calcMiraePlan({ pay: 80, salary: 3000, size: 3, houseIncome: 400, dual: false, totalRate: 8 });
    expect(b.total).toBeCloseTo(a.total, 4);
  });
});

describe('복리 계산', () => {
  it('1,000만원·연 7%·10년은 약 1,967만원', () => {
    const plan = calcCompoundPlan({ principalMan: 1000, monthlyMan: 0, ratePct: 7, years: 10 });
    expect(plan.compoundTotal).toBeCloseTo(10000000 * Math.pow(1.07, 10), 2);
    expect(plan.compoundTotal / 10000).toBeGreaterThan(1960);
    expect(plan.compoundTotal / 10000).toBeLessThan(1975);
    expect(plan.invested).toBe(10000000);
    expect(plan.profit).toBeCloseTo(plan.compoundTotal - plan.invested, 4);
    expect(plan.doubleYears).toBeCloseTo(72 / 7, 5);
  });

  it('월 적립액을 늘리면 최종 금액이 커진다', () => {
    const base = calcCompoundPlan({ principalMan: 1000, monthlyMan: 100, ratePct: 7, years: 10 });
    const more = calcCompoundPlan({ principalMan: 1000, monthlyMan: 120, ratePct: 7, years: 10 });
    expect(more.compoundTotal).toBeGreaterThan(base.compoundTotal);
    expect(more.invested).toBeGreaterThan(base.invested);
    // 기간이 길수록 단리 대비 복리 효과가 커진다
    const long = calcCompoundPlan({ principalMan: 1000, monthlyMan: 100, ratePct: 7, years: 20 });
    expect(long.compoundTotal - long.simpleTotal).toBeGreaterThan(base.compoundTotal - base.simpleTotal);
  });
});

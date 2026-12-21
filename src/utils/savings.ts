/**
 * 저축·복리 계산 — UI 비의존 순수 함수.
 *
 * 청년도약계좌(/savings/doyak), 청년미래적금(/savings/mirae), 복리(/daily/compound)의
 * 결과 카드와 A/B 시뮬레이터가 같은 함수를 쓴다. 슬라이더를 0으로 두면 두 숫자가
 * 정확히 일치한다.
 *
 * 금액 단위: 입력은 만원, 출력은 원.
 */

export type DoyakTier = { limit: number; ratio: number; label: string; desc: string };

export function dohyakTier(salaryMan: number): DoyakTier | null {
  const s = Number.isFinite(salaryMan) ? salaryMan : 0;
  if (s <= 2400) return { limit: 400000, ratio: 0.06, label: '총급여 2,400만 이하', desc: '월 최대 2.4만원' };
  if (s <= 3600) return { limit: 500000, ratio: 0.046, label: '총급여 3,600만 이하', desc: '월 최대 2.3만원' };
  if (s <= 4800) return { limit: 600000, ratio: 0.037, label: '총급여 4,800만 이하', desc: '월 최대 2.22만원' };
  if (s <= 6000) return { limit: 700000, ratio: 0.03, label: '총급여 6,000만 이하', desc: '월 최대 2.1만원' };
  if (s <= 7500) return { limit: 0, ratio: 0, label: '비과세만 적용', desc: '기여금 없음' };
  return null;
}

/** 개월별 연이율(%) 배열 — 1~36개월 기본금리, 37~60개월 변동금리. */
export function dohyakSchedule(
  baseRate: number,
  varRate: number,
  bonus: number,
  incomeBonus: number,
  startMonth: number,
): number[] {
  const arr: number[] = [];
  for (let m = 1; m <= 60; m++) {
    const base = m <= 36 ? baseRate : varRate;
    const bn = m >= startMonth ? bonus : 0;
    arr.push((base + bn + incomeBonus) / 100);
  }
  return arr;
}

export function dohyakRateSegments(
  baseRate: number,
  varRate: number,
  bonus: number,
  incomeBonus: number,
  startMonth: number,
) {
  const bounds = [...new Set([1, startMonth, 37].filter(x => x >= 1 && x <= 60))].sort((a, b) => a - b);
  return bounds.map((from, i) => {
    const to = i + 1 < bounds.length ? bounds[i + 1] - 1 : 60;
    const base = from <= 36 ? baseRate : varRate;
    const bn = from >= startMonth ? bonus : 0;
    return { from, to, rate: base + bn + incomeBonus };
  });
}

/** 매달 같은 금액을 넣었을 때의 단리 적수 이자 (연이율 배열 기준). */
export function rentInterestSchedule(monthly: number, rateArr: number[]): number {
  const n = rateArr.length;
  let acc = 0;
  for (let m = 1; m <= n; m++) acc += (rateArr[m - 1] / 12) * (n - m + 1);
  return monthly * acc;
}

export interface DoyakPlanInput {
  /** 월 납입액 (만원) */
  pay: number;
  /** 본인 총급여 (연, 만원) */
  salary: number;
  baseRate: number;
  varRate: number;
  dohyakBonus: number;
  bonusStart: number;
}

export interface DoyakPlan {
  ok: boolean;
  tier: DoyakTier | null;
  payWon: number;
  /** 매달 쌓이는 정부 기여금 (원) */
  monthlyContrib: number;
  principal: number;
  contrib: number;
  interest: number;
  total: number;
  schedule: number[];
}

export function calcDoyakPlan(input: DoyakPlanInput): DoyakPlan {
  const tier = dohyakTier(input.salary || 0);
  const payM = Math.max(0, (input.pay || 0) * 10000);
  if (!tier) {
    return { ok: false, tier: null, payWon: payM, monthlyContrib: 0, principal: 0, contrib: 0, interest: 0, total: 0, schedule: [] };
  }
  const incomeBonus = (input.salary || 0) <= 2400 ? 0.5 : 0;
  const schedule = dohyakSchedule(input.baseRate, input.varRate, input.dohyakBonus, incomeBonus, input.bonusStart);
  const cm = Math.min(payM, tier.limit) * tier.ratio;
  const principal = payM * 60;
  const contrib = cm * 60;
  const interest = rentInterestSchedule(payM, schedule) + rentInterestSchedule(cm, schedule);
  return {
    ok: true,
    tier,
    payWon: payM,
    monthlyContrib: cm,
    principal,
    contrib,
    interest,
    total: principal + contrib + interest,
    schedule,
  };
}

/* ── 청년미래적금 ───────────────────────────────────────── */

export const MIRAE_MONTHS = 36;
export const MIRAE_PAY_CAP = 500000;
export const MIRAE_MEDIAN_2026: Record<number, number> = {
  1: 2564238, 2: 4199292, 3: 5359036, 4: 6494738, 5: 7556719, 6: 8555952,
};

export function rentInterest(monthly: number, annualRate: number, months: number): number {
  return monthly * (annualRate / 12) * months * (months + 1) / 2;
}

export function miraeType(salaryMan: number, medianRatioPct: number, size: number, dual: boolean) {
  if (salaryMan > 7500) return { type: '이용불가', rate: 0, cap: 0, label: '' };
  const ec = size === 2 ? 250 : 200;
  if (medianRatioPct > ec) return { type: '이용불가', rate: 0, cap: 0, label: '' };
  let uc = 150;
  if (dual && size === 2) uc = 200;
  if (salaryMan <= 3600 && medianRatioPct <= uc) return { type: '우대형', rate: 0.12, cap: 60000, label: '우대형 (납입액 12%)' };
  let nc = 200; if (size === 2) nc = 250;
  if (salaryMan <= 6000 && medianRatioPct <= nc) return { type: '일반형', rate: 0.06, cap: 30000, label: '일반형 (납입액 6%)' };
  return { type: '비과세형', rate: 0, cap: 0, label: '비과세만 (기여금 없음)' };
}

export interface MiraePlanInput {
  /** 월 납입액 (만원) */
  pay: number;
  salary: number;
  size: number;
  houseIncome: number;
  dual: boolean;
  /** 기본 + 우대 합산 연이율(%) */
  totalRate: number;
}

export interface MiraePlan {
  ok: boolean;
  type: string;
  label: string;
  payWon: number;
  rate: number;
  principal: number;
  contrib: number;
  interest: number;
  total: number;
}

export function calcMiraePlan(input: MiraePlanInput): MiraePlan {
  const median = MIRAE_MEDIAN_2026[input.size];
  const mr = median ? ((input.houseIncome || 0) * 10000 / median * 100) : 0;
  const mt = miraeType(input.salary || 0, mr, input.size, input.dual);
  const payWon = Math.min(Math.max(0, (input.pay || 0) * 10000), MIRAE_PAY_CAP);
  if (mt.type === '이용불가') {
    return { ok: false, type: mt.type, label: '', payWon, rate: input.totalRate, principal: 0, contrib: 0, interest: 0, total: 0 };
  }
  const rate = (input.totalRate || 0) / 100;
  const cm = Math.min(payWon * mt.rate, mt.cap);
  const principal = payWon * MIRAE_MONTHS;
  const contrib = cm * MIRAE_MONTHS;
  const interest = rentInterest(payWon, rate, MIRAE_MONTHS) + rentInterest(cm, rate, MIRAE_MONTHS);
  return {
    ok: true,
    type: mt.type,
    label: mt.label,
    payWon,
    rate: input.totalRate,
    principal,
    contrib,
    interest,
    total: principal + contrib + interest,
  };
}

/* ── 복리 ───────────────────────────────────────────────── */

export interface CompoundInput {
  /** 초기 원금 (만원) */
  principalMan: number;
  /** 월 적립액 (만원) */
  monthlyMan: number;
  /** 연 수익률 (%) */
  ratePct: number;
  /** 투자 기간 (년) */
  years: number;
}

export interface CompoundPlan {
  /** 복리 최종 금액 (원) */
  compoundTotal: number;
  /** 단리 최종 금액 (원) */
  simpleTotal: number;
  /** 총 투자 원금 (원) */
  invested: number;
  /** 총 수익 (원) */
  profit: number;
  /** 원금이 2배 되는 기간 (년) */
  doubleYears: number;
}

export function calcCompoundPlan(input: CompoundInput): CompoundPlan {
  const p = Math.max(0, (input.principalMan || 0) * 10000);
  const m = Math.max(0, (input.monthlyMan || 0) * 10000);
  const r = Math.max(0, (input.ratePct || 0) / 100);
  const n = Math.max(0, input.years || 0);

  const compoundPrincipal = p * Math.pow(1 + r, n);
  const compoundMonthly = r > 0 && n > 0
    ? m * ((Math.pow(1 + r / 12, n * 12) - 1) / (r / 12))
    : m * n * 12;
  const compoundTotal = compoundPrincipal + compoundMonthly;
  const invested = p + m * n * 12;
  const simpleTotal = p * (1 + r * n) + m * n * 12;
  return {
    compoundTotal,
    simpleTotal,
    invested,
    profit: compoundTotal - invested,
    doubleYears: r > 0 ? 72 / (r * 100) : 0,
  };
}

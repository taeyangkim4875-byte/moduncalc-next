/**
 * 홈 대시보드 계산 — 화면과 분리한 순수 함수.
 *
 * 홈에서 보여 주는 숫자는 개별 계산기와 어긋나면 안 된다. 그래서 여기서는
 * 세율·상환 공식을 새로 쓰지 않고, 계산기 본체가 쓰는 함수(netPay, calcLoan)와
 * 같은 임계값(BMI 구간, 청년 상품 소득 요건)만 가져다 쓴다.
 *
 * 단위 규칙은 계산기와 같다 — 금액 입력은 만원, 출력은 원.
 */

import { netPay } from './tax';
import { calcLoan } from './loan';
import { fmtSalary, won } from './format';

export type Gender = 'male' | 'female';

export interface HomeConditions {
  /** 연봉 (만원) */
  salary: number;
  /** 만 나이 */
  age: number;
  /** 부양가족 수 (본인 포함) */
  dependents: number;
  /** 주담대 잔액 (만원) */
  loanAmount: number;
  /** 대출 금리 (연 %) */
  loanRate: number;
  /** 대출 기간 (년) */
  loanTerm: number;
  /** 전세보증금 (만원) */
  jeonse: number;
  /** 키 (cm) */
  height: number;
  /** 몸무게 (kg) */
  weight: number;
  gender: Gender;
}

/**
 * 첫 방문자용 예시 값.
 * 숫자가 이미 살아 움직이는 걸 보여 주는 게 목적이라, 한국 직장인 평균 근처의
 * 흔한 조합으로 둔다(연봉 4,500만·1인·주담대 2억·금리 4.2%).
 */
export const HOME_DEFAULTS: HomeConditions = {
  salary: 4500,
  age: 32,
  dependents: 1,
  loanAmount: 20000,
  loanRate: 4.2,
  loanTerm: 30,
  jeonse: 12000,
  height: 175,
  weight: 70,
  gender: 'male',
};

export interface SalarySummary {
  /** 세전 월급 (원) */
  grossMonth: number;
  /** 월 실수령액 (원) */
  netMonth: number;
  /** 연 실수령액 (원) */
  netYear: number;
  /** 4대보험 (월, 원) */
  insuranceMonth: number;
  /** 소득세 + 지방소득세 (월, 원) */
  taxMonth: number;
  /** 공제 합계 (월, 원) */
  deductMonth: number;
  /** 실효 공제율 (%) */
  effectiveRate: number;
  /** 스택 바 비율 (%) — 셋을 더하면 100 */
  netShare: number;
  insuranceShare: number;
  taxShare: number;
}

const share = (part: number, whole: number) => (whole > 0 ? (part / whole) * 100 : 0);

export function salarySummary(
  salaryMan: number,
  dependents: number,
  nontax = true,
): SalarySummary {
  const salary = Number.isFinite(salaryMan) ? Math.max(0, salaryMan) : 0;
  const deps = Number.isFinite(dependents) ? Math.min(Math.max(1, Math.round(dependents)), 10) : 1;
  const pay = netPay(salary, deps, nontax);

  const grossMonth = (salary * 10000) / 12;
  const insuranceMonth = pay.insurance / 12;
  const taxMonth = (pay.incomeTax + pay.localTax) / 12;

  return {
    grossMonth,
    netMonth: pay.netMonth,
    netYear: pay.netYear,
    insuranceMonth,
    taxMonth,
    deductMonth: pay.deductMonth,
    effectiveRate: share(pay.deductMonth, grossMonth),
    netShare: share(pay.netMonth, grossMonth),
    insuranceShare: share(insuranceMonth, grossMonth),
    taxShare: share(taxMonth, grossMonth),
  };
}

export const DSR_SAFE = 40;
export const DSR_CAUTION = 50;
/** 홈 대시보드가 가정하는 상환 방식·기간 (화면에 그대로 적는다) */
export const HOME_LOAN_TERM = 30;

export type DsrLevel = 'safe' | 'caution' | 'over';

export interface LoanSummary {
  /** 월 원리금균등 상환액 (원) */
  monthly: number;
  /** 연간 원리금 (원) */
  annualPayment: number;
  /** DSR (%) */
  dsr: number;
  level: DsrLevel;
  /** DSR 40% 기준 최대 대출 가능액 (원) */
  maxLoan40: number;
  /** 한도까지 남은 금액 (원). 음수면 초과 */
  headroom: number;
  months: number;
}

export function dsrLevel(dsr: number): DsrLevel {
  if (dsr <= DSR_SAFE) return 'safe';
  if (dsr <= DSR_CAUTION) return 'caution';
  return 'over';
}

/**
 * DSR 한도 역산 — DSR 계산기(DsrCalc)의 원리금균등 역산과 같은 식.
 * 연소득 × 한도 − 기존 연간 원리금 = 신규 대출에 쓸 수 있는 연간 원리금.
 */
export function dsrMaxLoan(
  annualIncome: number,
  limitPct: number,
  ratePct: number,
  termYears: number,
): number {
  const income = Number.isFinite(annualIncome) ? Math.max(0, annualIncome) : 0;
  const maxAnnual = (income * limitPct) / 100;
  if (maxAnnual <= 0) return 0;
  const maxMonthly = maxAnnual / 12;
  const r = Number.isFinite(ratePct) && ratePct > 0 ? ratePct / 100 / 12 : 0;
  const n = Math.max(1, Math.round((Number.isFinite(termYears) ? termYears : 1) * 12));
  if (r > 0) return (maxMonthly * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));
  return maxMonthly * n;
}

export function loanSummary(
  salaryMan: number,
  loanAmountMan: number,
  loanRate: number,
  termYears = HOME_LOAN_TERM,
): LoanSummary {
  const amount = Number.isFinite(loanAmountMan) ? Math.max(0, loanAmountMan) : 0;
  const rate = Number.isFinite(loanRate) ? Math.max(0, loanRate) : 0;
  const term = Number.isFinite(termYears) && termYears > 0 ? termYears : HOME_LOAN_TERM;

  // 계산기 본체와 같은 함수를 쓴다 — 같은 입력이면 같은 월 납입액이 나온다.
  const { eqMonthly } = calcLoan(amount, rate, term);
  const annualIncome = Math.max(0, salaryMan) * 10000;
  const annualPayment = eqMonthly * 12;
  const dsr = annualIncome > 0 ? (annualPayment / annualIncome) * 100 : 0;
  const maxLoan40 = dsrMaxLoan(annualIncome, DSR_SAFE, rate, term);

  return {
    monthly: eqMonthly,
    annualPayment,
    dsr,
    level: dsrLevel(dsr),
    maxLoan40,
    headroom: maxLoan40 - amount * 10000,
    months: Math.round(term * 12),
  };
}

/* ── 청년·주거 혜택 ─────────────────────────────────────────
   요건은 사이트가 이미 쓰는 값과 맞춘다.
   청년도약계좌 만 19~34세·총급여 7,500만원 이하, 청년미래적금 만 19~34세·총급여 5,000만원 이하
   (guide/doyak-vs-mirae), 월세 세액공제 총급여 8,000만원 이하 (guide/year-end-tax,
   조세특례제한법 제95조의2 — 종합소득금액 7,000만원 초과자는 제외). */

export const YOUTH_AGE_MIN = 19;
export const YOUTH_AGE_MAX = 34;
export const DOYAK_SALARY_MAX = 7500;
export const MIRAE_SALARY_MAX = 5000;
export const RENT_CREDIT_SALARY_MAX = 8000;
export const RENT_CREDIT_17_MAX = 5500;

export interface BenefitItem {
  key: 'doyak' | 'mirae' | 'rent';
  label: string;
  eligible: boolean;
  /** 조건을 채웠는지 한 줄로 */
  detail: string;
}

export function youthBenefits(age: number, salaryMan: number): BenefitItem[] {
  const a = Number.isFinite(age) ? age : 0;
  const s = Number.isFinite(salaryMan) ? Math.max(0, salaryMan) : 0;
  const ageOk = a >= YOUTH_AGE_MIN && a <= YOUTH_AGE_MAX;
  // '미만이라' / '초과라' — 조사까지 맞춰야 문장이 어색하지 않다.
  const ageReason =
    a < YOUTH_AGE_MIN ? `만 ${YOUTH_AGE_MIN}세 미만이라` : `만 ${YOUTH_AGE_MAX}세 초과라`;

  const youthDetail = (max: number): string => {
    if (!ageOk) return `${ageReason} 대상이 아니에요`;
    if (s > max) return `총급여 ${max.toLocaleString('ko-KR')}만원 초과`;
    return `만 19~34세 · 총급여 ${max.toLocaleString('ko-KR')}만원 이하 충족`;
  };

  const rentEligible = s <= RENT_CREDIT_SALARY_MAX;
  const rentRate = s <= RENT_CREDIT_17_MAX ? 17 : 15;

  return [
    {
      key: 'doyak',
      label: '청년도약계좌',
      eligible: ageOk && s <= DOYAK_SALARY_MAX,
      detail: youthDetail(DOYAK_SALARY_MAX),
    },
    {
      key: 'mirae',
      label: '청년미래적금',
      eligible: ageOk && s <= MIRAE_SALARY_MAX,
      detail: youthDetail(MIRAE_SALARY_MAX),
    },
    {
      key: 'rent',
      label: '월세 세액공제',
      eligible: rentEligible,
      detail: rentEligible
        ? `무주택 세대주라면 월세의 ${rentRate}% (연 1,000만원 한도)`
        : `총급여 ${RENT_CREDIT_SALARY_MAX.toLocaleString('ko-KR')}만원 초과`,
    },
  ];
}

/** 전세보증금이 연봉의 몇 배인지 — 주거비 부담을 감으로 보여 준다. */
export function jeonseBurden(jeonseMan: number, salaryMan: number): number {
  if (!Number.isFinite(jeonseMan) || !Number.isFinite(salaryMan) || salaryMan <= 0) return 0;
  return Math.max(0, jeonseMan) / salaryMan;
}

/* ── 건강 ───────────────────────────────────────────────── */

export interface BmiBand {
  max: number;
  label: string;
  color: string;
}

/** BMI 계산기와 같은 WHO 아시아태평양 구간 */
export const BMI_BANDS: BmiBand[] = [
  { max: 18.5, label: '저체중', color: '#3182F6' },
  { max: 23, label: '정상', color: '#00C271' },
  { max: 25, label: '과체중', color: '#F59E0B' },
  { max: 30, label: '비만 1단계', color: '#E5484D' },
  { max: 35, label: '비만 2단계', color: '#E5484D' },
  { max: Infinity, label: '고도비만', color: '#C62828' },
];

export interface BmiSummary {
  bmi: number;
  category: string;
  color: string;
  /** 정상(18.5~22.9) 체중 범위 (kg) */
  normalRange: [number, number];
  /** 표준체중 (kg) */
  standard: number;
  /** 정상 범위까지 남은 kg (범위 안이면 0) */
  toNormal: number;
}

export function bmiSummary(heightCm: number, weightKg: number): BmiSummary {
  const h = Number.isFinite(heightCm) && heightCm > 0 ? heightCm / 100 : 0;
  const w = Number.isFinite(weightKg) && weightKg > 0 ? weightKg : 0;
  if (h <= 0 || w <= 0) {
    return { bmi: 0, category: '-', color: '#8B95A1', normalRange: [0, 0], standard: 0, toNormal: 0 };
  }
  const bmi = w / (h * h);
  const band = BMI_BANDS.find(b => bmi < b.max) ?? BMI_BANDS[BMI_BANDS.length - 1];
  const normalRange: [number, number] = [
    Math.round(18.5 * h * h * 10) / 10,
    Math.round(22.9 * h * h * 10) / 10,
  ];
  const toNormal = bmi > 22.9 ? w - normalRange[1] : bmi < 18.5 ? normalRange[0] - w : 0;

  return {
    bmi,
    category: band.label,
    color: band.color,
    normalRange,
    standard: Math.round((heightCm - 100) * 0.9 * 10) / 10,
    toNormal: Math.round(toNormal * 10) / 10,
  };
}

/** 물 섭취량 활동계수 — 물 섭취량 계산기의 '보통' */
export const WATER_ACTIVITY = 1.2;

export function waterIntake(weightKg: number, activity = WATER_ACTIVITY) {
  const w = Number.isFinite(weightKg) && weightKg > 0 ? weightKg : 0;
  const ml = Math.round(w * 30 * activity);
  return { ml, cups: Math.ceil(ml / 200), bottles: Math.round((ml / 500) * 10) / 10 };
}

/** 기초대사량 활동계수 — 기초대사량 계산기의 '보통(주 3~5회)' */
export const BMR_ACTIVITY = 1.55;

export function bmrSummary(gender: Gender, age: number, heightCm: number, weightKg: number) {
  const a = Number.isFinite(age) ? age : 0;
  const h = Number.isFinite(heightCm) ? heightCm : 0;
  const w = Number.isFinite(weightKg) ? weightKg : 0;
  const raw = 10 * w + 6.25 * h - 5 * a + (gender === 'male' ? 5 : -161);
  const bmr = Math.max(0, Math.round(raw));
  return { bmr, tdee: Math.round(bmr * BMR_ACTIVITY) };
}

/* ── 요약 문구 ───────────────────────────────────────────── */

/** 클립보드로 복사하는 한 줄 요약 */
export function summaryLine(c: HomeConditions): string {
  const s = salarySummary(c.salary, c.dependents);
  const l = loanSummary(c.salary, c.loanAmount, c.loanRate, c.loanTerm);
  const b = bmiSummary(c.height, c.weight);
  return [
    `연봉 ${fmtSalary(c.salary)}원·${c.dependents}인`,
    `월 실수령 ${won(s.netMonth)}`,
    `DSR ${l.dsr.toFixed(1)}% (월 ${won(l.monthly)})`,
    `BMI ${b.bmi.toFixed(1)} ${b.category}`,
  ].join(' · ');
}

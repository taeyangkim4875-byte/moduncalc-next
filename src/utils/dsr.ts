/**
 * DSR(총부채원리금상환비율) 계산 — UI 비의존 순수 함수.
 *
 * 금액 입력은 만원(연소득·기존 연간 상환액·신규 대출액), 출력은 원과 %.
 * /loan/dsr 본체와 A/B 시뮬레이터가 같은 함수를 쓴다.
 */

export type DsrMethod = 'equal' | 'principal';

export interface DsrInput {
  /** 연소득 (세전, 만원) */
  income: number;
  /** 기존 대출 연간 원리금 상환액 (만원) */
  existingPayment: number;
  /** 신규 대출 희망액 (만원) */
  loanAmount: number;
  /** 연 금리 (%) */
  rate: number;
  /** 대출 기간 (년) */
  term: number;
  method: DsrMethod;
}

export interface DsrPlan {
  /** 신규 대출 월 상환액 (원) */
  monthlyPayment: number;
  /** 신규 대출 연간 원리금 (원) */
  newAnnual: number;
  /** DSR (%) */
  dsr: number;
  /** DSR 40/50/60% 기준 최대 대출 가능액 (원) */
  max40: number;
  max50: number;
  max60: number;
}

export function calcDsrPlan(input: DsrInput): DsrPlan {
  const income = Math.max(0, input.income || 0);
  const existingPayment = Math.max(0, input.existingPayment || 0);
  const loanAmount = Math.max(0, input.loanAmount || 0);
  const rate = Math.max(0, input.rate || 0);
  const term = Math.max(1, input.term || 1);

  const annualIncome = income * 10000;
  const existingAnnual = existingPayment * 10000;
  const principal = loanAmount * 10000;
  const monthlyRate = rate / 100 / 12;
  const months = term * 12;

  let monthlyPayment = 0;
  if (input.method === 'equal') {
    if (monthlyRate > 0) {
      monthlyPayment = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
    } else {
      monthlyPayment = principal / months;
    }
  } else {
    const principalPart = principal / months;
    monthlyPayment = principalPart + principal * monthlyRate;
  }

  const newAnnual = monthlyPayment * 12;
  const dsr = annualIncome > 0 ? ((existingAnnual + newAnnual) / annualIncome) * 100 : 0;

  const calcMaxLoan = (dsrLimit: number) => {
    const maxAnnualPayment = annualIncome * dsrLimit / 100 - existingAnnual;
    if (maxAnnualPayment <= 0) return 0;
    const maxMonthly = maxAnnualPayment / 12;
    if (input.method === 'equal') {
      if (monthlyRate > 0) {
        return maxMonthly * (Math.pow(1 + monthlyRate, months) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, months));
      }
      return maxMonthly * months;
    }
    return maxMonthly / (1 / months + monthlyRate);
  };

  return {
    monthlyPayment,
    newAnnual,
    dsr,
    max40: calcMaxLoan(40),
    max50: calcMaxLoan(50),
    max60: calcMaxLoan(60),
  };
}

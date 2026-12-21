/**
 * 대출 상환 계산 — UI 비의존 순수 함수.
 *
 * 원리금균등·원금균등 두 방식을 같은 입력에서 한 번에 계산한다.
 * 계산기 본체(LoanCalculator)와 금리 시뮬레이터가 이 함수만 쓰므로
 * 화면 어디에서 보든 같은 숫자가 나온다.
 *
 * 금액 단위: 입력은 만원, 출력은 원.
 * 거치기간 동안에는 이자만 내고 원금은 줄지 않는다(원금균등 분모에서 제외).
 */

export interface LoanResult {
  /** 원리금균등 월 납입액 (원) */
  eqMonthly: number;
  /** 원리금균등 총 이자 — 거치기간 이자 포함 (원) */
  eqTotalInterest: number;
  /** 원리금균등 총 상환액 — 원금 + 이자 (원) */
  eqTotal: number;
  /** 원금균등 첫 달 납입액 (원) */
  prFirst: number;
  /** 원금균등 마지막 달 납입액 (원) */
  prLast: number;
  /** 원금균등 총 이자 — 거치기간 이자 포함 (원) */
  prTotalInterest: number;
  /** 원금균등 총 상환액 (원) */
  prTotal: number;
  /** 거치기간에 낸 이자 (원) */
  graceInterest: number;
  /** 원금균등으로 갈 때 아끼는 이자 (원) */
  saving: number;
  /** 실제 원금을 갚는 개월 수 */
  payMonths: number;
}

function safeMoney(n: number): number {
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function calcLoan(
  amountMan: number,
  ratePct: number,
  termYears: number,
  graceMonths = 0,
): LoanResult {
  const P = safeMoney(amountMan) * 10000;
  const rate = Number.isFinite(ratePct) && ratePct > 0 ? ratePct : 0;
  const r = rate / 100 / 12;
  const totalM = Math.max(1, Math.round(safeMoney(termYears) * 12) || 12);
  const graceM = Math.min(Math.max(0, Math.round(graceMonths) || 0), totalM - 1);
  const payM = Math.max(1, totalM - graceM);

  const graceInt = P * r * graceM;

  let eqM: number;
  let eqTotalInt: number;
  if (r > 0) {
    eqM = (P * r * Math.pow(1 + r, payM)) / (Math.pow(1 + r, payM) - 1);
    eqTotalInt = eqM * payM - P;
  } else {
    eqM = P / payM;
    eqTotalInt = 0;
  }

  const prPrincipal = P / payM;
  const prFirst = prPrincipal + P * r;
  const prLast = prPrincipal + prPrincipal * r;
  const prTotalInt = (P * r * (payM + 1)) / 2;

  return {
    eqMonthly: eqM,
    eqTotalInterest: eqTotalInt + graceInt,
    eqTotal: P + eqTotalInt + graceInt,
    prFirst,
    prLast,
    prTotalInterest: prTotalInt + graceInt,
    prTotal: P + prTotalInt + graceInt,
    graceInterest: graceInt,
    saving: eqTotalInt - prTotalInt,
    payMonths: payM,
  };
}

export interface ExtraRepaymentResult {
  /** 추가 상환 없이 낼 때의 원리금균등 총 이자 (원) */
  baseInterest: number;
  /** 추가 상환을 넣었을 때의 총 이자 (원) */
  newInterest: number;
  /** 아낀 이자 (원) */
  savedInterest: number;
  /** 다 갚는 데 걸리는 개월 수 (거치기간 포함) */
  newMonths: number;
  /** 추가 상환을 넣었을 때 매달 내는 돈 (원) */
  monthlyPayment: number;
  /** 원래 기간보다 줄어든 개월 수 */
  savedMonths: number;
}

/**
 * 원리금균등 상환에 매달 같은 금액을 원금에 더 넣었을 때의 이자·기간을 구한다.
 * 거치기간에는 이자만 내고 추가 상환은 하지 않는다(원금 상환 시작 전).
 */
export function calcExtraRepayment(
  amountMan: number,
  ratePct: number,
  termYears: number,
  graceMonths = 0,
  extraMonthlyMan = 0,
): ExtraRepaymentResult {
  const base = calcLoan(amountMan, ratePct, termYears, graceMonths);
  const P = safeMoney(amountMan) * 10000;
  const rate = Number.isFinite(ratePct) && ratePct > 0 ? ratePct : 0;
  const r = rate / 100 / 12;
  const totalM = Math.max(1, Math.round(safeMoney(termYears) * 12) || 12);
  const graceM = Math.min(Math.max(0, Math.round(graceMonths) || 0), totalM - 1);
  const extra = Math.max(0, (Number.isFinite(extraMonthlyMan) ? extraMonthlyMan : 0) * 10000);

  if (P <= 0) {
    return {
      baseInterest: 0, newInterest: 0, savedInterest: 0,
      newMonths: 0, monthlyPayment: 0, savedMonths: 0,
    };
  }

  let balance = P;
  let interestTotal = 0;
  let months = 0;
  // 거치기간: 이자만 납부
  for (let i = 0; i < graceM; i++) {
    interestTotal += balance * r;
    months++;
  }
  const monthlyPayment = base.eqMonthly + extra;
  const maxIter = totalM + 1200;
  while (balance > 1 && months < maxIter) {
    const interest = balance * r;
    let principalPaid = monthlyPayment - interest;
    if (principalPaid <= 0) break;
    if (principalPaid > balance) principalPaid = balance;
    balance -= principalPaid;
    interestTotal += interest;
    months++;
  }

  return {
    baseInterest: base.eqTotalInterest,
    newInterest: interestTotal,
    savedInterest: Math.max(0, base.eqTotalInterest - interestTotal),
    newMonths: months,
    monthlyPayment,
    savedMonths: Math.max(0, totalM - months),
  };
}

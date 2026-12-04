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

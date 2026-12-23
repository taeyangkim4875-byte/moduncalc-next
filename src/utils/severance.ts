/**
 * 퇴직금 계산 — UI 비의존 순수 함수.
 *
 * 근로자퇴직급여 보장법 제8조의 산식 그대로다.
 *   1일 평균임금 = (3개월 임금총액 + 상여금/12×3 + 연차수당/12×3) ÷ 92일
 *   퇴직금 = 1일 평균임금 × 30일 × (재직일수 ÷ 365)
 *
 * 계산기 본체(SeveranceCalc)와 근속·월급 시뮬레이터가 이 함수만 쓰므로
 * 화면 어디에서 보든 같은 숫자가 나온다.
 *
 * 금액 단위: 입력은 만원, 출력은 원.
 */

export interface SeveranceResult {
  /** 예상 퇴직금 (원, 원 단위 반올림) */
  severance: number;
  /** 1일 평균임금 (원, 표시용 반올림) */
  dailyAvg: number;
  /** 재직일수 */
  days: number;
  /** 재직 연 */
  years: number;
  /** 재직 개월(연 단위 나머지) */
  months: number;
}

/** 두 날짜(YYYY-MM-DD) 사이 일수. 퇴사일 - 입사일. */
export function daysBetween(startISO: string, endISO: string): number {
  const start = new Date(startISO);
  const end = new Date(endISO);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  return Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

/** 입사일 기준으로 개월을 더한 날짜(YYYY-MM-DD). 월말은 그 달의 마지막 날로 맞춘다. */
export function addMonthsToDate(startISO: string, addMonths: number): string {
  /* 날짜 파싱은 UTC 자정, getDate/setDate 는 기기 시간대를 쓴다.
     UTC+9 가 아닌 기기(예: 미국 서부 UTC-8)에서는 toISOString 이 하루 전 날짜를 내보냈다.
     연·월·일을 UTC 기준으로만 다뤄 어느 시간대에서도 같은 날짜가 나오게 한다. */
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(startISO);
  if (!m) return startISO;
  const year = Number(m[1]);
  const monthIdx = Number(m[2]) - 1;
  const day = Number(m[3]);
  const probe = new Date(Date.UTC(year, monthIdx, day));
  if (Number.isNaN(probe.getTime())) return startISO;
  const target = new Date(Date.UTC(year, monthIdx + Math.round(addMonths), 1));
  // 다음 달로 넘친 날짜(예: 1/31 + 1개월)는 그 달의 마지막 날로 당긴다.
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  const out = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), Math.min(day, lastDay)));
  return out.toISOString().slice(0, 10);
}

function clean(n: number): number {
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function calcSeverance(
  totalDays: number,
  wageMan: number,
  bonusMan = 0,
  annualLeaveMan = 0,
): SeveranceResult {
  const days = Math.max(0, Number.isFinite(totalDays) ? totalDays : 0);
  const wageTotal3m = clean(wageMan) * 10000 * 3;
  const bonusPortion = ((clean(bonusMan) * 10000) / 12) * 3;
  const leavePortion = ((clean(annualLeaveMan) * 10000) / 12) * 3;
  const totalPay3m = wageTotal3m + bonusPortion + leavePortion;

  const dailyAvgRaw = totalPay3m / 92;
  const severance = dailyAvgRaw * 30 * (days / 365);

  return {
    severance: Math.round(severance),
    dailyAvg: Math.round(dailyAvgRaw),
    days,
    years: Math.floor(days / 365),
    months: Math.floor((days % 365) / 30),
  };
}

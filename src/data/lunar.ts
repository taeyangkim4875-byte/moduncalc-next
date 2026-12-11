/**
 * 음력 ↔ 양력 변환용 연도별 데이터.
 *
 * 값은 한국천문연구원 음양력 자료와 같은 기준(KARI)으로 계산한 표다.
 * 2026년 값은 KASI 달력자료(음력 1월 대·2월 소, 각 달 초하루)와 대조해 확인했고,
 * 2027년 초하루는 외부 음력 달력 자료와 교차 확인했다.
 *
 * 예전에는 2026년 하드코딩 값만 컴포넌트 안에 있었는데, 그 표의 음력 2월 초하루가
 * 하루 어긋나 있었다(3월 18일 → 실제 3월 19일). 음력 2월·12월생 생일이 하루씩
 * 틀리는 문제라 이번에 연도별 데이터로 옮기며 바로잡았다.
 *
 * 새해가 시작되기 전에 다음 연도 표를 추가할 것. (2027년까지 들어 있음)
 */

export interface LunarHoliday {
  name: string;
  emoji: string;
  /** 음력 날짜 표기. 절기(동지)처럼 음력이 아닌 항목은 없음 — 아래 solar 고정 항목 참고 */
  lunar: string;
  /** 양력 날짜 (YYYY-MM-DD) */
  solar: string;
}

export interface LunarMonthStart {
  month: number;
  solar: string;
  days: number;
}

export interface LunarYear {
  year: number;
  /** 그 해 음력 12개월의 초하루(음력 1일) 양력 날짜와 그 달의 일수 */
  months: LunarMonthStart[];
  /** 음력 명절·절기. 날짜순 정렬 */
  holidays: LunarHoliday[];
}

export const LUNAR_YEARS: LunarYear[] = [
  {
    year: 2026,
    months: [
      { month: 1, solar: '2026-02-17', days: 30 },
      { month: 2, solar: '2026-03-19', days: 29 },
      { month: 3, solar: '2026-04-17', days: 30 },
      { month: 4, solar: '2026-05-17', days: 29 },
      { month: 5, solar: '2026-06-15', days: 29 },
      { month: 6, solar: '2026-07-14', days: 30 },
      { month: 7, solar: '2026-08-13', days: 29 },
      { month: 8, solar: '2026-09-11', days: 30 },
      { month: 9, solar: '2026-10-11', days: 29 },
      { month: 10, solar: '2026-11-09', days: 30 },
      { month: 11, solar: '2026-12-09', days: 30 },
      { month: 12, solar: '2027-01-08', days: 30 },
    ],
    holidays: [
      { name: '설날', emoji: '🧧', lunar: '1월 1일', solar: '2026-02-17' },
      { name: '정월 대보름', emoji: '🌕', lunar: '1월 15일', solar: '2026-03-03' },
      { name: '삼짇날', emoji: '🌸', lunar: '3월 3일', solar: '2026-04-19' },
      { name: '부처님 오신 날', emoji: '🪷', lunar: '4월 8일', solar: '2026-05-24' },
      { name: '단오', emoji: '🎋', lunar: '5월 5일', solar: '2026-06-19' },
      { name: '칠석', emoji: '🌌', lunar: '7월 7일', solar: '2026-08-19' },
      { name: '백중', emoji: '🙏', lunar: '7월 15일', solar: '2026-08-27' },
      { name: '추석', emoji: '🌾', lunar: '8월 15일', solar: '2026-09-25' },
      { name: '중양절', emoji: '🏔️', lunar: '9월 9일', solar: '2026-10-19' },
      { name: '동지', emoji: '🥣', lunar: '절기 (양력 고정)', solar: '2026-12-22' },
    ],
  },
  {
    year: 2027,
    months: [
      { month: 1, solar: '2027-02-07', days: 29 },
      { month: 2, solar: '2027-03-08', days: 30 },
      { month: 3, solar: '2027-04-07', days: 29 },
      { month: 4, solar: '2027-05-06', days: 30 },
      { month: 5, solar: '2027-06-05', days: 29 },
      { month: 6, solar: '2027-07-04', days: 29 },
      { month: 7, solar: '2027-08-02', days: 30 },
      { month: 8, solar: '2027-09-01', days: 29 },
      { month: 9, solar: '2027-09-30', days: 29 },
      { month: 10, solar: '2027-10-29', days: 30 },
      { month: 11, solar: '2027-11-28', days: 30 },
      { month: 12, solar: '2027-12-28', days: 30 },
    ],
    holidays: [
      { name: '설날', emoji: '🧧', lunar: '1월 1일', solar: '2027-02-07' },
      { name: '정월 대보름', emoji: '🌕', lunar: '1월 15일', solar: '2027-02-21' },
      { name: '삼짇날', emoji: '🌸', lunar: '3월 3일', solar: '2027-04-09' },
      { name: '부처님 오신 날', emoji: '🪷', lunar: '4월 8일', solar: '2027-05-13' },
      { name: '단오', emoji: '🎋', lunar: '5월 5일', solar: '2027-06-09' },
      { name: '칠석', emoji: '🌌', lunar: '7월 7일', solar: '2027-08-08' },
      { name: '백중', emoji: '🙏', lunar: '7월 15일', solar: '2027-08-16' },
      { name: '추석', emoji: '🌾', lunar: '8월 15일', solar: '2027-09-15' },
      { name: '중양절', emoji: '🏔️', lunar: '9월 9일', solar: '2027-10-08' },
      { name: '동지', emoji: '🥣', lunar: '절기 (양력 고정)', solar: '2027-12-22' },
    ],
  },
];

/** 지원하는 연도 목록 (오래된 순) */
export const LUNAR_YEAR_LIST = LUNAR_YEARS.map(y => y.year);

export function getLunarYear(year: number): LunarYear | undefined {
  return LUNAR_YEARS.find(y => y.year === year);
}

/** 음력 월·일 → 양력 YYYY-MM-DD. 그 해에 없는 날짜면 null. */
export function lunarToSolar(year: number, month: number, day: number): string | null {
  const data = getLunarYear(year);
  if (!data) return null;
  const start = data.months.find(m => m.month === month);
  if (!start) return null;
  if (day < 1 || day > start.days) return null;
  const d = new Date(`${start.solar}T00:00:00`);
  d.setDate(d.getDate() + (day - 1));
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

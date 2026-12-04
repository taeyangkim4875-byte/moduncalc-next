import { describe, it, expect } from 'vitest';
import { addMonthsToDate, calcSeverance, daysBetween } from '../severance';

describe('calcSeverance', () => {
  it('3년·월 300만원 — 퇴직금 계산기 예시와 같은 값', () => {
    const r = calcSeverance(1095, 300, 0, 0);
    expect(r.dailyAvg).toBe(97826);
    expect(r.severance).toBe(8804348);
    expect(r.years).toBe(3);
    expect(r.months).toBe(0);
  });

  it('상여·연차수당은 3/12 만큼 평균임금에 들어간다', () => {
    const r = calcSeverance(1765, 350, 400, 120);
    expect(r.dailyAvg).toBe(128261);
    expect(r.severance).toBe(18606611);
  });

  it('1년 미만도 일수에 비례해 계산한다(법정 요건은 별도)', () => {
    const r = calcSeverance(364, 300, 0, 0);
    expect(r.years).toBe(0);
    expect(r.days).toBe(364);
    expect(r.severance).toBeGreaterThan(0);
  });

  it('음수·NaN 입력은 0으로 방어한다', () => {
    const r = calcSeverance(-10, -300, NaN, NaN);
    expect(r.severance).toBe(0);
    expect(r.dailyAvg).toBe(0);
    expect(r.days).toBe(0);
  });
});

describe('daysBetween / addMonthsToDate', () => {
  it('입사일과 퇴사일 사이 일수', () => {
    expect(daysBetween('2023-01-01', '2025-12-31')).toBe(1095);
    expect(daysBetween('2025-01-01', '2025-01-01')).toBe(0);
    expect(daysBetween('그날', '2025-01-01')).toBe(0);
  });

  it('월말을 넘기면 그 달의 마지막 날로 맞춘다', () => {
    expect(addMonthsToDate('2025-01-31', 1)).toBe('2025-02-28');
    expect(addMonthsToDate('2024-01-31', 1)).toBe('2024-02-29');
    expect(addMonthsToDate('2025-03-15', 12)).toBe('2026-03-15');
  });
});

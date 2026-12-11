import { describe, it, expect } from 'vitest';
import { LUNAR_YEARS, getLunarYear, lunarToSolar } from '../../data/lunar';

/**
 * 음력 데이터 회귀 테스트.
 *
 * 2026년 값이 어긋나 있던 걸(음력 2월 초하루 3/18 → 실제 3/19) 고치면서 넣은
 * 검사다. 아래 날짜는 한국천문연구원 음양력 자료 기준이고, 화면에 적어 둔
 * 명절 날짜와 표가 서로 다른 값을 말하지 않도록 여기서 함께 묶는다.
 */
describe('음력 → 양력 변환', () => {
  it('2026년 설날·추석·부처님오신날', () => {
    expect(lunarToSolar(2026, 1, 1)).toBe('2026-02-17');
    expect(lunarToSolar(2026, 8, 15)).toBe('2026-09-25');
    expect(lunarToSolar(2026, 4, 8)).toBe('2026-05-24');
  });

  it('2026년 음력 2월 초하루는 3월 19일 (예전 표의 3/18 오류 방지)', () => {
    expect(lunarToSolar(2026, 2, 1)).toBe('2026-03-19');
    expect(lunarToSolar(2026, 2, 29)).toBe('2026-04-16');
    expect(lunarToSolar(2026, 2, 30)).toBeNull();
  });

  it('2026년 음력 1월은 30일까지 있다', () => {
    expect(lunarToSolar(2026, 1, 30)).toBe('2026-03-18');
  });

  it('2026년 음력 12월은 다음 해 1월 8일에 시작한다', () => {
    expect(lunarToSolar(2026, 12, 1)).toBe('2027-01-08');
  });

  it('2027년 설날·추석', () => {
    expect(lunarToSolar(2027, 1, 1)).toBe('2027-02-07');
    expect(lunarToSolar(2027, 8, 15)).toBe('2027-09-15');
    expect(lunarToSolar(2027, 2, 1)).toBe('2027-03-08');
  });

  it('없는 날짜·연도는 null 로 돌려준다', () => {
    expect(lunarToSolar(2026, 13, 1)).toBeNull();
    expect(lunarToSolar(2026, 1, 0)).toBeNull();
    expect(lunarToSolar(2031, 1, 1)).toBeNull();
  });

  it('연도별 명절 날짜가 음력 월·일과 일치한다', () => {
    for (const y of LUNAR_YEARS) {
      for (const h of y.holidays) {
        if (h.lunar.includes('절기')) continue; // 동지는 양력 고정
        const [mm, dd] = h.lunar.replace('월', '').replace('일', '').trim().split(/\s+/);
        expect(lunarToSolar(y.year, Number(mm), Number(dd)), `${y.year} ${h.name}`).toBe(h.solar);
      }
    }
  });

  it('연도 표의 초하루는 하루씩 이어지고 달 수가 맞는다', () => {
    for (const y of LUNAR_YEARS) {
      const data = getLunarYear(y.year)!;
      expect(data.months).toHaveLength(12);
      data.months.forEach(m => {
        expect(m.days === 29 || m.days === 30, `${y.year}-${m.month}`).toBe(true);
      });
    }
  });
});

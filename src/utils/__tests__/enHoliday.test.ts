import { describe, it, expect } from 'vitest';
import { extendBreak } from '../enHoliday';

const fmt = (d: Date) => `${d.getMonth() + 1}/${d.getDate()}`;

describe('영문 공휴일 징검다리 휴가 (extendBreak)', () => {
  it('설날(2/16~18) 뒤에 연차 2일 → 2/14~22, 9일 휴일', () => {
    const r = extendBreak('2026-02-16', '2026-02-18', 2, 'after');
    expect(fmt(r.from)).toBe('2/14');
    expect(fmt(r.to)).toBe('2/22');
    expect(r.totalDays).toBe(9);
  });

  it('설날(2/16~18) 앞에 연차 2일 → 2/12~18, 7일 휴일', () => {
    const r = extendBreak('2026-02-16', '2026-02-18', 2, 'before');
    expect(fmt(r.from)).toBe('2/12');
    expect(fmt(r.to)).toBe('2/18');
    expect(r.totalDays).toBe(7);
  });

  it('추석(9/24~26, 목~토) 연차 0일 → 토요일 끝이라 일요일까지 4일', () => {
    const r = extendBreak('2026-09-24', '2026-09-26', 0, 'after');
    expect(fmt(r.from)).toBe('9/24');
    expect(fmt(r.to)).toBe('9/27');
    expect(r.totalDays).toBe(4);
  });

  it('추석(9/24~26) 뒤에 연차 1일(월) → 9/24~28, 5일', () => {
    const r = extendBreak('2026-09-24', '2026-09-26', 1, 'after');
    expect(fmt(r.from)).toBe('9/24');
    expect(fmt(r.to)).toBe('9/28');
    expect(r.totalDays).toBe(5);
  });

  it('추석(9/24~26) 앞에 연차 3일(월~수) → 9/19~27, 9일', () => {
    const r = extendBreak('2026-09-24', '2026-09-26', 3, 'before');
    expect(fmt(r.from)).toBe('9/19');
    expect(fmt(r.to)).toBe('9/27');
    expect(r.totalDays).toBe(9);
  });

  it('신정(1/1 목) 연차 0일 → 양 끝에 붙은 주말 없이 1일', () => {
    const r = extendBreak('2026-01-01', '2026-01-01', 0, 'after');
    expect(r.totalDays).toBe(1);
  });

  it('연차 0일이면 공휴일 범위 그대로(주말 확장만)', () => {
    const r = extendBreak('2026-03-01', '2026-03-01', 0, 'before');
    // 2026-03-01 은 일요일 → 토요일(2/28)까지 포함
    expect(fmt(r.from)).toBe('2/28');
    expect(r.totalDays).toBe(2);
  });
});

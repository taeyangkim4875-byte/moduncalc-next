import { describe, it, expect } from 'vitest';
import { getBenefitNudges, isYouthAge } from '../benefits';
import { profileLabels } from '../profile';

describe('놓치기 쉬운 혜택 규칙', () => {
  it('청년 나이 구간은 만 19~34세', () => {
    expect(isYouthAge(19)).toBe(true);
    expect(isYouthAge(34)).toBe(true);
    expect(isYouthAge(18)).toBe(false);
    expect(isYouthAge(35)).toBe(false);
    expect(isYouthAge(undefined)).toBe(false);
  });

  it('연봉 페이지 — 청년·저소득이면 청년도약계좌를 먼저 권한다', () => {
    const nudges = getBenefitNudges({ route: '/salary', age: 29, salary: 3600 });
    expect(nudges.length).toBeGreaterThan(0);
    expect(nudges.length).toBeLessThanOrEqual(3);
    expect(nudges[0].id).toBe('youth-savings');
    expect(nudges[0].href).toBe('/savings/doyak');
    expect(nudges.some(n => n.href.includes('check.moduncalc.com/year-end-tax'))).toBe(true);
  });

  it('연봉 페이지 — 청년이 아니면 청년 상품을 권하지 않는다', () => {
    const nudges = getBenefitNudges({ route: '/salary', age: 42, salary: 8000 });
    expect(nudges.some(n => n.id === 'youth-savings' || n.id === 'first-job')).toBe(false);
    expect(nudges.some(n => n.id === 'severance')).toBe(true);
  });

  it('퇴직금 페이지 — 실업급여 자격 확인으로 잇는다', () => {
    const nudges = getBenefitNudges({ route: '/salary/severance', wage: 300 });
    expect(nudges[0].href).toBe('https://check.moduncalc.com/jobless-benefit');
    expect(nudges.some(n => n.href === '/salary?salary=3600')).toBe(true);
  });

  it('대출 페이지 — DSR로 이어지고 금액이 크면 취득세도 붙는다', () => {
    const nudges = getBenefitNudges({ route: '/loan', amount: 30000 });
    expect(nudges[0].href).toBe('/loan/dsr?amount=30000');
    expect(nudges.some(n => n.href === '/realestate/acqtax?price=30000')).toBe(true);
    const small = getBenefitNudges({ route: '/loan', amount: 3000 });
    expect(small.some(n => n.href.startsWith('/realestate/acqtax'))).toBe(false);
  });

  it('저축·복리 페이지 — 관련 계산기와 자매 사이트로 이어진다', () => {
    expect(getBenefitNudges({ route: '/savings/doyak', salary: 3000, pay: 70 })[0].href).toBe('/savings/mirae');
    expect(getBenefitNudges({ route: '/savings/mirae', salary: 3000, pay: 50 })[0].href).toBe('/savings/doyak');
    expect(getBenefitNudges({ route: '/daily/compound', pay: 100 }).some(n => n.href === '/guide/investment-tax')).toBe(true);
  });

  it('모르는 경로는 빈 목록', () => {
    expect(getBenefitNudges({ route: '/about' })).toEqual([]);
  });

  it('저장된 조건 이름은 화면 표시용으로 합친다', () => {
    expect(profileLabels(['salary', 'age'])).toBe('연봉, 나이');
    expect(profileLabels(['pay', 'unknown'])).toBe('월 저축액');
  });
});

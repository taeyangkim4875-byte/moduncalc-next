import { describe, it, expect } from 'vitest';
import { appendSeriesParams, monthsBetween } from '@/data/seriesParams';

describe('appendSeriesParams', () => {
  it('연봉 계산기 → 급여명세서 점검에 연봉을 월급으로 환산해 넘긴다', () => {
    const href = appendSeriesParams(
      'https://check.moduncalc.com/paystub-insurance',
      '/salary',
      '?salary=5000&age=32',
    );
    const url = new URL(href);
    expect(url.pathname).toBe('/paystub-insurance');
    /* 모든 체크의 salary 는 월급(만원) 단위: 5,000만원 연봉 → 월 417만원 */
    expect(url.searchParams.get('salary')).toBe('417');
    expect(url.searchParams.get('step')).toBe('1');
  });

  it('연봉이 없으면 급여명세서 링크에 값을 붙이지 않는다', () => {
    const href = appendSeriesParams(
      'https://check.moduncalc.com/paystub-insurance',
      '/salary',
      '?age=32',
    );
    expect(href).toBe('https://check.moduncalc.com/paystub-insurance');
  });

  it('퇴직금 계산기 → 실업급여 점검에 월급과 근속 개월을 넘긴다', () => {
    const href = appendSeriesParams(
      'https://check.moduncalc.com/jobless-benefit',
      '/salary/severance',
      '?startDate=2023-01-01&endDate=2025-12-31&wage=300',
    );
    const url = new URL(href);
    expect(url.searchParams.get('salary')).toBe('300');
    expect(url.searchParams.get('months')).toBe('36');
  });

  it('퇴직금 계산기 → 사직서에 from=moduncalc 를 붙인다', () => {
    const url = new URL(
      appendSeriesParams('https://form.moduncalc.com/sajikseo', '/salary/severance', '?wage=300'),
    );
    expect(url.searchParams.get('from')).toBe('moduncalc');
  });

  it('대출 계산기 → 차용증에 대출금액을 넘긴다', () => {
    const url = new URL(
      appendSeriesParams('https://form.moduncalc.com/chaeyongjeung', '/loan', '?amount=30000'),
    );
    expect(url.searchParams.get('amount')).toBe('30000');
    expect(url.searchParams.get('from')).toBe('moduncalc');
  });

  it('전월세 계산기 → 전세 안전 점검에 보증금을 넘긴다', () => {
    const url = new URL(
      appendSeriesParams(
        'https://check.moduncalc.com/jeonse-safety',
        '/realestate/convert',
        '?dir=j2m&jeonse=30000&deposit=5000',
      ),
    );
    expect(url.searchParams.get('deposit')).toBe('5000');
  });

  it('값이 없거나 규칙이 없으면 주소를 그대로 둔다', () => {
    const plain = 'https://check.moduncalc.com/jeonse-safety';
    expect(appendSeriesParams(plain, '/realestate/convert', '')).toBe(plain);
    expect(appendSeriesParams(plain, '/realestate/convert', '?dir=j2m')).toBe(plain);
    expect(appendSeriesParams(plain, '/health/bmi', '?height=175')).toBe(plain);
    expect(appendSeriesParams(plain, '/not-a-route', '?deposit=1')).toBe(plain);
  });

  it('깨진 주소·깨진 값은 던지지 않고 그대로 돌려준다', () => {
    expect(appendSeriesParams('not a url', '/loan', '?amount=1')).toBe('not a url');
    const href = appendSeriesParams('https://form.moduncalc.com/chaeyongjeung', '/loan', '?amount=abc');
    expect(href).toBe('https://form.moduncalc.com/chaeyongjeung?from=moduncalc');
  });
});

describe('monthsBetween', () => {
  it('재직 3년은 36개월', () => {
    expect(monthsBetween('2023-01-01', '2025-12-31')).toBe('36');
  });

  it('값이 없거나 거꾸로면 undefined', () => {
    expect(monthsBetween(null, '2025-01-01')).toBeUndefined();
    expect(monthsBetween('2025-12-31', '2023-01-01')).toBeUndefined();
    expect(monthsBetween('그날', '2025-01-01')).toBeUndefined();
  });
});

import { describe, it, expect, afterEach } from 'vitest';
import { getParams, hasParams, setUrlParams, readNum, clampNum, numParam, numPatch } from '../params';

/**
 * 추적 파라미터(utm_*·fbclid 등)만 붙은 주소는 "조건이 실린 주소"로 보지 않는다.
 * 예전에는 ?utm_source=naver 로 들어오면 getParams 가 비어 있지 않다고 판단해
 * 저장된 내 조건 불러오기를 건너뛰었다.
 */
const g = globalThis as unknown as { window?: unknown };

function stubWindow(search: string, pathname = '/salary') {
  const loc = {
    search,
    pathname,
    href: `https://moduncalc.com${pathname}${search}`,
  };
  g.window = {
    location: loc,
    history: {
      replaceState: (_s: unknown, _t: unknown, url: string) => {
        const u = new URL(url, 'https://moduncalc.com');
        loc.pathname = u.pathname;
        loc.search = u.search;
        loc.href = u.href;
      },
    },
    dispatchEvent: () => true,
  };
  return loc;
}

afterEach(() => {
  delete g.window;
});

describe('getParams — 추적 파라미터 무시', () => {
  it('utm_* · fbclid · gclid 는 조건 파라미터에서 빠진다', () => {
    stubWindow('?utm_source=naver&utm_medium=cpc&fbclid=abc&gclid=xyz&salary=5000&age=32');
    expect(getParams()).toEqual({ salary: '5000', age: '32' });
  });

  it('추적 파라미터만 있으면 hasParams 는 false', () => {
    stubWindow('?utm_source=naver&fbclid=abc');
    expect(hasParams()).toBe(false);
    expect(Object.keys(getParams())).toHaveLength(0);
  });

  it('조건 파라미터가 있으면 hasParams 는 true', () => {
    stubWindow('?salary=5000');
    expect(hasParams()).toBe(true);
  });
});

describe('setUrlParams — 주소 여러 개를 한 번에 맞춘다', () => {
  it('값을 설정하고, null 이면 지운다', () => {
    const loc = stubWindow('?utm_source=naver&income=5000');
    setUrlParams({ income: 6000, amount: 30000, rate: 4.5, term: 30, method: 'equal' });
    const sp = new URLSearchParams(loc.search);
    expect(sp.get('income')).toBe('6000');
    expect(sp.get('amount')).toBe('30000');
    expect(sp.get('method')).toBe('equal');
    // 추적 파라미터는 건드리지 않는다
    expect(sp.get('utm_source')).toBe('naver');

    setUrlParams({ income: null, amount: null, method: null });
    const sp2 = new URLSearchParams(loc.search);
    expect(sp2.get('income')).toBeNull();
    expect(sp2.get('amount')).toBeNull();
    expect(sp2.get('method')).toBeNull();
    expect(sp2.get('rate')).toBe('4.5');
  });
});

describe('readNum / clampNum', () => {
  it('숫자가 아닌 값·빈 값·Infinity 는 undefined', () => {
    expect(readNum('abc')).toBeUndefined();
    expect(readNum('')).toBeUndefined();
    expect(readNum(null)).toBeUndefined();
    expect(readNum('1e999')).toBeUndefined();
    expect(readNum(' 3000 ')).toBe(3000);
  });

  it('clampNum 은 범위 밖·비유한 값을 당긴다', () => {
    expect(clampNum(5, 0, 10)).toBe(5);
    expect(clampNum(-5, 0, 10)).toBe(0);
    expect(clampNum(50, 0, 10)).toBe(10);
    expect(clampNum(Number.NaN, 1, 10)).toBe(1);
  });
});

describe('numParam / numPatch — 주소의 깨진 숫자 방어', () => {
  it('숫자가 아닌 값은 undefined (예전에는 +p.height 로 NaN 이 상태에 들어갔다)', () => {
    expect(numParam({ height: 'abc' }, 'height')).toBeUndefined();
    expect(numParam({ height: '' }, 'height')).toBeUndefined();
    expect(numParam({}, 'height')).toBeUndefined();
    expect(numParam({ height: '175' }, 'height')).toBe(175);
    expect(numParam({ height: '0' }, 'height')).toBe(0);
  });

  it('numPatch 는 유효한 숫자만 객체 조각으로 돌려준다', () => {
    expect(numPatch({ hourly: '10320' }, 'hourly')).toEqual({ hourly: 10320 });
    expect(numPatch({ hourly: 'abc' }, 'hourly')).toEqual({});
    expect(numPatch({ weeklyHours: '20' }, 'weeklyHours', 'weeklyHoursDirect')).toEqual({ weeklyHoursDirect: 20 });
    expect(numPatch({ weeklyHours: 'abc' }, 'weeklyHours', 'weeklyHoursDirect')).toEqual({});
  });
});

/**
 * 계산 결과 → 자매 사이트로 넘기는 입력값.
 *
 * 계산을 마치면 이 페이지 주소에 입력값이 쿼리스트링으로 남는다(setParams).
 * SeriesLinks 가 그 주소를 읽어, 자매 사이트 링크에 같은 값을 붙여 준다.
 * 받는 쪽이 아직 값을 읽지 않더라도 주소만은 정확히 남겨, 나중에 읽도록
 * 만들 때 그대로 이어진다.
 *
 * 도착 경로는 모두 라이브에서 200 을 확인한 주소다.
 * 2026-12-04 확인: check /unemployment · /paystub 은 404 이고,
 * 실제 주소는 /jobless-benefit · /paystub-insurance 였다.
 */

export interface SeriesParamRule {
  /** 도착 페이지의 경로 (호스트 제외) */
  path: string;
  /** 도착 쿼리 이름 → 이 페이지 쿼리에서 가져올 값 */
  build: (sp: URLSearchParams) => Record<string, string | undefined>;
}

/** 퇴직금 페이지의 입사일·퇴사일에서 근속 개월을 센다. */
export function monthsBetween(startISO: string | null, endISO: string | null): string | undefined {
  if (!startISO || !endISO) return undefined;
  const start = new Date(startISO);
  const end = new Date(endISO);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return undefined;
  const days = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
  if (!Number.isFinite(days) || days <= 0) return undefined;
  return String(Math.max(1, Math.round(days / 30.4375)));
}

function pick(sp: URLSearchParams, ...keys: string[]): string | undefined {
  for (const k of keys) {
    const v = sp.get(k);
    if (v !== null && v.trim() !== '') return v.trim();
  }
  return undefined;
}

/** 숫자여야 하는 값은 숫자일 때만 넘긴다. 주소에 "abc"가 들어 있어도 상대를 망가뜨리지 않는다. */
function pickNum(sp: URLSearchParams, ...keys: string[]): string | undefined {
  const raw = pick(sp, ...keys);
  if (raw === undefined) return undefined;
  const n = Number(raw.replace(/,/g, ''));
  return Number.isFinite(n) ? String(n) : undefined;
}

export const SERIES_PARAM_RULES: Record<string, SeriesParamRule[]> = {
  '/salary': [
    {
      /* 모든 체크의 salary 파라미터는 월급(만원) 단위라, 연봉을 월급으로 환산해 넘긴다. */
      path: '/paystub-insurance',
      build: sp => {
        const annual = pickNum(sp, 'salary');
        const monthly = annual !== undefined ? String(Math.round(Number(annual) / 12)) : undefined;
        return { salary: monthly, step: monthly !== undefined ? '1' : undefined };
      },
    },
  ],
  '/salary/severance': [
    {
      path: '/jobless-benefit',
      build: sp => ({
        salary: pickNum(sp, 'wage', 'salary'),
        months: monthsBetween(sp.get('startDate'), sp.get('endDate')),
      }),
    },
    {
      path: '/sajikseo',
      build: () => ({ from: 'moduncalc' }),
    },
  ],
  '/pension/jobless': [
    {
      path: '/jobless-benefit',
      build: sp => ({ salary: pickNum(sp, 'wage', 'salary') }),
    },
  ],
  '/realestate/convert': [
    {
      path: '/jeonse-safety',
      build: sp => ({ deposit: pickNum(sp, 'deposit', 'jeonse') }),
    },
    {
      path: '/imdaecha-haeji-tongji',
      build: sp => ({ deposit: pickNum(sp, 'deposit', 'jeonse'), from: 'moduncalc' }),
    },
  ],
  '/realestate/move-out': [
    {
      path: '/jeonse-safety',
      build: sp => ({ deposit: pickNum(sp, 'deposit') }),
    },
    {
      path: '/imdaecha-haeji-tongji',
      build: sp => ({ deposit: pickNum(sp, 'deposit'), from: 'moduncalc' }),
    },
  ],
  '/loan': [
    {
      path: '/chaeyongjeung',
      build: sp => ({ amount: pickNum(sp, 'amount'), from: 'moduncalc' }),
    },
  ],
};

/**
 * 자매 사이트 링크에 현재 페이지의 입력값을 붙인다.
 * 규칙이 없거나 값이 없으면 원래 주소를 그대로 돌려준다.
 */
export function appendSeriesParams(href: string, route: string, search: string): string {
  const rules = SERIES_PARAM_RULES[route];
  if (!rules || !rules.length || !search) return href;

  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }

  const rule = rules.find(r => r.path === url.pathname);
  if (!rule) return href;

  const built = rule.build(new URLSearchParams(search.startsWith('?') ? search.slice(1) : search));
  let changed = false;
  for (const [key, value] of Object.entries(built)) {
    if (!value) continue;
    url.searchParams.set(key, value);
    changed = true;
  }
  return changed ? url.toString() : href;
}

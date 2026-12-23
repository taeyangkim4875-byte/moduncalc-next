import { saveProfile, getProfileValues, PROFILE_FIELDS, type ProfileEntry } from './profile';
import { saveHistory, incrementCalcUsage } from './calcHistory';

/**
 * 유입 추적용 파라미터 — 계산 조건이 아니므로 상태 복원에서 무시한다.
 * 이런 값만 붙은 주소(예: ?utm_source=naver)로 들어와도 저장된 내 조건을 불러올 수 있게.
 */
const TRACKING_PARAMS = new Set(['fbclid', 'gclid', 'msclkid', 'yclid', 'igshid', 'ncid']);
function isTrackingParam(key: string): boolean {
  return key.startsWith('utm_') || TRACKING_PARAMS.has(key);
}

export function getParams(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const result: Record<string, string> = {};
  params.forEach((v, k) => { if (!isTrackingParam(k)) result[k] = v; });
  return result;
}

export function getParamsWithProfile(): {
  params: Record<string, string>;
  profileKeys: string[];
} {
  if (typeof window === 'undefined') return { params: {}, profileKeys: [] };

  const urlParams = getParams();
  if (Object.keys(urlParams).length > 0) {
    return { params: urlParams, profileKeys: [] };
  }

  const profile = getProfileValues();
  const result: Record<string, string> = {};
  const profileKeys: string[] = [];

  for (const [key, entry] of Object.entries(profile)) {
    result[key] = String(entry.value);
    profileKeys.push(key);
  }

  return { params: result, profileKeys };
}

export function getProfileFilledKeys(fieldNames: string[]): {
  values: Record<string, string>;
  filledKeys: string[];
} {
  if (typeof window === 'undefined') return { values: {}, filledKeys: [] };

  const urlParams = getParams();
  if (Object.keys(urlParams).length > 0) {
    return { values: {}, filledKeys: [] };
  }

  const profile = getProfileValues();
  const values: Record<string, string> = {};
  const filledKeys: string[] = [];

  for (const key of fieldNames) {
    if (profile[key]) {
      values[key] = String(profile[key].value);
      filledKeys.push(key);
    }
  }

  return { values, filledKeys };
}

export function getStaleProfileKeys(): string[] {
  if (typeof window === 'undefined') return [];
  const profile = getProfileValues();
  const staleMs = 6 * 30 * 24 * 60 * 60 * 1000;
  const stale: string[] = [];
  for (const [key, entry] of Object.entries(profile)) {
    if (Date.now() - new Date(entry.updatedAt).getTime() > staleMs) {
      stale.push(key);
    }
  }
  return stale;
}

export function getProfileEntries(): Record<string, ProfileEntry> {
  if (typeof window === 'undefined') return {};
  return getProfileValues();
}

export function setParams(
  state: Record<string, string | number | boolean>,
  options?: { calcId?: string; primaryOutput?: string; skipProfileSave?: boolean },
) {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(state)) {
    if (v !== '' && v !== undefined && v !== null) params.set(k, String(v));
  }
  const newUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState(null, '', newUrl);
  notifyParamsChanged();

  const calcId = options?.calcId ?? window.location.pathname;
  /* 연 단위 총수입(종합소득세)처럼 저장된 '월 소득'과 뜻이 다른 값은 프로필을 덮어쓰지 않는다. */
  if (!options?.skipProfileSave) saveProfile(state, calcId);

  if (options?.primaryOutput) {
    saveHistory(calcId, state, options.primaryOutput);
    incrementCalcUsage();
  }
}

export function hasParams(): boolean {
  if (typeof window === 'undefined') return false;
  return Object.keys(getParams()).length > 0;
}

/**
 * 쿼리스트링 숫자 파싱 — 주소로 들어온 값은 무엇이든 올 수 있다.
 * "abc"·""·"1e999" 같은 값이 NaN 으로 화면을 망가뜨리지 않도록 걸러 낸다.
 */
export function readNum(raw: string | null | undefined): number | undefined {
  if (raw === null || raw === undefined) return undefined;
  const trimmed = String(raw).trim();
  if (!trimmed) return undefined;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : undefined;
}

/** 범위를 벗어난 입력값을 계산기가 감당할 수 있는 구간으로 당긴다. */
export function clampNum(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(Math.max(n, min), max);
}

/**
 * 주소 파라미터에서 유한한 숫자만 꺼낸다. 없거나 숫자가 아니면(예: ?height=abc) undefined.
 * `+p.height` 를 그대로 쓰면 NaN 이 상태로 들어가 화면에 "NaN" 이 찍힌다.
 */
export function numParam(p: Record<string, string>, key: string): number | undefined {
  return readNum(p[key]);
}

/**
 * 주소 파라미터 하나를 setState 용 객체 조각으로 — 숫자가 아니면 빈 객체.
 * 예: setState(prev => ({ ...prev, ...numPatch(p, 'hourly') }))
 */
export function numPatch(p: Record<string, string>, key: string, outKey: string = key): Record<string, number> {
  const n = readNum(p[key]);
  return n === undefined ? {} : { [outKey]: n };
}

/**
 * 주소의 쿼리 파라미터 하나만 바꾼다. (프로필·계산 기록은 건드리지 않는다)
 * 시리즈 링크가 "지금 화면의 입력값"을 읽을 수 있도록, 값이 바뀔 때마다 주소를 맞춰 둔다.
 */
export function setUrlParam(key: string, value: string | number | null | undefined): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (value === null || value === undefined || value === '') url.searchParams.delete(key);
  else url.searchParams.set(key, String(value));
  window.history.replaceState(null, '', `${url.pathname}${url.search}`);
  notifyParamsChanged();
}

/**
 * 주소의 쿼리 파라미터 여러 개를 한 번에 맞춘다. (프로필·계산 기록은 건드리지 않는다)
 * null/undefined/'' 이면 그 키를 지운다.
 */
export function setUrlParams(values: Record<string, string | number | null | undefined>): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  for (const [k, v] of Object.entries(values)) {
    if (v === null || v === undefined || v === '') url.searchParams.delete(k);
    else url.searchParams.set(k, String(v));
  }
  window.history.replaceState(null, '', `${url.pathname}${url.search}`);
  notifyParamsChanged();
}

/** 주소의 입력값이 바뀌었다는 사실을 화면 안의 다른 컴포넌트에 알린다. */
export function notifyParamsChanged(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event('moduncalc:urlchange'));
}

export const PARAMS_EVENT = 'moduncalc:urlchange';

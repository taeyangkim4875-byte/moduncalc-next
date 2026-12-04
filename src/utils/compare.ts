/**
 * 계산 비교함 — localStorage 기반, 로그인 불필요.
 *
 * 같은 계산기에서 조건만 바꿔 세 번까지 담아 두고 나란히 비교한다.
 * 저장 위치는 이 브라우저뿐이고, 서버로 보내지 않는다.
 *
 * 저장 형태(키: moduncalc_compare_v1):
 *   { version: 1, boxes: { "/loan": CompareItem[], "/salary": CompareItem[] } }
 *
 * 계산기별로 칸을 나눠 두므로 다른 계산기의 항목이 섞이지 않는다.
 */

export const COMPARE_KEY = 'moduncalc_compare_v1';
export const COMPARE_MAX = 3;
const COMPARE_EVENT = 'moduncalc:compare';
const SCHEMA_VERSION = 1;

export interface CompareRow {
  label: string;
  value: string;
}

export interface CompareItem {
  id: string;
  calcId: string;
  /** 열 제목 (예: "연봉 3,600만원") */
  title: string;
  /** 제목 아래 한 줄 (예: "월 2,780,000원") */
  sub?: string;
  rows: CompareRow[];
  createdAt: number;
}

export interface CompareDraft {
  /** 버튼 구분용 키 (화면에 노출되지 않음) */
  key: string;
  /** 담기 버튼 문구 (예: "현재 결과 담기") */
  label: string;
  /** 열 제목 */
  title: string;
  sub?: string;
  rows: CompareRow[];
}

interface CompareStore {
  version: number;
  boxes: Record<string, CompareItem[]>;
}

export type AddStatus = 'added' | 'duplicate' | 'full';

function emptyStore(): CompareStore {
  return { version: SCHEMA_VERSION, boxes: {} };
}

function isRow(v: unknown): v is CompareRow {
  return !!v && typeof v === 'object'
    && typeof (v as CompareRow).label === 'string'
    && typeof (v as CompareRow).value === 'string';
}

function isItem(v: unknown): v is CompareItem {
  if (!v || typeof v !== 'object') return false;
  const it = v as CompareItem;
  return typeof it.id === 'string'
    && typeof it.calcId === 'string'
    && typeof it.title === 'string'
    && typeof it.createdAt === 'number'
    && Array.isArray(it.rows)
    && it.rows.every(isRow);
}

function readStore(): CompareStore {
  if (typeof window === 'undefined') return emptyStore();
  try {
    const raw = window.localStorage.getItem(COMPARE_KEY);
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as CompareStore;
    if (!parsed || parsed.version !== SCHEMA_VERSION || !parsed.boxes) return emptyStore();
    const boxes: Record<string, CompareItem[]> = {};
    for (const [calcId, items] of Object.entries(parsed.boxes)) {
      if (!Array.isArray(items)) continue;
      const clean = items.filter(isItem).slice(0, COMPARE_MAX);
      if (clean.length) boxes[calcId] = clean;
    }
    return { version: SCHEMA_VERSION, boxes };
  } catch {
    return emptyStore();
  }
}

function writeStore(store: CompareStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COMPARE_KEY, JSON.stringify(store));
  } catch {
    /* 저장 공간이 없거나 차단된 경우 — 화면은 계속 동작해야 한다 */
  }
  try {
    window.dispatchEvent(new CustomEvent(COMPARE_EVENT, { detail: store.boxes }));
  } catch {
    /* CustomEvent 미지원 환경은 무시 */
  }
}

/** 같은 조건인지 판별하는 지문. 제목이 아니라 값으로 비교한다. */
export function compareSignature(draft: Pick<CompareDraft, 'rows'>): string {
  return draft.rows.map(r => `${r.label}=${r.value}`).join('|');
}

/**
 * 목록에 항목을 더하는 순수 로직. 저장소 없이 테스트할 수 있도록 분리했다.
 * - 이미 같은 값이 있으면 duplicate (중복 저장 방지)
 * - 3개가 차 있으면 full (오래된 것을 말없이 지우지 않는다)
 */
export function appendToCompare(
  list: CompareItem[],
  calcId: string,
  draft: Pick<CompareDraft, 'title' | 'sub' | 'rows'>,
  now = Date.now(),
  id = `${now.toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
): { list: CompareItem[]; status: AddStatus; item?: CompareItem } {
  const sig = compareSignature(draft);
  if (list.some(it => compareSignature(it) === sig)) {
    return { list, status: 'duplicate' };
  }
  if (list.length >= COMPARE_MAX) {
    return { list, status: 'full' };
  }
  const item: CompareItem = {
    id,
    calcId,
    title: draft.title,
    sub: draft.sub,
    rows: draft.rows,
    createdAt: now,
  };
  return { list: [...list, item], status: 'added', item };
}

export function getCompareItems(calcId: string): CompareItem[] {
  return readStore().boxes[calcId] ?? [];
}

export function addCompareItem(
  calcId: string,
  draft: Pick<CompareDraft, 'title' | 'sub' | 'rows'>,
): { status: AddStatus; items: CompareItem[] } {
  const store = readStore();
  const current = store.boxes[calcId] ?? [];
  const { list, status } = appendToCompare(current, calcId, draft);
  if (status === 'added') {
    store.boxes[calcId] = list;
    writeStore(store);
  }
  return { status, items: list };
}

export function removeCompareItem(calcId: string, id: string): CompareItem[] {
  const store = readStore();
  const next = (store.boxes[calcId] ?? []).filter(it => it.id !== id);
  if (next.length) store.boxes[calcId] = next;
  else delete store.boxes[calcId];
  writeStore(store);
  return next;
}

export function clearCompare(calcId: string): CompareItem[] {
  const store = readStore();
  delete store.boxes[calcId];
  writeStore(store);
  return [];
}

/** 다른 탭·다른 컴포넌트에서 바뀐 내용을 따라가기 위한 구독. */
export function subscribeCompare(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onLocal = () => cb();
  const onStorage = (e: StorageEvent) => {
    if (e.key === COMPARE_KEY) cb();
  };
  window.addEventListener(COMPARE_EVENT, onLocal);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(COMPARE_EVENT, onLocal);
    window.removeEventListener('storage', onStorage);
  };
}

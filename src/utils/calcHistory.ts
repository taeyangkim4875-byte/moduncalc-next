const STORAGE_KEY = 'modun_history';
const MAX_ENTRIES = 50;
const SCHEMA_VERSION = 1;
/** 같은 계산기를 연달아 돌릴 때 한 항목으로 묶는 시간 (ms) */
const MERGE_WINDOW_MS = 90_000;

export const HISTORY_EVENT = 'moduncalc:history';
/** 서랍에 보여줄 최근 기록 수 */
export const RECENT_MAX = 10;

export interface HistoryEntry {
  calcId: string;
  inputs: Record<string, string | number>;
  primaryOutput: string;
  timestamp: string;
}

interface HistoryStore {
  version: number;
  entries: HistoryEntry[];
}

function read(): HistoryStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: SCHEMA_VERSION, entries: [] };
    const parsed = JSON.parse(raw) as HistoryStore;
    if (parsed.version !== SCHEMA_VERSION) {
      return { version: SCHEMA_VERSION, entries: [] };
    }
    return parsed;
  } catch {
    return { version: SCHEMA_VERSION, entries: [] };
  }
}

function write(store: HistoryStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new Event(HISTORY_EVENT));
  } catch { /* storage full or blocked */ }
}

export function saveHistory(
  calcId: string,
  inputs: Record<string, string | number | boolean>,
  primaryOutput: string,
): void {
  if (typeof window === 'undefined') return;
  const store = read();
  const cleaned: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(inputs)) {
    // true/false 를 1/0 으로 바꾸면 주소로 복원할 때 'true' 비교가 어긋난다.
    if (typeof v === 'boolean') cleaned[k] = v ? 'true' : 'false';
    else cleaned[k] = v;
  }

  const now = new Date();
  const last = store.entries[0];
  const sameRun = last
    && last.calcId === calcId
    && now.getTime() - new Date(last.timestamp).getTime() < MERGE_WINDOW_MS;

  const entry: HistoryEntry = {
    calcId,
    inputs: cleaned,
    primaryOutput,
    timestamp: now.toISOString(),
  };

  // 값을 조금씩 바꿔 가며 다시 계산하면 항목이 우수수 쌓인다.
  // 90초 안의 같은 계산기는 마지막 결과만 남긴다.
  if (sameRun) store.entries[0] = entry;
  else store.entries.unshift(entry);

  if (store.entries.length > MAX_ENTRIES) {
    store.entries = store.entries.slice(0, MAX_ENTRIES);
  }
  write(store);
}

export function getHistory(): HistoryEntry[] {
  if (typeof window === 'undefined') return [];
  return read().entries;
}

export function getHistoryForCalc(calcId: string): HistoryEntry[] {
  return getHistory().filter(e => e.calcId === calcId);
}

/** 기록 한 건을 그때 입력값 그대로 다시 여는 주소. */
export function historyHref(entry: HistoryEntry): string {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(entry.inputs)) {
    params.set(k, String(v));
  }
  const query = params.toString();
  return query ? `${entry.calcId}?${query}` : entry.calcId;
}

export function clearHistory(): void {
  if (typeof window === 'undefined') return;
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* ok */ }
  window.dispatchEvent(new Event(HISTORY_EVENT));
}

export function exportHistory(): string {
  if (typeof window === 'undefined') return '[]';
  return JSON.stringify(read(), null, 2);
}

export function importHistory(json: string): boolean {
  try {
    const parsed = JSON.parse(json) as HistoryStore;
    if (!Array.isArray(parsed.entries)) return false;
    parsed.version = SCHEMA_VERSION;
    write(parsed);
    return true;
  } catch {
    return false;
  }
}

export function calcUsageCount(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = localStorage.getItem('modun_calc_count');
    return raw ? parseInt(raw, 10) : 0;
  } catch { return 0; }
}

export function incrementCalcUsage(): void {
  if (typeof window === 'undefined') return;
  try {
    const count = calcUsageCount() + 1;
    localStorage.setItem('modun_calc_count', String(count));
  } catch { /* ok */ }
}

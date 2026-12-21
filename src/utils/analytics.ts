declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type EventParams = Record<string, string | number | boolean>;

function send(event: string, params?: EventParams) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
}

export function trackCalcComplete(calculator: string, result: string, source: 'manual' | 'chain' | 'profile' = 'manual') {
  send('calc_complete', { calculator, result, source });
}

export function trackSliderInteract(field: string, moves: string) {
  send('slider_interact', { field, moves: +moves });
}

export function trackChainClick(from: string, to: string) {
  send('chain_click', { from, to });
}

export function trackJourneyDepth(depth: number, path: string) {
  send('journey_depth', { depth, path });
}

export function trackProfileSave() {
  send('profile_save');
}

export function trackPrefillUsed(keys: string[]) {
  if (keys.length > 0) {
    send('prefill_used', { keys: keys.join(','), count: keys.length });
  }
}

export function trackReverseModeUsed(calculator: string) {
  send('reverse_mode_used', { calculator });
}

export function trackShareClick(method: string, calculator: string) {
  send('share_click', { method, calculator });
}

export function trackEmbedCopy(calculator: string) {
  send('embed_copy', { calculator });
}

export function trackCompareAdd(calculator: string, count: number) {
  send('compare_add', { calculator, count });
}

export function trackCompareRemove(calculator: string) {
  send('compare_remove', { calculator });
}

export function trackRecentDrawer(action: 'open' | 'reopen', value: number) {
  send('recent_drawer', { action, value });
}

/** 제휴 카드 클릭 — 어느 페이지에서 어떤 상품 CTA 를 눌렀는지 GA4 로 본다. */
export function trackAffiliateClick(route: string, product: string) {
  send('affiliate_click', { route, product });
}

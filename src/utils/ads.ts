/**
 * 광고 게재 스위치와 제외 목록.
 */

/**
 * 카카오 애드핏 노출 스위치.
 *
 * 2026-12-03 에 애드센스 재심사 대응으로 내렸다가, 2026-12-12 에 다시 켰습니다.
 * 애드센스 심사가 아직 "검토 중"으로 길어지는 동안, 이미 승인된 애드핏 단위로
 * 네이버 유입에 최소한의 광고 수익이라도 붙여 두자는 판단입니다.
 *
 * 판단 근거와 리스크:
 * - 애드핏은 이미 승인된 매체·광고 단위라 새로 심사받을 것이 없습니다.
 * - 애드센스 정책상 같은 페이지에 다른 광고망을 함께 싣는 것 자체는 금지가
 *   아니므로, 승인 여부를 직접 막는 요소는 아닙니다.
 * - 다만 심사 크롤러가 보는 화면에 광고가 먼저 차 있는 상태는 "가치 없는
 *   콘텐츠" 판정에 유리하지 않습니다. 2026-12-25 재검토 요청 시점에 다시
 *   내릴지 정하면 되고, 이 값 한 줄만 바꾸면 단위 ID·배치·로더는 그대로입니다.
 */
export const ENABLE_ADFIT = true;

/**
 * 광고를 싣지 않는 페이지.
 *
 * 규칙은 하나입니다: **noindex 인 페이지에는 광고를 싣지 않는다.**
 * 색인할 가치가 없다고 스스로 선언한 페이지에 광고만 싣는 상태를 만들지 않기
 * 위함입니다. Google 게시자 정책의 Valuable Inventory 항목과 같은 취지이고,
 * 애드핏 운영정책의 매체 콘텐츠 심사에도 같은 기준이 적용됩니다.
 *
 * 아래 목록은 src/app 의 metadata.robots 설정과 1:1로 대응합니다.
 *
 * - /history, /map   : 사용자 개인 기록·내부 탐색용 화면 (본문 거의 없음)
 * - /daily/adsense   : noindex 로 운영 중인 계산기
 * - /embed/*         : 외부 사이트 iframe 삽입용 위젯
 * - /en/*            : noindex 인 영문 계산기 (색인 대상인 /en/guide/* 는 제외)
 *
 * AdFitBanner 가 이 함수로 배너 게재 범위를 정합니다.
 * 애드센스 로더 스크립트(AdsenseScript)는 광고를 그리지 않는 로더라서 경로와
 * 무관하게 <head> 에 한 번 싣습니다. 그래야 초기 HTML 만 보는 심사 크롤러가
 * 스크립트를 확인할 수 있습니다.
 */
const AD_FREE_EXACT = new Set(['/history', '/map', '/daily/adsense']);

export function isAdFree(pathname: string): boolean {
  if (AD_FREE_EXACT.has(pathname)) return true;
  if (pathname.startsWith('/embed')) return true;
  // 영문 가이드 본문은 색인 대상이므로 광고 게재, 나머지 /en 계산기는 제외
  if (pathname.startsWith('/en/guide')) return false;
  if (pathname === '/en' || pathname.startsWith('/en/')) return true;
  return false;
}

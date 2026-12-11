/**
 * 광고 게재 스위치와 제외 목록.
 */

/**
 * 카카오 애드핏 노출 스위치 — 지금은 끔(2026-12-12).
 *
 * 흐름:
 *  - 2026-12-03 애드센스 재심사 대응으로 내림
 *  - 2026-12-12 다시 켬 (심사가 길어지는 동안의 최소 수익원)
 *  - 2026-12-12 사용자 요청으로 다시 내림 — 계산기 결과 화면을 제휴 카드 중심으로
 *    정리하면서, 광고 슬롯이 계산 흐름을 끊지 않게 하려는 판단입니다.
 *
 * 이 값이 false 이면 AdFitBanner 가 즉시 null 을 돌려주고 AdFitLoader 도 스크립트를
 * 붙이지 않으므로, 페이지에 남아 있는 <AdFitBanner /> 자리는 아무것도 그리지 않습니다
 * (단위 ID·배치·로더 코드는 그대로 두어 한 줄로 다시 켤 수 있게 합니다).
 * 개인정보처리방침의 애드핏 쿠키 고지는 슬롯이 다시 켜질 수 있어 남겨 둡니다.
 */
export const ENABLE_ADFIT = false;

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

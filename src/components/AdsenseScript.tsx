/**
 * 애드센스 로더 스크립트.
 *
 * 애드센스 심사 크롤러는 **초기 HTML 의 <head>** 에서 이 스크립트 태그를 찾습니다.
 * 예전처럼 'use client' + next/script(afterInteractive) 로 두면 초기 HTML 에는
 * <link rel="preload"> 만 남고 실제 <script> 는 하이드레이션 뒤에 붙어서,
 * "사이트에서 애드센스 코드를 찾을 수 없다"로 반려됩니다.
 *
 * 그래서 클라이언트 훅 없이 서버 컴포넌트로 두고, layout.tsx 의 <head> 안에서
 * 그대로 렌더해 정적 HTML 에 박히게 합니다. async 라 렌더를 막지 않습니다.
 *
 * 경로별 제외(utils/ads 의 isAdFree)는 이 스크립트에 적용하지 않습니다.
 * 이건 광고를 그리는 코드가 아니라 로더이고, 경로를 서버에서 알 수 없는
 * 정적 <head> 에서는 판단할 수 없습니다. 광고 단위를 다는 쪽에서만 경로를
 * 가리면 됩니다(현재 애드센스 광고 단위는 없고, 애드핏은 AdFitBanner 가
 * isAdFree 로 거릅니다).
 */
export default function AdsenseScript() {
  return (
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3741035032582828"
      crossOrigin="anonymous"
    />
  );
}

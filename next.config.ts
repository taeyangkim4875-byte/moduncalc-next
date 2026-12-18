import type { NextConfig } from "next";

/**
 * 결과 링크를 공유했을 때 미리보기 카드를 읽어 가는 소셜 봇(스크래퍼) UA.
 * 검색 엔진 크롤러(Googlebot 등)는 넣지 않는다 — 검색 색인에는 정적 페이지 전체를 보여 줘야 한다.
 */
const SOCIAL_BOT_UA =
  "KakaoTalk-Scrap|facebookexternalhit|Twitterbot|Slackbot|Discordbot|TelegramBot|WhatsApp|LinkedInBot|Pinterest|Embedly|Iframely|SkypeUriPreview|redditbot";

/**
 * 계산기 페이지는 정적(SSG)으로 내보낸다. 다만 쿼리스트링에 입력값이 담긴
 * 결과 링크를 소셜 봇이 요청할 때만 /api/share-og 로 보내 결과 숫자가 찍힌
 * og:image 를 돌려준다. (예전에는 8개 페이지의 generateMetadata 가 searchParams 를
 * 읽어 페이지 전체가 요청마다 동적 SSR 로 렌더됐다.)
 */
const SHARE_BOT_ROUTES: Array<{ source: string; page: string }> = [
  { source: "/loan", page: "loan" },
  { source: "/salary", page: "salary" },
  { source: "/salary/insurance", page: "insurance" },
  { source: "/health/bmi", page: "bmi" },
  { source: "/realestate/acqtax", page: "acqtax" },
  { source: "/tax/eitc", page: "eitc" },
  { source: "/tax/property", page: "property" },
  { source: "/pension/nps", page: "nps" },
];

const nextConfig: NextConfig = {
  trailingSlash: false,
  async headers() {
    return [
      // 예전 src/proxy.ts(middleware)가 하던 일을 라우팅 설정으로 옮겼다.
      // 정적 응답에도 CDN 라우팅 레이어에서 바로 붙어 서버 함수(CPU)를 쓰지 않는다.
      {
        source:
          "/((?!api|_next/static|_next/image|favicon|icons|sw\\.js|manifest|embed).*)",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
      {
        source: "/embed/:path*",
        headers: [
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "Content-Security-Policy", value: "frame-ancestors *" },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: SHARE_BOT_ROUTES.map(({ source, page }) => ({
        source,
        has: [
          {
            type: "header" as const,
            key: "user-agent",
            value: `.*(${SOCIAL_BOT_UA}).*`,
          },
        ],
        destination: `/api/share-og/${page}`,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;

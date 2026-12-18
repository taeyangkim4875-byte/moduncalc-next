import { NextResponse, type NextRequest } from 'next/server';
import { getShareMeta, isSharePageKey } from '@/utils/shareOg';

/**
 * 결과 링크를 공유했을 때 소셜 봇(카카오톡 스크랩·페이스북·X 등)이 읽는 미리보기 HTML.
 *
 * 계산기 페이지는 정적(SSG)으로 내보내면서도, 쿼리스트링이 붙은 결과 링크의
 * og:image(결과 숫자가 찍힌 카드)를 유지하려고 next.config.ts 의 rewrite 가
 * 소셜 봇 요청만 이 핸들러로 보낸다. React 렌더링 없이 문자열 한 장만 돌려주므로
 * 비용이 거의 없다.
 *
 * 응답을 CDN 에 캐시하지 않는다(private, no-store). 같은 주소라도 봇과 사람이
 * 서로 다른 응답을 받아야 하는데, CDN 캐시 키는 User-Agent 를 구분하지 않기 때문이다.
 */
export const dynamic = 'force-dynamic';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ page: string }> },
) {
  const { page } = await params;
  if (!isSharePageKey(page)) {
    return new NextResponse('Not Found', { status: 404 });
  }

  // rewrite 로 들어오므로 /api/share-og/loan?amount=... 처럼 원래 쿼리스트링이 그대로 붙는다.
  const sp = request.nextUrl.searchParams;
  const meta = getShareMeta(page, sp);
  const image = meta.imageUrl.startsWith('http')
    ? meta.imageUrl
    : `https://moduncalc.com${meta.imageUrl}`;
  const title = `${meta.title} | 모든 계산기`;

  const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(meta.description)}">
<link rel="canonical" href="${esc(meta.canonical)}">
<meta name="robots" content="noindex">
<meta property="og:type" content="website">
<meta property="og:locale" content="ko_KR">
<meta property="og:site_name" content="모든 계산기">
<meta property="og:title" content="${esc(meta.ogTitle)}">
<meta property="og:description" content="${esc(meta.ogDescription)}">
<meta property="og:url" content="${esc(meta.canonical)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@moduncalc">
<meta name="twitter:title" content="${esc(meta.ogTitle)}">
<meta name="twitter:description" content="${esc(meta.ogDescription)}">
<meta name="twitter:image" content="${esc(image)}">
</head>
<body></body>
</html>
`;

  return new NextResponse(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
}

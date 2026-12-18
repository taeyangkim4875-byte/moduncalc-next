import type { Metadata } from 'next';
import EmbedClient from './EmbedClient';
import { EMBED_SLUGS } from '../slugs';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * 임베드 페이지는 남의 블로그에 박히는 iframe 이라 방문마다 서버가 그릴 이유가 없다.
 * 아는 계산기 목록을 정적으로 미리 만들고, 나머지 slug 는 404 로 끝낸다.
 */
export function generateStaticParams() {
  return EMBED_SLUGS.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default async function EmbedPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <EmbedClient slug={slug} />;
}

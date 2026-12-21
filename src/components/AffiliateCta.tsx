'use client';

import type { ReactNode } from 'react';
import { trackAffiliateClick } from '@/utils/analytics';

/**
 * 제휴 카드 CTA 링크 (클라이언트 컴포넌트).
 *
 * AffiliateCard 는 서버 컴포넌트라 onClick 을 달 수 없어서, 링크 하나만
 * 클라이언트로 떼어 냈다. 클릭할 때 GA4 로 `affiliate_click` 이벤트를 보내
 * 페이지(route)별·상품(product)별 클릭률을 볼 수 있다.
 * 링크 속성(새 탭 · sponsored nofollow noopener noreferrer)은 서버 때와 같다.
 */
export default function AffiliateCta({
  href,
  route,
  product,
  className,
  children,
}: {
  href: string;
  route: string;
  product: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className={className}
      onClick={() => trackAffiliateClick(route, product)}
    >
      {children}
    </a>
  );
}

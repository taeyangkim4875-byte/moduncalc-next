import { resolveAffiliateOffer } from '@/data/affiliateOffers';

/**
 * 계산 결과 아래에 붙는 제휴 카드 (서버 컴포넌트).
 *
 * 구조 원칙 — work/monetization-plan-2026-12-12.md 4장:
 *  - 페이지당 카드 **1개**. "다음 할 일"(NextSteps) 카드와 같은 자리·같은 폭에 두되,
 *    라벨("제휴")을 달고 테두리를 달리 해서 광고나 우리 콘텐츠로 오인되지 않게 한다.
 *  - 대가성 고지(disclosureText)는 **항상** 카드 안에 노출한다(공정위 추천·보증 심사지침).
 *  - 링크는 새 탭, rel="sponsored nofollow noopener noreferrer".
 *    sponsored·nofollow 는 유료 링크 표시(구글 링크 스팸 정책), noopener·noreferrer 는
 *    외부 페이지에 window.opener 와 유입 경로를 넘기지 않기 위한 것.
 *
 * 지금은 데이터의 url 이 전부 "" 이라 resolveAffiliateOffer 가 null 을 돌려주고,
 * 이 컴포넌트는 아무것도 그리지 않는다. 즉 라이브 HTML 에 빈 박스도, 가짜 링크도
 * 남지 않는다. 실제 링크를 받으면 src/data/affiliateOffers.ts 의 url 만 채우면 된다.
 *
 * 네트워크 추적 스크립트(애드픽·링크프라이스 제공 스크립트)는 넣지 않는다.
 * 이 사이트는 정적 페이지가 많고 Core Web Vitals 가 애드센스 심사에도 영향을 준다.
 * 추적은 링크 + UTM 으로 시작한다.
 */
export default function AffiliateCard({ route }: { route: string }) {
  const offer = resolveAffiliateOffer(route);
  if (!offer) return null;

  return (
    <section
      aria-labelledby={`affiliate-${route.replace(/\//g, '-')}`}
      className="mt-4 mb-2 rounded-2xl border-[1.5px] border-dashed border-[var(--line)] bg-[var(--bg)] px-3.5 py-3"
    >
      <div className="flex items-center gap-1.5">
        <span className="rounded bg-[var(--primary-weak)] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[var(--primary-dark)]">
          {offer.badge}
        </span>
        <h2
          id={`affiliate-${route.replace(/\//g, '-')}`}
          className="min-w-0 flex-1 text-[13.5px] font-extrabold leading-snug text-[var(--ink)]"
        >
          {offer.title}
        </h2>
      </div>
      <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--sub)]">{offer.description}</p>
      <a
        href={offer.url}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className="mt-2.5 flex items-center justify-center gap-1 rounded-xl bg-[var(--primary)] px-3 py-2.5 text-[13px] font-extrabold text-white no-underline transition-colors hover:bg-[var(--primary-dark)]"
      >
        {offer.ctaLabel}
        <span aria-hidden="true">↗</span>
      </a>
      <p className="mt-2 text-[10.5px] leading-snug text-[var(--sub)]">{offer.disclosureText}</p>
    </section>
  );
}

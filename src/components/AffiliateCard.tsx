import { resolveAffiliateOffer, isNaverConnectUrl, NAVER_DISCLOSURE } from '@/data/affiliateOffers';

/**
 * 계산 결과 아래에 붙는 상품 추천 카드 (서버 컴포넌트).
 *
 * 구조 원칙 — work/monetization-plan-2026-12-12.md 4장:
 *  - 페이지당 카드 **1개**. "다음 할 일"(NextSteps) 카드와 같은 자리·같은 폭에 두되,
 *    채널 라벨을 달고 테두리를 달리 해서 광고나 우리 콘텐츠로 오인되지 않게 한다.
 *  - 왼쪽 92px 썸네일 + 오른쪽 정보(라벨·상품명·가격·한 줄 소개)의 가로형. 폭이 좁은
 *    화면에서도 이미지가 텍스트를 밀어내지 않도록 썸네일 크기를 고정한다.
 *  - 대가성 고지(disclosureText)는 **항상** 카드 안에 노출한다(공정위 추천·보증 심사지침).
 *    쇼핑 커넥트 카드에는 네이버가 지정한 문구(NAVER_DISCLOSURE)를 한 줄 더 적는다.
 *  - 링크는 새 탭, rel="sponsored nofollow noopener noreferrer".
 *    sponsored·nofollow 는 유료 링크 표시(구글 링크 스팸 정책), noopener·noreferrer 는
 *    외부 페이지에 window.opener 와 유입 경로를 넘기지 않기 위한 것.
 *
 * 이미지는 public/images/affiliate/ 의 로컬 파일만 쓴다. shop-phinf.pstatic.net 을
 * 그대로 걸면 리퍼러 정책에 따라 깨질 수 있고, 원본이 1000px·1MB대라 썸네일로도 무겁다.
 * next/image 대신 <img> 를 쓰는 이유: 이미 400×400 으로 줄여 두었고(92px 표시의 4배),
 * 빌드만으로 끝나는 정적 자산이라 런타임 이미지 최적화 경로에 기대지 않으려는 것.
 *
 * 지금 url 이 빈 페이지(/salary/severance)는 resolveAffiliateOffer 가 null 을 돌려주므로
 * 이 컴포넌트는 아무것도 그리지 않는다. 실제 링크를 받으면 데이터의 url 만 채우면 된다.
 *
 * 네트워크 추적 스크립트(애드픽·링크프라이스 제공 스크립트)는 넣지 않는다.
 * 이 사이트는 정적 페이지가 많고 Core Web Vitals 가 애드센스 심사에도 영향을 준다.
 * 추적은 링크 + UTM 으로 시작한다.
 */
export default function AffiliateCard({ route }: { route: string }) {
  const offer = resolveAffiliateOffer(route);
  if (!offer) return null;

  // 쇼핑 커넥트 여부는 badge 문구가 아니라 링크 주소로 판단한다 — 2차 카드는
  // badge 가 상품 성격 라벨("건강 루틴 추천" 등)이라 '쇼핑 커넥트' 글자가 없다.
  const isNaverConnect = isNaverConnectUrl(offer.url);
  const titleId = `affiliate-${route.replace(/\//g, '-')}`;

  return (
    <section
      aria-labelledby={titleId}
      className="mt-4 mb-2 rounded-2xl border-[1.5px] border-[var(--line)] bg-white p-3 shadow-[var(--shadow)]"
    >
      <div className="flex items-start gap-3">
        {offer.imageUrl && (
          <div className="relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element -- 400×400 로 줄인 로컬 정적 자산, 92px 표시 */}
            <img
              src={offer.imageUrl}
              alt={offer.title}
              width={92}
              height={92}
              loading="lazy"
              decoding="async"
              className="h-[92px] w-[92px] rounded-xl border border-[var(--line)] object-cover"
            />
            {offer.discountBadge && (
              <span className="absolute -left-1 -top-1 rounded-md bg-[#F04452] px-1.5 py-0.5 text-[10px] font-extrabold leading-none text-white shadow-sm">
                {offer.discountBadge}
              </span>
            )}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <span className="inline-block rounded bg-[var(--primary-weak)] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[var(--primary-dark)]">
            {offer.badge}
          </span>
          <h2 id={titleId} className="mt-1 text-[13.5px] font-extrabold leading-snug text-[var(--ink)]">
            {offer.title}
          </h2>
          {offer.priceText && (
            <p className="mt-1 text-[12.5px] font-extrabold leading-none text-[#F04452]">{offer.priceText}</p>
          )}
          <p className="mt-1.5 text-[11.5px] leading-snug text-[var(--sub)]">{offer.description}</p>
        </div>
      </div>

      <a
        href={offer.url}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        className="mt-3 flex items-center justify-center gap-1 rounded-xl bg-[var(--primary)] px-3 py-2.5 text-[13px] font-extrabold text-white no-underline transition-colors hover:bg-[var(--primary-dark)]"
      >
        {offer.ctaLabel}
        <span aria-hidden="true">↗</span>
      </a>

      <p className="mt-2 text-[10.5px] leading-snug text-[var(--sub)]">{offer.disclosureText}</p>
      {isNaverConnect && (
        <p className="mt-0.5 text-[10.5px] leading-snug text-[var(--sub)]">{NAVER_DISCLOSURE}</p>
      )}
    </section>
  );
}

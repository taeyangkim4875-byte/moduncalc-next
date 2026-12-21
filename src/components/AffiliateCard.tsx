import { resolveAffiliateOffer, isNaverConnectUrl, NAVER_DISCLOSURE } from '@/data/affiliateOffers';
import AffiliateCta from './AffiliateCta';

/**
 * 계산 결과 아래에 붙는 상품 추천 카드 (서버 컴포넌트).
 *
 * 구조 원칙 — work/monetization-plan-2026-12-12.md 4장:
 *  - 페이지당 카드 **1개**, 계산기 컴포넌트 **바로 아래**. 사용자가 숫자를 본 직후
 *    시선이 자연스럽게 이어지는 자리이고, 설명 본문·NextSteps 보다 위에 둔다.
 *  - 왼쪽 썸네일 + 오른쪽 정보(라벨·상품명·가격·한 줄 소개)의 가로형. 폭이 좁은
 *    화면에서도 이미지가 텍스트를 밀어내지 않도록 썸네일 크기를 고정한다.
 *  - 대가성 고지(disclosureText)는 **항상** 카드 안에 노출한다(공정위 추천·보증 심사지침).
 *    쇼핑 커넥트 카드에는 네이버가 지정한 문구(NAVER_DISCLOSURE)를 한 줄 더 적는다.
 *  - 링크는 새 탭, rel="sponsored nofollow noopener noreferrer".
 *    sponsored·nofollow 는 유료 링크 표시(구글 링크 스팸 정책), noopener·noreferrer 는
 *    외부 페이지에 window.opener 와 유입 경로를 넘기지 않기 위한 것.
 *
 * 시선 설계(2026-12-12 두 번째 조정 — "괜찮네, 살만하네"가 바로 읽히게):
 *  - 일반 본문 카드(흰 배경 + 회색 테두리)와 구분되도록 **옅은 블루 그라데이션 배경 +
 *    블루 톤 테두리 + 부드러운 그림자**를 준다. 사이트의 프라이머리(#3182F6) 계열을
 *    쓰되 채도를 낮춰, 광고처럼 튀지 않고 "추천 박스"로 읽히게 한다.
 *  - 썸네일은 104px(넓은 화면 112px), 할인율은 이미지 모서리에 "38% OFF"로 붙인다.
 *  - 가격 숫자는 문자열 앞부분('39,900원')을 떼어 17px 흑자 굵기로 키우고,
 *    할인·별점·리뷰 같은 부가 정보는 작은 회색 글씨로 뒤에 둔다 — 숫자가 먼저 눈에 들어온다.
 *  - CTA 는 네이버 쇼핑 커넥트 링크일 때 네이버 그린(#03C75A)으로 채워, 카드 안에서
 *    가장 진한 면이 되게 한다(나머지는 전부 저채도). 호버 시 한 단계 진해지고 살짝 뜬다.
 *    네이버 링크가 아닌 제휴(향후 IRP 등)는 사이트 프라이머리 블루를 쓴다.
 *
 * 이미지는 public/images/affiliate/ 의 로컬 파일만 쓴다. shop-phinf.pstatic.net 을
 * 그대로 걸면 리퍼러 정책에 따라 깨질 수 있고, 원본이 1000px·1MB대라 썸네일로도 무겁다.
 * next/image 대신 <img> 를 쓰는 이유: 이미 400×400 으로 줄여 두었고(112px 표시의 3.5배),
 * 빌드만으로 끝나는 정적 자산이라 런타임 이미지 최적화 경로에 기대지 않으려는 것.
 *
 * 지금 url 이 빈 페이지(/salary/severance)는 resolveAffiliateOffer 가 null 을 돌려주므로
 * 이 컴포넌트는 아무것도 그리지 않는다. 실제 링크를 받으면 데이터의 url 만 채우면 된다.
 *
 * 네트워크 추적 스크립트(애드픽·링크프라이스 제공 스크립트)는 넣지 않는다.
 * 이 사이트는 정적 페이지가 많고 Core Web Vitals 가 애드센스 심사에도 영향을 준다.
 * 추적은 링크 + UTM 으로 시작한다.
 */

/** "39,900원 (38% 할인 · 별점 4.91, 리뷰 74)" → ["39,900원", "38% 할인 · 별점 4.91, 리뷰 74"] */
function splitPriceText(priceText: string): [string, string | null] {
  const match = priceText.match(/^([^(]+?)\s*\((.+)\)\s*$/);
  if (!match) return [priceText, null];
  return [match[1].trim(), match[2].trim()];
}

export default function AffiliateCard({ route }: { route: string }) {
  const offer = resolveAffiliateOffer(route);
  if (!offer) return null;

  // 쇼핑 커넥트 여부는 badge 문구가 아니라 링크 주소로 판단한다 — 2차 카드는
  // badge 가 상품 성격 라벨("건강 루틴 추천" 등)이라 '쇼핑 커넥트' 글자가 없다.
  const isNaverConnect = isNaverConnectUrl(offer.url);
  const titleId = `affiliate-${route.replace(/\//g, '-')}`;
  const [priceMain, priceMeta] = offer.priceText ? splitPriceText(offer.priceText) : ['', null];

  return (
    <section
      aria-labelledby={titleId}
      className="my-5 rounded-2xl border border-[#C9DDFB] bg-gradient-to-b from-[#F3F8FF] to-white p-3.5 shadow-[0_6px_20px_rgba(49,130,246,0.12)] transition-shadow hover:shadow-[0_10px_26px_rgba(49,130,246,0.18)]"
    >
      <div className="flex items-start gap-3.5">
        {offer.imageUrl && (
          <div className="relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element -- 400×400 로 줄인 로컬 정적 자산, 104~112px 표시 */}
            <img
              src={offer.imageUrl}
              alt={offer.title}
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
              className="h-[104px] w-[104px] rounded-xl border border-[#DCE7F8] bg-white object-cover shadow-sm sm:h-[112px] sm:w-[112px]"
            />
            {offer.discountBadge && (
              <span className="absolute -left-1.5 -top-1.5 rounded-lg bg-[#F04452] px-1.5 py-1 text-[10.5px] font-black leading-none tracking-tight text-white shadow-[0_2px_6px_rgba(240,68,82,0.35)]">
                {offer.discountBadge} OFF
              </span>
            )}
          </div>
        )}

        <div className="min-w-0 flex-1 pt-0.5">
          {offer.hook && (
            <p className="mb-1 flex items-start gap-1 text-[11.5px] font-bold leading-snug text-[var(--primary-dark)]">
              <span aria-hidden="true" className="mt-px shrink-0">✦</span>
              <span>{offer.hook}</span>
            </p>
          )}
          <span className="inline-block rounded bg-[var(--primary-weak)] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[var(--primary-dark)]">
            {offer.badge}
          </span>
          <h2 id={titleId} className="mt-1.5 text-[14px] font-extrabold leading-snug text-[var(--ink)]">
            {offer.title}
          </h2>
          {offer.priceText && (
            <p className="mt-2 flex flex-wrap items-baseline gap-x-1.5 leading-none">
              <span className="text-[17px] font-black tracking-tight text-[#F04452]">{priceMain}</span>
              {priceMeta && (
                <span className="text-[11px] font-semibold leading-tight text-[var(--sub)]">{priceMeta}</span>
              )}
            </p>
          )}
          <p className="mt-2 text-[11.5px] leading-snug text-[var(--sub)]">{offer.description}</p>
        </div>
      </div>

      <AffiliateCta
        href={offer.url}
        route={route}
        product={offer.title}
        className={`mt-3.5 flex items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-[14.5px] font-extrabold text-white no-underline shadow-[0_4px_12px_rgba(3,199,90,0.28)] transition-all hover:-translate-y-px hover:shadow-[0_6px_16px_rgba(3,199,90,0.36)] ${
          isNaverConnect ? 'bg-[#03C75A] hover:bg-[#02B152]' : 'bg-[var(--primary)] hover:bg-[var(--primary-dark)]'
        }`}
      >
        {offer.ctaLabel}
        <span aria-hidden="true">→</span>
      </AffiliateCta>

      <p className="mt-2 text-[10.5px] leading-snug text-[var(--sub)]">{offer.disclosureText}</p>
      {isNaverConnect && (
        <p className="mt-0.5 text-[10.5px] leading-snug text-[var(--sub)]">{NAVER_DISCLOSURE}</p>
      )}
    </section>
  );
}

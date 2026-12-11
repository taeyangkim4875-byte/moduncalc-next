/**
 * 페이지별 제휴(어필리에이트) 카드 데이터.
 *
 * 2026-12-12 현재 상태:
 *  - 노출 6곳: /daily/alcohol, /daily/baby100, /daily/pyeong, /daily/lunar, /daily/fuel, /daily/water
 *    (전부 네이버 쇼핑 커넥트 링크)
 *  - 비노출 1곳: /salary/severance — 아직 링크가 없어 url 이 "" 이고 카드가 그려지지 않는다
 *
 * AffiliateCard 는 url 이 비어 있으면 아무것도 그리지 않으므로, 링크가 없는 페이지에는
 * 빈 박스도, 가짜 링크도, 눌러도 갈 곳 없는 버튼도 나오지 않는다.
 *
 * 상품 정보는 발급받은 링크가 실제로 여는 상품 페이지를 2026-12-12 에 확인한 값이다.
 *   alcohol  랩온랩 K2 모닝해소제 30정 · 21,000원(38%) · 별점 4.87 · 리뷰 6,280
 *   baby100  개나리테이블 백일상 대여 · 39,900원(69%) · 별점 4.92 · 리뷰 2,389 · 배송비 18,000원 별도
 *   pyeong   듀플렉스 DP-G50UH 가습기 3.5L · 23,800원(35%) · 별점 4.81 · 리뷰 22,782
 *   lunar    엄마네한우 투뿔 선물세트 · 129,950원(75%) · 별점 4.87 · 리뷰 121,415
 *   fuel     벤딕트 루나 에어로 Qi2 거치대 · 36,900원(26%) · 별점 4.9 · 리뷰 27,784
 *   water    브리타 막스트라 프로 4+4 · 62,800원(10%) · 별점 4.89 · 리뷰 14,055
 * 별점·리뷰·가격은 판매자가 바꾸면 같이 바뀐다. 문구에 기준일을 적어 두고,
 * 프로모션이 끝나면 이 파일의 값만 갱신한다.
 *
 * 이미지 — shop-phinf.pstatic.net 은 리퍼러에 따라 막히고, 1000px 원본(최대 1.7MB)은
 * 썸네일 한 장에 너무 무겁다. 그래서 400×400 으로 줄여 public/images/affiliate/ 에
 * 로컬 파일로 두고 서빙한다(원본은 work/affiliate-originals/ 에 보관).
 * 카드가 92px 로 그리므로 400px 이면 레티나에서도 충분하다.
 *
 * 문구 원칙(표시광고법·공정위 추천보증 심사지침):
 *   - "무조건", "보장", "최대" 같은 단정·과장 표현 금지
 *   - 금융 상품은 "계좌 개설 안내"까지만 (투자 권유·보험 비교·중개로 읽히면 안 됨)
 *   - 대가성 표시(disclosureText)는 카드마다 항상 노출. 쇼핑 커넥트 카드에는
 *     네이버가 지정한 문구(NAVER_DISCLOSURE)를 함께 표시한다.
 *
 * 근거: work/monetization-plan-2026-12-12.md 3장(페이지별 매칭표)·4장(동선)·5장(구현 메모).
 */

import { isAdFree } from '@/utils/ads';

export type AffiliateOffer = {
  /** 카드가 붙는 페이지 경로. 라우트와 같은 문자열이어야 한다. */
  pageRoute: string;
  /** 카드 제목 — 상품명. */
  title: string;
  /** 짧은 추천 한 줄. */
  description: string;
  /** 링크 버튼 문구. */
  ctaLabel: string;
  /** 제휴 링크. 빈 문자열이면 카드를 렌더하지 않는다. */
  url: string;
  /** 카드 상단 라벨. 광고·본문과 구분되게 채널 이름을 적는다. */
  badge: string;
  /** 공정위 규정에 맞는 경제적 이해관계 고지. */
  disclosureText: string;
  /** 상품 썸네일 — public/ 기준 경로. 로컬 파일만 쓴다(외부 CDN 리퍼러 차단 회피). */
  imageUrl?: string;
  /** 가격·할인·별점 한 줄. */
  priceText?: string;
  /** 썸네일 위 모서리에 붙는 할인율 라벨(예: "38%"). */
  discountBadge?: string;
};

/**
 * 공정위 추천·보증 심사지침에 맞춘 기본 고지 문구.
 */
export const AFFILIATE_DISCLOSURE =
  '이 링크는 제휴 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받을 수 있습니다.';

/** 네이버 쇼핑 커넥트가 지정한 대가성 문구 — 쇼핑 커넥트 카드에는 이 줄을 함께 표시한다. */
export const NAVER_DISCLOSURE =
  '이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.';

const CHANNEL_BADGE = '네이버 쇼핑 커넥트 · 추천';
const CHANNEL_BADGE_PLAIN = '제휴';

/**
 * 대상 페이지의 오퍼. url 이 "" 인 항목은 카드가 렌더되지 않는다.
 */
export const AFFILIATE_OFFERS: Record<string, AffiliateOffer> = {
  /* ── 링크 발급 완료 (쇼핑 커넥트) ───────────────────────────────── */
  '/daily/alcohol': {
    pageRoute: '/daily/alcohol',
    title: '랩온랩 고농축 K2 히말라야 모닝해소제 (30정)',
    description: '술 마신 다음 날 아침을 가볍게, 100% 허브 추출물 고농축 숙취 케어',
    ctaLabel: '네이버에서 최저가 보기',
    url: 'https://naver.me/5xgBHlvr',
    badge: CHANNEL_BADGE,
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/alcohol.jpg',
    priceText: '21,000원 (38% 할인 · 별점 4.87)',
    discountBadge: '38%',
  },

  '/daily/baby100': {
    pageRoute: '/daily/baby100',
    title: '셀프 100일·돌상 소규모 전통/북유럽 대여 (개나리테이블)',
    description: '집에서 간편하게 차리는 우리 아기 백일상, 왕복 택배 대여로 준비',
    ctaLabel: '대여 구성 자세히 보기',
    url: 'https://naver.me/xVRNflSv',
    badge: CHANNEL_BADGE,
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/baby100.jpg',
    priceText: '39,900원 (69% 할인 · 별점 4.92, 배송비 별도)',
    discountBadge: '69%',
  },

  '/daily/pyeong': {
    pageRoute: '/daily/pyeong',
    title: '듀플렉스 무드등 초음파 통세척 대용량 가습기 3.5L',
    description: '원룸부터 거실까지 조용하고 위생적인 통세척 대용량 가습기',
    ctaLabel: '네이버에서 상품 보기',
    url: 'https://naver.me/GLhegub0',
    badge: CHANNEL_BADGE,
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/pyeong.jpg',
    priceText: '23,800원 (35% 할인 · 리뷰 2.2만+)',
    discountBadge: '35%',
  },

  '/daily/lunar': {
    pageRoute: '/daily/lunar',
    title: '엄마네한우 1++등급 투뿔 한우 선물세트 (구이용)',
    description: '명절·부모님 선물로 많이 찾는 1++등급 투뿔 한우 모듬 세트',
    ctaLabel: '선물세트 구성 보기',
    url: 'https://naver.me/x0OvDGgo',
    badge: CHANNEL_BADGE,
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/lunar.jpg',
    priceText: '129,950원 (75% 할인 · 리뷰 12만+)',
    discountBadge: '75%',
  },

  '/daily/fuel': {
    pageRoute: '/daily/fuel',
    title: '벤딕트 차량용 맥세이프 Qi2 무선 충전 거치대 (루나 에어로)',
    description: '운전 중 흔들림 없는 자석 고정과 15W 고속 무선 충전을 한 번에',
    ctaLabel: '네이버에서 상품 보기',
    url: 'https://naver.me/xM5pgbgj',
    badge: CHANNEL_BADGE,
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/fuel.jpg',
    priceText: '36,900원 (26% 할인 · 리뷰 2.7만+)',
    discountBadge: '26%',
  },

  '/daily/water': {
    pageRoute: '/daily/water',
    title: '브리타 정수기 필터 막스트라 프로 퓨어 퍼포먼스 (4입+4입)',
    description: '매일 마시는 물, 생수 페트병 대신 필터 교체로 경제적으로',
    ctaLabel: '네이버에서 최저가 보기',
    url: 'https://naver.me/GXF1XRGr',
    badge: CHANNEL_BADGE,
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/water.jpg',
    priceText: '62,800원 (10% 할인 · 리뷰 1.4만+)',
    discountBadge: '10%',
  },

  /* ── 링크 발급 전 — 카드 비노출 유지 ───────────────────────────── */
  '/salary/severance': {
    pageRoute: '/salary/severance',
    title: '퇴직금, IRP로 옮기면 세액공제 900만 원',
    description:
      'IRP 계좌로 받으면 수령할 때까지 과세가 미뤄집니다. 세액공제 한도는 연금저축 600만 원과 IRP를 합쳐 900만 원이고, 공제율은 소득에 따라 다릅니다(2026년 12월 기준).',
    ctaLabel: 'IRP 계좌 개설 조건 보기',
    url: '',
    badge: CHANNEL_BADGE_PLAIN,
    disclosureText: AFFILIATE_DISCLOSURE,
  },
};

/**
 * 이 경로에 지금 렌더할 오퍼가 있는지 판단한다.
 *
 * 세 가지를 함께 본다:
 *  1) 오퍼가 있고 url 이 실제로 채워져 있을 것 — 빈/가짜 링크 노출 방지
 *  2) url 이 https:// 로 시작할 것 — javascript: 핸들러나 상대경로가 실수로
 *     들어가도 눌리는 링크가 되지 않게 한다(제휴 링크는 전부 외부 https 주소다)
 *  3) noindex 페이지가 아닐 것 — 광고 제외 규칙(utils/ads 의 isAdFree)과 같은 원칙.
 *     색인할 가치가 없다고 선언한 화면에 외부 제휴 링크를 싣지 않는다.
 *
 * 렌더 판단을 컴포넌트 밖으로 빼 둔 이유는 단위 테스트로 고정하기 위해서다
 * (src/data/__tests__/affiliateOffers.test.ts).
 */
export function resolveAffiliateOffer(route: string): AffiliateOffer | null {
  const offer = AFFILIATE_OFFERS[route];
  if (!offer || !offer.url) return null;
  if (!offer.url.startsWith('https://')) return null;
  if (isAdFree(route)) return null;
  return offer;
}

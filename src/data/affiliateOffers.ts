/**
 * 페이지별 제휴(어필리에이트) 카드 데이터.
 *
 * 2026-12-12 현재 상태:
 *  - 노출 34곳 (전부 네이버 쇼핑 커넥트 링크)
 *    1차 6곳: /daily/alcohol, /daily/baby100, /daily/pyeong, /daily/lunar, /daily/fuel, /daily/water
 *    2차 11곳: /health/water, /daily/anniversary, /daily/gold, /daily/youtube, /health/sleep,
 *              /daily/bmi-child, /salary/live, /salary/annual,
 *              /realestate/convert, /realestate/commission, /realestate/registration
 *    3차 17곳: /daily/charcount, /calc, /salary/severance, /tax/income, /tax/vat, /loan,
 *              /daily/airfryer, /daily/travel, /daily/due-date, /salary/parental,
 *              /health/bmi, /health/bmr, /health/bodyfat, /daily/calorie, /health/bmi/reverse,
 *              /daily/electric, /daily/gas
 *  - 비노출 0곳. 3차 전에는 /salary/severance 가 IRP 오퍼 자리였지만 링크가 없어 비어 있었다.
 *
 * AffiliateCard 는 url 이 비어 있으면 아무것도 그리지 않으므로, 링크가 없는 페이지에는
 * 빈 박스도, 가짜 링크도, 눌러도 갈 곳 없는 버튼도 나오지 않는다.
 *
 * 상품 정보는 발급받은 링크가 실제로 여는 상품 페이지를 2026-12-12 에 확인한 값이다.
 *   1차
 *   alcohol   랩온랩 K2 모닝해소제 30정 · 21,000원(38%) · 별점 4.87 · 리뷰 6,280
 *   baby100   개나리테이블 백일상 대여 · 39,900원(69%) · 별점 4.92 · 리뷰 2,389 · 배송비 18,000원 별도
 *   pyeong    듀플렉스 DP-G50UH 가습기 3.5L · 23,800원(35%) · 별점 4.81 · 리뷰 22,782
 *   lunar     엄마네한우 투뿔 선물세트 · 129,950원(75%) · 별점 4.87 · 리뷰 121,415
 *   fuel      벤딕트 루나 에어로 Qi2 거치대 · 36,900원(26%) · 별점 4.9 · 리뷰 27,784
 *   water     브리타 막스트라 프로 4+4 · 62,800원(10%) · 별점 4.89 · 리뷰 14,055
 *   2차
 *   health/water   스탠리 퀜처 프로투어 플립 스트로우 텀블러 591ml · 39,900원(38%) · 별점 4.91 · 리뷰 74
 *   anniversary    헤트라스 프리미엄 디퓨저 500ml×3 · 25,800원(50%) · 별점 4.79 · 리뷰 84,078
 *   gold           벨에비뉴 24K 순금 코인 콩알금 골드바 · 33,800원(20%) · 별점 4.86 · 리뷰 210
 *   youtube        마타스튜디오 와이어리스1 무선 핀마이크 · 37,900원(31%) · 별점 4.87 · 리뷰 9,295
 *   health/sleep   슬립앤슬립 깊은잠 베개 S + 커버 · 95,000원(48%) · 별점 4.66 · 리뷰 24,382
 *   bmi-child      뉴트키즈타민 어린이 멀티비타민 30포 · 32,000원(할인 표기 없음) · 별점 4.74 · 리뷰 15,795
 *   salary/live·annual      오쏘몰 이뮨 30일분 + 바이탈M 7일분 · 94,900원(26%) · 별점 4.91 · 리뷰 101,988
 *   realestate/*   에어르 슬릭 무선 청소기 + 자동먼지비움 · 246,000원(38%) · 별점 4.84 · 리뷰 5,768
 * 별점·리뷰·가격은 판매자가 바꾸면 같이 바뀐다. 프로모션이 끝나면 이 파일의 값만 갱신한다.
 *
 *   3차 (2026-12-12 발급)
 *   kreate    크리에이트 알루미늄 노트북 거치대 T3 · 32,800원(38%) · 별점 4.83 · 리뷰 26,035
 *   에어프라이어 호일 · 9,900원(할인 표기 없음) · 별점 4.8 · 리뷰 1,364
 *   비토 캐리어 · 129,900원(15%) · 별점 4.83 · 리뷰 3,375
 *   슬립앤슬립 임산부 바디필로우 · 62,100원(37%) · 별점 4.76 · 리뷰 7,483
 *   카스 체지방 체중계 · 34,900원(2%) · 별점 4.85 · 리뷰 1,576
 *   한일의료기 탄소매트 · 69,000원(36%) · 별점 4.87 · 리뷰 24,745
 * 별점·리뷰·가격은 판매자가 바꾸면 같이 바뀐다. 프로모션이 끝나면 이 파일의 값만 갱신한다.
 *
 * 이미지 — shop-phinf.pstatic.net 은 리퍼러에 따라 막히고, 1000px 원본(최대 1.7MB)은
 * 썸네일 한 장에 너무 무겁다. 그래서 400×400 으로 줄여 public/images/affiliate/ 에
 * 로컬 파일로 두고 서빙한다(원본은 work/affiliate-originals/ 에 보관).
 * 카드가 92px 로 그리므로 400px 이면 레티나에서도 충분하다.
 * 같은 상품을 두 페이지에 쓰는 경우(salary 두 곳, realestate 세 곳) 이미지 파일도 하나를 공유한다.
 *
 * 문구 원칙(표시광고법·공정위 추천보증 심사지침):
 *   - "무조건", "보장", "최대", "최저가" 같은 단정·과장 표현 금지
 *     → CTA 는 "네이버에서 가격 보기" 로 통일한다. '최저가'는 판매 시점에 따라 사실이
 *       아니게 될 수 있어 단정 표시로 읽힐 소지가 있다. 가격은 카드 안에 실제 값을 적는다.
 *   - 금융 상품은 "계좌 개설 안내"까지만 (투자 권유·보험 비교·중개로 읽히면 안 됨)
 *   - 대가성 표시(disclosureText)는 카드마다 항상 노출. 쇼핑 커넥트 카드에는
 *     네이버가 지정한 문구(NAVER_DISCLOSURE)를 함께 표시한다.
 *     쇼핑 커넥트 여부는 badge 문자열이 아니라 링크 주소로 판단한다(isNaverConnectUrl).
 *     2차 카드의 badge 는 상품 성격 라벨("건강 루틴 추천" 등)이라 '쇼핑 커넥트' 글자가 없다.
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
  /** 카드 상단 라벨. 광고·본문과 구분되게 채널 이름이나 상품 성격을 적는다. */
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

/** 쇼핑 커넥트 카드의 기본 버튼 문구 — '최저가' 같은 단정 표현을 피한 값. */
export const DEFAULT_CTA = '네이버에서 가격 보기';

const CHANNEL_BADGE = '네이버 쇼핑 커넥트 · 추천';
const CHANNEL_BADGE_PLAIN = '제휴';

/**
 * 이 링크가 네이버 쇼핑 커넥트 링크인지 판단한다.
 *
 * 쇼핑 커넥트 링크는 짧은 주소(naver.me)로 발급되고, 길게 풀면 shopping.naver.com 이다.
 * 카드의 대가성 고지 두 줄(공정위 + 네이버 지정)을 링크 기준으로 붙이기 때문에,
 * badge 문구를 바꿔도(상품 성격 라벨로 바꿔도) 고지가 빠지지 않는다.
 */
export function isNaverConnectUrl(url: string): boolean {
  return /^https:\/\/(naver\.me\/|shopping\.naver\.com\/)/.test(url);
}

/**
 * 3차 카드가 공유하는 상품 정보 (pageRoute 는 붙는 쪽에서 정한다).
 * 같은 상품을 여러 페이지에 쓸 때 한 곳만 고치면 되도록 객체로 둔다.
 */
type SharedOffer = Omit<AffiliateOffer, 'pageRoute'>;

const CREATELAPTOP_STAND: SharedOffer = {
  title: '크리에이트 알루미늄 노트북 맥북 거치대 T3',
  description: '노트북 화면을 눈높이에 가깝게 올려 두는 접이식 알루미늄 거치대, 각도 조절 가능',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/5imGratj',
  badge: '책상 위 생산성',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/laptop-stand.jpg',
  priceText: '32,800원 (38% 할인 · 별점 4.83, 리뷰 26,035)',
  discountBadge: '38%',
};

const SLIPNSLIP_BODY_PILLOW: SharedOffer = {
  title: '슬립앤슬립 리얼오가닉 임산부 S자형 바디필로우',
  description: '옆으로 누울 때 배와 허리를 받쳐 주는 S자형 바디필로우, 오가닉 소재 커버',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/xONplhmE',
  badge: '임신·출산 준비',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/body-pillow.jpg',
  priceText: '62,100원 (37% 할인 · 별점 4.76, 리뷰 7,483)',
  discountBadge: '37%',
};

const CAS_BODY_SCALE: SharedOffer = {
  title: '카스 CAS 스마트인 바디 체지방 체중계 BFA-S15',
  description: '체중·체지방·체성분을 앱으로 기록하는 블루투스 스마트 체중계',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/56XSufYo',
  badge: '체성분 관리',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/body-scale.jpg',
  priceText: '34,900원 (2% 할인 · 별점 4.85, 리뷰 1,576)',
  discountBadge: '2%',
};

const HANIL_CARBON_MAT: SharedOffer = {
  title: '한일의료기 탄소매트 1인용 전기매트',
  description: '겨울철 난방을 보조하는 1인용 탄소매트, 전자파 차단 설계',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/5K6KPwlU',
  badge: '겨울 난방 추천',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/carbon-mat.jpg',
  priceText: '69,000원 (36% 할인 · 별점 4.87, 리뷰 24,745)',
  discountBadge: '36%',
};

/**
 * 대상 페이지의 오퍼. url 이 "" 인 항목은 카드가 렌더되지 않는다.
 */
export const AFFILIATE_OFFERS: Record<string, AffiliateOffer> = {
  /* ── 링크 발급 완료 (쇼핑 커넥트) — 1차 6곳 ─────────────────────── */
  '/daily/alcohol': {
    pageRoute: '/daily/alcohol',
    title: '랩온랩 고농축 K2 히말라야 모닝해소제 (30정)',
    description: '술 마신 다음 날 아침을 가볍게, 100% 허브 추출물 고농축 숙취 케어',
    ctaLabel: DEFAULT_CTA,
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
    ctaLabel: '네이버에서 대여 구성 보기',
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
    ctaLabel: '네이버에서 선물세트 구성 보기',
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
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/GXF1XRGr',
    badge: CHANNEL_BADGE,
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/water.jpg',
    priceText: '62,800원 (10% 할인 · 리뷰 1.4만+)',
    discountBadge: '10%',
  },

  /* ── 링크 발급 완료 (쇼핑 커넥트) — 2차 8종 상품 / 11개 페이지 ─── */
  '/health/water': {
    pageRoute: '/health/water',
    title: '스탠리 퀜처 프로투어 플립 스트로우 텀블러 591ml',
    description: '하루 물 섭취 목표를 꾸준히 채울 수 있는 591ml 보온·보냉 빨대 텀블러',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/FVFMNF0l',
    badge: '건강 루틴 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/health-water.jpg',
    priceText: '39,900원 (38% 할인 · 별점 4.91, 리뷰 74)',
    discountBadge: '38%',
  },

  '/daily/anniversary': {
    pageRoute: '/daily/anniversary',
    title: '헤트라스 프리미엄 대용량 디퓨저 500ml×3개 선물세트',
    description: '기념일·집들이 선물로 많이 찾는 대용량 실내 디퓨저 3종 세트',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/xaTcNfdf',
    badge: '기념일 선물 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/anniversary.jpg',
    priceText: '25,800원 (50% 할인 · 별점 4.79, 리뷰 84,078)',
    discountBadge: '50%',
  },

  '/daily/gold': {
    pageRoute: '/daily/gold',
    title: '벨에비뉴 24K 순금 코인 콩알금 미니 골드바',
    description: '소액으로 24K 순금을 모아볼 수 있는 미니 코인형 금테크 상품',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/GVVRBEcd',
    badge: '소액 금테크 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/gold.jpg',
    priceText: '33,800원 (20% 할인 · 별점 4.86, 리뷰 210)',
    discountBadge: '20%',
  },

  '/daily/youtube': {
    pageRoute: '/daily/youtube',
    title: '마타스튜디오 와이어리스1 무선 핀마이크 C타입',
    description: '스마트폰에 바로 꽂아 쓰는 유튜브·쇼츠 촬영용 무선 핀마이크',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/FHOfrVPj',
    badge: '크리에이터 장비',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/youtube.jpg',
    priceText: '37,900원 (31% 할인 · 별점 4.87, 리뷰 9,295)',
    discountBadge: '31%',
  },

  '/health/sleep': {
    pageRoute: '/health/sleep',
    title: '슬립앤슬립 아이유 깊은잠 베개 S + 면 베개커버 1P',
    description: '수면 사이클에 맞춰 목과 어깨를 지지해 주는 경추형 베개 세트',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/GP21KlJv',
    badge: '숙면 케어 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/sleep.jpg',
    priceText: '95,000원 (48% 할인 · 별점 4.66, 리뷰 24,382)',
    discountBadge: '48%',
  },

  '/daily/bmi-child': {
    pageRoute: '/daily/bmi-child',
    title: '뉴트키즈타민 어린이 종합 멀티 비타민 아연 30포',
    description: '성장기 어린이의 필수 비타민과 아연을 한 포에 담은 종합 영양제',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/F2L2MnHt',
    badge: '성장기 영양 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/bmi-child.jpg',
    priceText: '32,000원 (별점 4.74, 리뷰 15,795)',
  },

  '/salary/live': {
    pageRoute: '/salary/live',
    title: '동아제약 오쏘몰 이뮨 30일분 + 바이탈M 7일분 증정',
    description: '바쁜 직장인들이 활력 관리를 위해 많이 찾는 프리미엄 멀티비타민',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/xEXEu6UQ',
    badge: '직장인 컨디션 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/orthomol.jpg',
    priceText: '94,900원 (26% 할인 · 별점 4.91, 리뷰 101,988)',
    discountBadge: '26%',
  },

  '/salary/annual': {
    pageRoute: '/salary/annual',
    title: '동아제약 오쏘몰 이뮨 30일분 + 바이탈M 7일분 증정',
    description: '바쁜 직장인들이 활력 관리를 위해 많이 찾는 프리미엄 멀티비타민',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/xEXEu6UQ',
    badge: '직장인 컨디션 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/orthomol.jpg',
    priceText: '94,900원 (26% 할인 · 별점 4.91, 리뷰 101,988)',
    discountBadge: '26%',
  },

  '/realestate/convert': {
    pageRoute: '/realestate/convert',
    title: '에어르 슬릭 무선 청소기 + 자동먼지비움',
    description: '이사·입주 준비 시 많이 찾는 자동 먼지 비움 스테이션 포함 무선 청소기',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/GSQOrcQR',
    badge: '이사·입주 가전 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/realestate-vacuum.jpg',
    priceText: '246,000원 (38% 할인 · 별점 4.84, 리뷰 5,768)',
    discountBadge: '38%',
  },

  '/realestate/commission': {
    pageRoute: '/realestate/commission',
    title: '에어르 슬릭 무선 청소기 + 자동먼지비움',
    description: '이사·입주 준비 시 많이 찾는 자동 먼지 비움 스테이션 포함 무선 청소기',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/GSQOrcQR',
    badge: '이사·입주 가전 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/realestate-vacuum.jpg',
    priceText: '246,000원 (38% 할인 · 별점 4.84, 리뷰 5,768)',
    discountBadge: '38%',
  },

  '/realestate/registration': {
    pageRoute: '/realestate/registration',
    title: '에어르 슬릭 무선 청소기 + 자동먼지비움',
    description: '이사·입주 준비 시 많이 찾는 자동 먼지 비움 스테이션 포함 무선 청소기',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/GSQOrcQR',
    badge: '이사·입주 가전 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/realestate-vacuum.jpg',
    priceText: '246,000원 (38% 할인 · 별점 4.84, 리뷰 5,768)',
    discountBadge: '38%',
  },

  /* ── 링크 발급 완료 (쇼핑 커넥트) — 3차 6종 상품 / 17개 페이지 ──── */
  /*
   * 3차 카드의 badge 는 2차와 같이 상품 성격 라벨을 쓴다(쇼핑 커넥트 여부는
   * 링크 주소로 판단하므로 고지 두 줄은 그대로 붙는다).
   * 같은 상품을 여러 페이지에 쓰는 경우 링크·이미지·상품명이 같은 객체를 공유한다.
   */
  '/daily/charcount': {
    pageRoute: '/daily/charcount',
    ...CREATELAPTOP_STAND,
  },

  '/calc': {
    pageRoute: '/calc',
    ...CREATELAPTOP_STAND,
  },

  '/salary/severance': {
    pageRoute: '/salary/severance',
    ...CREATELAPTOP_STAND,
  },

  '/tax/income': {
    pageRoute: '/tax/income',
    ...CREATELAPTOP_STAND,
  },

  '/tax/vat': {
    pageRoute: '/tax/vat',
    ...CREATELAPTOP_STAND,
  },

  '/loan': {
    pageRoute: '/loan',
    ...CREATELAPTOP_STAND,
  },

  '/daily/airfryer': {
    pageRoute: '/daily/airfryer',
    title: '이놀 무표백 에어프라이어 종이호일 150매',
    description: '바스켓에 깔아 기름때와 세척 부담을 줄이는 무표백 종이호일, 150매 넉넉한 구성',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/5NeEm9eS',
    badge: '주방 살림 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/airfryer-foil.jpg',
    priceText: '9,900원 (별점 4.8, 리뷰 1,364)',
  },

  '/daily/travel': {
    pageRoute: '/daily/travel',
    title: '비토 여행용 캐리어 24인치·26인치 프리미엄 TSA',
    description: 'TSA 잠금장치와 확장 기능을 갖춘 여행용 캐리어, 24·26인치 두 가지 크기',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/5Hyec4ki',
    badge: '여행 준비 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/carrier.jpg',
    priceText: '129,900원 (15% 할인 · 별점 4.83, 리뷰 3,375)',
    discountBadge: '15%',
  },

  '/daily/due-date': {
    pageRoute: '/daily/due-date',
    ...SLIPNSLIP_BODY_PILLOW,
  },

  '/salary/parental': {
    pageRoute: '/salary/parental',
    ...SLIPNSLIP_BODY_PILLOW,
  },

  '/health/bmi': {
    pageRoute: '/health/bmi',
    ...CAS_BODY_SCALE,
  },

  '/health/bmr': {
    pageRoute: '/health/bmr',
    ...CAS_BODY_SCALE,
  },

  '/health/bodyfat': {
    pageRoute: '/health/bodyfat',
    ...CAS_BODY_SCALE,
  },

  '/daily/calorie': {
    pageRoute: '/daily/calorie',
    ...CAS_BODY_SCALE,
  },

  '/health/bmi/reverse': {
    pageRoute: '/health/bmi/reverse',
    ...CAS_BODY_SCALE,
  },

  '/daily/electric': {
    pageRoute: '/daily/electric',
    ...HANIL_CARBON_MAT,
  },

  '/daily/gas': {
    pageRoute: '/daily/gas',
    ...HANIL_CARBON_MAT,
  },
};

/**
 * 퇴직금 → IRP 계좌 개설 오퍼(CPA)는 링크가 아직 없다.
 * 3차에서 /salary/severance 자리를 쇼핑 커넥트 상품에 내줬지만, 금융 제휴가
 * 열리면 이 정의의 url 만 채워 따로 등록하면 된다. 지금은 렌더되지 않는다.
 */
export const PENDING_IRP_OFFER: AffiliateOffer = {
  pageRoute: '/salary/severance',
  title: '퇴직금, IRP로 옮기면 세액공제 900만 원',
  description:
    'IRP 계좌로 받으면 수령할 때까지 과세가 미뤄집니다. 세액공제 한도는 연금저축 600만 원과 IRP를 합쳐 900만 원이고, 공제율은 소득에 따라 다릅니다(2026년 12월 기준).',
  ctaLabel: 'IRP 계좌 개설 조건 보기',
  url: '',
  badge: CHANNEL_BADGE_PLAIN,
  disclosureText: AFFILIATE_DISCLOSURE,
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

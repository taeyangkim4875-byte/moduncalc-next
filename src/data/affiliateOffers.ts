/**
 * 페이지별 제휴(어필리에이트) 카드 데이터.
 *
 * 2026-12-25 (5차) 현재 상태:
 *  - 노출 77곳 · 상품 33종 (전부 네이버 쇼핑 커넥트 링크)
 *    1~3차 34곳(상품 20종)은 2026-12-12에 발급한 링크 그대로.
 *    4차 39곳(신규 상품 10종)을 2026-12-21에 추가했다.
 *    5차 4곳(신규 상품 3종)을 2026-12-25에 추가했다.
 *    - 4차 신규 상품: 불스원샷 1+1(10%), 홍삼정 에브리데이 365(10%),
 *      레트로 기계식 계산기(12%), 2027 미니달력(8%), 2027 탁상달력(23%),
 *      리훈 가계부(8%), 워크페이퍼 매출 장부(10%), 에어팟 프로 3(2%+추가 3%),
 *      데스커 컴퓨터 책상(5%), 데스커 올라운드 체어(5%)
 *    - 기존 3차에서 맥락이 약했던 노트북 거치대 5곳(/calc, /salary/severance,
 *      /tax/income, /tax/vat, /loan)은 각 페이지에 맞는 상품으로 바꿨다.
 *    - 노트북 거치대는 /daily/charcount, /pension/jobless 로, 청소기는 /realestate/* 4곳,
 *      금테크는 /daily/gold, /tax/gift 로 이어 간다.
 *    - 5차 신규 상품: 축의금 봉투 50p(5%), 벤딕트 타이어 공기압 주입기(8%),
 *      듀플렉스 써큘레이터(8%). /realestate/rental 은 기존 에어르 무선 청소기를 재사용한다.
 *  - 비노출 9곳 — 한국어 계산기 86곳 중 카드가 없는 나머지:
 *    /realestate/transfer, /tax/inherit, /tax/property,
 *    /daily/password, /daily/random, /daily/age,
 *    /daily/dutch, /daily/tip-split, /daily/adsense
 *    (/daily/adsense 는 noindex 라서 isAdFree() 에서 제외된다 — 카드를 넣어도 안 뜬다)
 *
 * AffiliateCard 는 url 이 비어 있으면 아무것도 그리지 않으므로, 링크가 없는 페이지에는
 * 빈 박스도, 가짜 링크도, 눌러도 갈 곳 없는 버튼도 나오지 않는다.
 *
 * 상품명·가격·할인율·별점·리뷰는 발급 링크가 실제로 여는 상품 정보를 2026-12-21
 * `발급 링크 관리`에서 확인한 값이다. 판매자가 바꾸면 같이 바뀐다.
 *
 * 이미지 — shop-phinf.pstatic.net 은 리퍼러에 따라 막히고, 1000px 원본(최대 1.7MB)은
 * 썸네일 한 장에 너무 무겁다. 그래서 400×400 으로 줄여 public/images/affiliate/ 에
 * 로컬 파일로 두고 서빙한다(원본은 work/affiliate-originals/ 에 보관).
 * 카드가 92px 로 그리므로 400px 이면 레티나에서도 충분하다.
 *
 * 문구 원칙(표시광고법·공정위 추천보증 심사지침):
 *   - "무조건", "보장", "최대", "최저가" 같은 단정·과장 표현 금지
 *     → CTA 는 "네이버에서 가격 보기" 로 통일한다.
 *   - 금융 상품은 "계좌 개설 안내"까지만 (투자 권유·보험 비교·중개로 읽히면 안 됨)
 *   - 대가성 표시(disclosureText)는 카드마다 항상 노출. 쇼핑 커넥트 카드에는
 *     네이버가 지정한 문구(NAVER_DISCLOSURE)를 함께 표시한다.
 *     쇼핑 커넥트 여부는 badge 문자열이 아니라 링크 주소로 판단한다(isNaverConnectUrl).
 *
 * 근거: work/monetization-plan-2026-12-12.md, work/affiliate-batch4-links.md (2026-12-21).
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
  /** 카드 맨 위에 붙는 맥락형 브릿지 문구(페이지별). 없으면 AFFILIATE_HOOKS 에서 찾는다. */
  hook?: string;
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

/* ── 4차 (2026-12-21): 고수수료·계절·맥락형 상품 10종 ───────────────── */

const BULLSONE_SHOT: SharedOffer = {
  title: '[1+1] 불스원샷 시그니처 500ml 연료첨가제 (휘발유)',
  description: '주유할 때 넣어 연료계통을 관리하는 휘발유용 연료첨가제, 1+1 구성',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/GVVFotwr',
  badge: '자동차 관리 추천',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/bullsone-shot.jpg',
  priceText: '38,900원 (50% 할인 · 별점 4.9, 리뷰 44,913)',
  discountBadge: '50%',
};

const RED_GINSENG: SharedOffer = {
  title: '순수식품 6년근 홍삼정 진액 에브리데이 365 (100포+100포)',
  description: '하루 한 포씩 간편하게 챙기는 6년근 홍삼 스틱, 100포+100포 구성',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/F1austFB',
  badge: '건강 루틴 추천',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/red-ginseng.jpg',
  priceText: '49,400원 (58% 할인 · 별점 4.85, 리뷰 14,156)',
  discountBadge: '58%',
};

const RETRO_CALCULATOR: SharedOffer = {
  title: '뉴 레트로 데스크테리어 기계식 빅사이즈 계산기 (요와)',
  description: '책상 위에 두기 좋은 레트로 디자인의 기계식 빅사이즈 계산기',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/IGs8kYer',
  badge: '책상 데스크테리어',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/retro-calc.jpg',
  priceText: '16,900원 (15% 할인 · 별점 4.9, 리뷰 447)',
  discountBadge: '15%',
};

const MINI_CALENDAR: SharedOffer = {
  title: '리훈 2027년 언더모니터 미니달력',
  description: '모니터 아래나 책상 한쪽에 두기 좋은 2027년 미니 탁상 달력',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/IgM7FnbB',
  badge: '2027 달력',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/mini-calendar.jpg',
  priceText: '4,270원 (5% 할인 · 별점 4.9, 리뷰 915)',
  discountBadge: '5%',
};

const DESK_CALENDAR: SharedOffer = {
  title: '스티커에오 2027 캐릭터 탁상 달력 A5',
  description: '캐릭터 일러스트로 꾸민 2027년 A5 탁상 달력 스케줄러',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/G8fAruRd',
  badge: '2027 달력',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/desk-calendar.jpg',
  priceText: '8,500원 (19% 할인 · 별점 4.85, 리뷰 62)',
  discountBadge: '19%',
};

const HOUSEHOLD_LEDGER: SharedOffer = {
  title: '리훈 오늘쓰임 가계부 1년 (잉크파인)',
  description: '한 해 동안 매일 쓰는 1년용 가계부, 수입·지출을 한눈에 정리',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/FTdQaDbK',
  badge: '가계부 추천',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/household-ledger.jpg',
  priceText: '13,770원 (5% 할인 · 별점 4.79, 리뷰 7,514)',
  discountBadge: '5%',
};

const WORKPAPER_LEDGER: SharedOffer = {
  title: '워크페이퍼 1년용 매출 장부 (사업자용)',
  description: '매출·매입을 한 장에 정리하는 사업자용 1년 장부',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/GhwGkgmo',
  badge: '사업자 장부 추천',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/ledger.jpg',
  priceText: '24,000원 (별점 4.92, 리뷰 213)',
};

const AIRPODS_PRO_3: SharedOffer = {
  title: '애플 에어팟 프로 3 무선 이어폰 (MFHP4KH/A)',
  description: '애플 공식 브랜드스토어에서 판매하는 에어팟 프로 3 무선 이어폰',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/x52Ebr8N',
  badge: '애플 공식 스토어',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/airpods3.jpg',
  priceText: '330,250원 (10% 할인 · 별점 4.92, 리뷰 17,830)',
  discountBadge: '10%',
};

const DESKER_DESK: SharedOffer = {
  title: '데스커 컴퓨터 책상 2.0 (1400×700mm, 화이트)',
  description: '재택근무·공부방에 두기 좋은 데스커 컴퓨터 책상',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/F3E4k8df',
  badge: '홈오피스 가구',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/desk.jpg',
  priceText: '164,000원 (20% 할인 · 별점 4.87, 리뷰 8,448)',
  discountBadge: '20%',
};

const DESKER_CHAIR: SharedOffer = {
  title: '데스커 올라운드 체어',
  description: '오래 앉아 일하는 자리를 받쳐 주는 데스커 사무용 의자',
  ctaLabel: DEFAULT_CTA,
  url: 'https://naver.me/x3cMd7T6',
  badge: '홈오피스 가구',
  disclosureText: AFFILIATE_DISCLOSURE,
  imageUrl: '/images/affiliate/chair.jpg',
  priceText: '209,000원 (17% 할인 · 별점 4.87, 리뷰 5,507)',
  discountBadge: '17%',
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
    priceText: '74,900원 (별점 4.91, 리뷰 101,988)',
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
    priceText: '74,900원 (별점 4.91, 리뷰 101,988)',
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

  '/daily/airfryer': {
    pageRoute: '/daily/airfryer',
    title: '이놀 무표백 에어프라이어 종이호일 150매',
    description: '바스켓에 깔아 기름때와 세척 부담을 줄이는 무표백 종이호일, 150매 넉넉한 구성',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/5NeEm9eS',
    badge: '주방 살림 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/airfryer-foil.jpg',
    priceText: '7,900원 (별점 4.8, 리뷰 1,364)',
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

  /* ── 4차 (2026-12-21): 신규 상품 10종 / 신규 40개 페이지 ─────────────── */
  /* 연봉·월급·저축·대출 — 리훈 가계부 (월급·목돈 관리) */
  '/salary': { pageRoute: '/salary', ...HOUSEHOLD_LEDGER },
  '/salary/table': { pageRoute: '/salary/table', ...HOUSEHOLD_LEDGER },
  '/salary/minimum': { pageRoute: '/salary/minimum', ...HOUSEHOLD_LEDGER },
  '/salary/holiday-pay': { pageRoute: '/salary/holiday-pay', ...HOUSEHOLD_LEDGER },
  '/salary/reverse': { pageRoute: '/salary/reverse', ...HOUSEHOLD_LEDGER },
  '/salary/severance': { pageRoute: '/salary/severance', ...HOUSEHOLD_LEDGER },
  '/savings/doyak': { pageRoute: '/savings/doyak', ...HOUSEHOLD_LEDGER },
  '/savings/mirae': { pageRoute: '/savings/mirae', ...HOUSEHOLD_LEDGER },
  '/savings/interest': { pageRoute: '/savings/interest', ...HOUSEHOLD_LEDGER },
  '/daily/compound': { pageRoute: '/daily/compound', ...HOUSEHOLD_LEDGER },
  '/loan': { pageRoute: '/loan', ...HOUSEHOLD_LEDGER },
  '/loan/dsr': { pageRoute: '/loan/dsr', ...HOUSEHOLD_LEDGER },
  '/loan/reverse': { pageRoute: '/loan/reverse', ...HOUSEHOLD_LEDGER },
  '/tax/eitc': { pageRoute: '/tax/eitc', ...HOUSEHOLD_LEDGER },

  /* 달력·계산기·사무 — 2027 달력과 레트로 계산기 */
  '/salary/calendar': { pageRoute: '/salary/calendar', ...MINI_CALENDAR },
  '/daily/dday': { pageRoute: '/daily/dday', ...MINI_CALENDAR },
  '/daily/time': { pageRoute: '/daily/time', ...DESK_CALENDAR },
  '/daily/military': { pageRoute: '/daily/military', ...DESK_CALENDAR },
  '/calc': { pageRoute: '/calc', ...RETRO_CALCULATOR },
  '/daily/percent': { pageRoute: '/daily/percent', ...RETRO_CALCULATOR },
  '/daily/unit': { pageRoute: '/daily/unit', ...RETRO_CALCULATOR },

  /* 사업자·부업 — 워크페이퍼 매출 장부 */
  '/tax/income': { pageRoute: '/tax/income', ...WORKPAPER_LEDGER },
  '/tax/vat': { pageRoute: '/tax/vat', ...WORKPAPER_LEDGER },
  '/daily/coupang': { pageRoute: '/daily/coupang', ...WORKPAPER_LEDGER },

  /* 자동차 — 불스원샷 1+1 */
  '/loan/car': { pageRoute: '/loan/car', ...BULLSONE_SHOT },
  '/daily/cartax': { pageRoute: '/daily/cartax', ...BULLSONE_SHOT },
  '/daily/speed': { pageRoute: '/daily/speed', ...BULLSONE_SHOT },
  '/daily/discount': { pageRoute: '/daily/discount', ...BULLSONE_SHOT },

  /* 건강·노후 — 홍삼정 에브리데이 365 */
  '/pension/nps': { pageRoute: '/pension/nps', ...RED_GINSENG },
  '/pension/nps/reverse': { pageRoute: '/pension/nps/reverse', ...RED_GINSENG },
  '/salary/lifetime': { pageRoute: '/salary/lifetime', ...RED_GINSENG },
  '/salary/insurance': { pageRoute: '/salary/insurance', ...RED_GINSENG },
  '/daily/fire': { pageRoute: '/daily/fire', ...RED_GINSENG },

  /* 환산 — 에어팟 프로 3 */
  '/salary/convert': { pageRoute: '/salary/convert', ...AIRPODS_PRO_3 },

  /* 공부·집·인테리어 — 데스커 책상·의자 */
  '/daily/gpa': { pageRoute: '/daily/gpa', ...DESKER_DESK },
  '/realestate/subscription': { pageRoute: '/realestate/subscription', ...DESKER_DESK },
  '/daily/paint': { pageRoute: '/daily/paint', ...DESKER_DESK },
  '/daily/stock': { pageRoute: '/daily/stock', ...DESKER_CHAIR },
  '/daily/crypto': { pageRoute: '/daily/crypto', ...DESKER_CHAIR },

  /* 기존 상품 재배치 — 이사·입주 청소기, 노트북 거치대, 금테크 */
  '/realestate/move-out': {
    pageRoute: '/realestate/move-out',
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
  '/realestate/acqtax': {
    pageRoute: '/realestate/acqtax',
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
  '/realestate/acqtax/reverse': {
    pageRoute: '/realestate/acqtax/reverse',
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
  '/pension/jobless': { pageRoute: '/pension/jobless', ...CREATELAPTOP_STAND },
  '/tax/gift': {
    pageRoute: '/tax/gift',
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

  /* ── 5차 (2026-12-25): 남은 고의도 4곳 — 봉투·공기압 주입기·써큘레이터·이사 청소기 ── */
  '/daily/gift-money': {
    pageRoute: '/daily/gift-money',
    title: '50p 돈 용돈 봉투 축의금·청첩장 봉투 세트 (예지가)',
    description: '축의금·용돈·상품권을 넣기 좋은 50매 돈봉투 세트, 여러 색상 구성',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/GuCqWQgm',
    badge: '경조사 준비 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/gift-money-envelope.jpg',
    priceText: '5,000원 (9% 할인 · 별점 4.87, 리뷰 213)',
    discountBadge: '9%',
  },
  '/daily/ev': {
    pageRoute: '/daily/ev',
    title: '벤딕트 타이어 공기압 주입기 (차량용 휴대용)',
    description: '차량 타이어 공기압을 셀프로 채우는 휴대용 공기주입기, 벤딕트 공식몰',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/FmGuZKaH',
    badge: '차량 관리 추천',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/tire-inflator.jpg',
    priceText: '64,000원 (35% 할인 · 별점 4.86, 리뷰 15,190)',
    discountBadge: '35%',
  },
  '/daily/aircon': {
    pageRoute: '/daily/aircon',
    title: '듀플렉스 써큘레이터 스탠드 DPK-55CF',
    description: '에어컨 바람을 방 안 곳곳에 순환시켜 주는 스탠드형 에어서큘레이터',
    ctaLabel: DEFAULT_CTA,
    url: 'https://naver.me/x7eNGTXa',
    badge: '냉난방 공기순환',
    disclosureText: AFFILIATE_DISCLOSURE,
    imageUrl: '/images/affiliate/circulator.jpg',
    priceText: '35,800원 (54% 할인 · 별점 4.72, 리뷰 21,031)',
    discountBadge: '54%',
  },
  '/realestate/rental': {
    pageRoute: '/realestate/rental',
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
 * 페이지별 맥락형 브릿지 문구(카드 맨 위 한 줄).
 * 계산 결과를 본 직후 "왜 이 상품인지"를 한 줄로 이어 준다.
 * 단정·과장 표현 없이 계산 맥락과 상품을 자연스럽게 연결하는 말만 쓴다.
 */
export const AFFILIATE_HOOKS: Record<string, string> = {
  '/daily/alcohol': '다음 날 아침을 위해 미리 챙겨두는',
  '/daily/baby100': '백일상 준비와 함께 챙기는',
  '/daily/pyeong': '이사·인테리어 전에 같이 보는',
  '/daily/lunar': '명절·부모님 선물로 이어지는',
  '/daily/fuel': '운전할 때 함께 쓰는',
  '/daily/water': '물 아끼는 살림과 이어지는',
  '/health/water': '물 챙겨 마시는 습관과 함께',
  '/daily/anniversary': '기념일 선물로 이어지는',
  '/daily/gold': '금 시세 보고 이어서 보는',
  '/daily/youtube': '영상 촬영 시작할 때 함께',
  '/health/sleep': '수면 시간 확인하고 이어서 보는',
  '/daily/bmi-child': '아이 건강 챙길 때 함께',
  '/salary/live': '직장인 컨디션 관리로 이어지는',
  '/salary/annual': '직장인 컨디션 관리로 이어지는',
  '/realestate/convert': '이사·입주 준비와 함께',
  '/realestate/commission': '이사·입주 준비와 함께',
  '/realestate/registration': '이사·입주 준비와 함께',
  '/realestate/acqtax': '집 마련 후 입주 준비와 함께',
  '/realestate/acqtax/reverse': '집 마련 후 입주 준비와 함께',
  '/realestate/move-out': '퇴실 청소·이사 마무리와 함께',
  '/realestate/subscription': '내 집 마련 준비와 함께',
  '/daily/charcount': '글 쓰는 책상에 함께 두면 좋은',
  '/calc': '계산기 좋아하면 눈길 가는',
  '/salary/severance': '퇴직금 받고 목돈 관리로 이어지는',
  '/tax/income': '사업자 장부 정리와 함께',
  '/tax/vat': '부가세 신고 준비와 함께',
  '/loan': '대출 상환 계획 세우며 함께',
  '/loan/dsr': '대출 한도 확인 후 함께',
  '/loan/reverse': '대출 계획 세울 때 함께',
  '/loan/car': '차량 관리할 때 함께',
  '/daily/cartax': '차량 관리할 때 함께',
  '/daily/speed': '운전할 때 함께',
  '/daily/discount': '1+1 단가 따질 때 함께',
  '/daily/airfryer': '에어프라이어 쓸 때 함께',
  '/daily/travel': '여행 짐 싸며 함께',
  '/daily/due-date': '출산 준비와 함께',
  '/salary/parental': '육아휴직 준비와 함께',
  '/health/bmi': '체성분 관리와 함께',
  '/health/bmr': '체성분 관리와 함께',
  '/health/bodyfat': '체성분 관리와 함께',
  '/daily/calorie': '체성분 관리와 함께',
  '/health/bmi/reverse': '체성분 관리와 함께',
  '/daily/electric': '겨울 난방비 아끼기와 함께',
  '/daily/gas': '겨울 난방비 아끼기와 함께',
  '/salary': '월급 관리, 이어서 보는',
  '/salary/table': '월급 관리, 이어서 보는',
  '/salary/minimum': '알바 월급 관리와 함께',
  '/salary/holiday-pay': '알바 월급 관리와 함께',
  '/salary/reverse': '월급 관리, 이어서 보는',
  '/salary/calendar': '월급날 기다리며 책상에 두는',
  '/salary/convert': '갖고 싶은 것 환산하고 이어서',
  '/salary/lifetime': '노후 건강 챙기기와 함께',
  '/salary/insurance': '노후 건강 챙기기와 함께',
  '/savings/doyak': '목돈 관리, 이어서 보는',
  '/savings/mirae': '목돈 관리, 이어서 보는',
  '/savings/interest': '목돈 관리, 이어서 보는',
  '/daily/compound': '목돈 관리, 이어서 보는',
  '/tax/gift': '증여·절세 준비와 함께',
  '/tax/eitc': '생활비 관리와 함께',
  '/daily/coupang': '부업 장부 정리와 함께',
  '/daily/percent': '책상에서 계산할 때 함께',
  '/daily/unit': '책상에서 계산할 때 함께',
  '/daily/dday': '날짜 세다 책상에 두는',
  '/daily/time': '책상 위에 두기 좋은',
  '/daily/military': '전역일 세며 함께',
  '/daily/gpa': '공부방 꾸미기와 함께',
  '/daily/paint': '셀프 인테리어와 함께',
  '/daily/stock': '홈트레이딩 자리와 함께',
  '/daily/crypto': '홈트레이딩 자리와 함께',
  '/pension/nps': '노후 건강 챙기기와 함께',
  '/pension/nps/reverse': '노후 건강 챙기기와 함께',
  '/pension/jobless': '이력서·자소서 쓰는 자리와 함께',
  '/daily/fire': '노후 건강 챙기기와 함께',
  '/daily/gift-money': '축의금 봉투 준비하며 함께 챙기는',
  '/daily/ev': '전기차·차량 관리와 함께',
  '/daily/aircon': '에어컨 전기요금 아끼기와 함께',
  '/realestate/rental': '임대·입주 준비와 함께',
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
  // 페이지별 브릿지 문구는 offer 에 직접 있으면 그걸 쓰고, 없으면 AFFILIATE_HOOKS 에서 찾는다.
  const hook = offer.hook ?? AFFILIATE_HOOKS[route];
  return hook ? { ...offer, hook } : offer;
}

/**
 * 페이지별 제휴(어필리에이트) 카드 데이터 — 뼈대.
 *
 * 2026-12-12 현재 상태:
 *  - /daily/alcohol, /daily/baby100 : 네이버 쇼핑 커넥트 링크 발급 완료 → 카드 노출
 *  - /salary/severance, /daily/pyeong : 아직 링크 없음 → url 이 "" 이고 카드 비노출
 * AffiliateCard 는 url 이 비어 있으면 아무것도 그리지 않으므로, 링크가 없는 페이지에는
 * 빈 박스도, 가짜 링크도, 눌러도 갈 곳 없는 버튼도 나오지 않습니다.
 *
 * 문구는 발급받은 링크가 실제로 여는 상품 페이지(2026-12-12 확인)의 값만 적는다.
 * 별점·리뷰 수·가격은 바뀌므로 기준일을 함께 적고, 프로모션이 끝나면 갱신한다.
 *
 * 나머지 두 페이지를 켜는 법 — 채널에서 링크를 받은 뒤 url 한 줄만 채우고 커밋하면 된다.
 * 그때 함께 할 일: /privacy 에 "제휴 링크를 통한 구매·가입에 수수료를 받을 수 있음" 한 줄 추가
 * (쇼핑 커넥트 카드를 먼저 올리는 이번 커밋에서 함께 넣었다).
 * UTM 을 붙일지는 채널마다 다르다 — 쇼핑 커넥트의 naver.me 링크는 자체 추적값(NaPm)이
 * 붙어 나오므로 임의로 파라미터를 더하지 않는다.
 *
 * 문구 원칙(표시광고법·공정위 추천보증 심사지침):
 *   - "무조건", "보장", "최대" 같은 단정·과장 표현 금지, 조건과 기준일을 함께 적기
 *   - 금융 상품은 "계좌 개설 안내"까지만 (투자 권유·보험 비교·중개로 읽히면 안 됨)
 *   - 대가성 표시(disclosureText)는 카드마다 항상 노출
 *
 * 근거: work/monetization-plan-2026-12-12.md 3장(페이지별 매칭표)·5장(구현 메모).
 */

import { isAdFree } from '@/utils/ads';

export type AffiliateOffer = {
  /** 카드가 붙는 페이지 경로. 라우트와 같은 문자열이어야 한다. */
  pageRoute: string;
  /** 카드 제목 — 페이지마다 고정 문구. 사실만, 조건은 description 에. */
  title: string;
  /** 한 줄 설명 — 조건·한도·기준일을 여기에 적는다. */
  description: string;
  /** 링크 버튼 문구. */
  ctaLabel: string;
  /** 제휴 링크. 빈 문자열이면 카드를 렌더하지 않는다(현재 상태). */
  url: string;
  /** 카드 상단 라벨. 광고·본문과 구분되게 "제휴"로 고정. */
  badge: string;
  /** 공정위 규정에 맞는 경제적 이해관계 고지. */
  disclosureText: string;
};

/**
 * 공정위 추천·보증 심사지침에 맞춘 기본 고지 문구.
 * 채널이 지정 문구를 따로 주면(예: 쇼핑커넥트) 그 문구를 그대로 쓴다.
 */
export const AFFILIATE_DISCLOSURE =
  '이 링크는 제휴 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받을 수 있습니다.';

const badge = '제휴';

/**
 * 1순위 대상 4개 페이지의 오퍼 템플릿.
 * url 은 전부 "" — 실제 링크가 없으므로 라이브에는 카드가 뜨지 않는다.
 */
export const AFFILIATE_OFFERS: Record<string, AffiliateOffer> = {
  '/salary/severance': {
    pageRoute: '/salary/severance',
    title: '퇴직금, IRP로 옮기면 세액공제 900만 원',
    description:
      'IRP 계좌로 받으면 수령할 때까지 과세가 미뤄집니다. 세액공제 한도는 연금저축 600만 원과 IRP를 합쳐 900만 원이고, 공제율은 소득에 따라 다릅니다(2026년 12월 기준).',
    ctaLabel: 'IRP 계좌 개설 조건 보기',
    url: '',
    badge,
    disclosureText: AFFILIATE_DISCLOSURE,
  },

  '/daily/pyeong': {
    pageRoute: '/daily/pyeong',
    title: '이사 간다면 인터넷 설치비부터 확인',
    description:
      '새 집에서 쓰던 인터넷을 옮기거나 새로 가입할 때 나가는 설치비·요금은 통신사와 지역, 약정에 따라 다릅니다. 상담으로 조건을 확인할 수 있습니다.',
    ctaLabel: '인터넷 요금 상담 받기',
    url: '',
    badge,
    disclosureText: AFFILIATE_DISCLOSURE,
  },

  '/daily/alcohol': {
    pageRoute: '/daily/alcohol',
    title: '랩온랩 히말라야 모닝해소제 30정',
    description:
      '술자리 전후로 챙겨 먹는 숙취해소제(일반식품) · 30정 21,000원 · 네이버 별점 4.87, 리뷰 6,280건(2026-12-12 기준)',
    ctaLabel: '네이버에서 가격 보기',
    url: 'https://naver.me/5xgBHlvr',
    badge: '네이버 쇼핑 커넥트',
    disclosureText: AFFILIATE_DISCLOSURE,
  },

  '/daily/baby100': {
    pageRoute: '/daily/baby100',
    title: '개나리테이블 셀프 백일상 대여',
    description:
      '집에서 차리는 소규모 전통·북유러 백일상 대여 · 39,900원(배송비 18,000원 별도) · 네이버 별점 4.92, 리뷰 2,389건(2026-12-12 기준)',
    ctaLabel: '네이버에서 대여 상품 보기',
    url: 'https://naver.me/xVRNflSv',
    badge: '네이버 쇼핑 커넥트',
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

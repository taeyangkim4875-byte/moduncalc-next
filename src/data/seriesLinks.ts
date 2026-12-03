/**
 * 자매 사이트(모든 체크 · 모든 지원금)로 이어지는 문맥 링크.
 *
 * 계산기에서 숫자를 확인한 다음에 실제로 해야 할 일(서류 점검, 신청 자격)이
 * 남아 있는 페이지에만 붙입니다. 링크는 모두 라이브에서 200 을 확인한 주소만
 * 넣었습니다. 새 링크를 추가할 때도 먼저 응답을 확인하세요.
 */

export type SeriesLink = {
  /** 어느 사이트인지 — 카드에 표시 */
  site: '모든 체크' | '모든 지원금';
  href: string;
  /** 도착 페이지의 실제 제목 */
  title: string;
  /** 이 계산기와 어떻게 이어지는지 한 줄 */
  desc: string;
};

const CHECK_URL = 'https://check.moduncalc.com';
const YOUTH_URL = 'https://youth.moduncalc.com';

export const SERIES_LINKS: Record<string, SeriesLink[]> = {
  '/salary': [
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/first-job`,
      title: '사회초년생 정책 체크리스트',
      desc: '첫 월급을 받기 시작했다면 챙겨야 할 청년 지원금과 세금 항목',
    },
  ],
  '/salary/severance': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/leaving-job`,
      title: '퇴직 전후 필수 체크리스트',
      desc: '퇴직금·연차수당·4대보험 정산에서 빠뜨리기 쉬운 항목 점검',
    },
  ],
  '/salary/holiday-pay': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/part-time-rights`,
      title: '알바·단기 근로자 근로 권리 체크리스트',
      desc: '근로계약서·최저임금·주휴수당을 실제로 받고 있는지 확인',
    },
  ],
  '/salary/minimum': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/part-time-rights`,
      title: '알바·단기 근로자 근로 권리 체크리스트',
      desc: '최저임금보다 적게 받고 있지는 않은지 항목별로 점검',
    },
  ],
  '/salary/insurance': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/paystub-insurance`,
      title: '직장인 4대보험·급여명세서 점검 체크리스트',
      desc: '급여명세서의 공제 항목이 요율에 맞는지 한 번에 확인',
    },
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/first-job`,
      title: '사회초년생 정책 체크리스트',
      desc: '4대보험 가입자가 놓치기 쉬운 청년 지원 정책',
    },
  ],
  '/salary/annual': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/leaving-job`,
      title: '퇴직 전후 필수 체크리스트',
      desc: '남은 연차수당과 퇴직 정산을 함께 챙기는 순서',
    },
  ],
  '/pension/jobless': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/jobless-benefit`,
      title: '실업급여(구직급여) 수급 자격·신청 체크리스트',
      desc: '피보험단위기간·이직 사유·신청 기한을 항목별로 점검',
    },
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/job-seeker`,
      title: '취준생이 꼭 챙겨야 할 정책',
      desc: '구직활동 중 받을 수 있는 수당·훈련·주거 지원 정리',
    },
  ],
  '/tax/income': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/freelancer-tax`,
      title: '프리랜서·1인 사업자 세금 신고 체크리스트',
      desc: '사업자등록·경비 증빙·신고 기한을 순서대로 점검',
    },
  ],
  '/tax/eitc': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/year-end-tax`,
      title: '연말정산 환급·공제 누락 체크리스트',
      desc: '근로장려금과 겹쳐서 챙길 수 있는 공제 항목 확인',
    },
  ],
  '/tax/vat': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/freelancer-tax`,
      title: '프리랜서·1인 사업자 세금 신고 체크리스트',
      desc: '부가세 신고 뒤에 이어지는 종합소득세 준비 점검',
    },
  ],
  '/realestate/convert': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/jeonse-safety`,
      title: '전세 계약 안전 체크리스트',
      desc: '전월세 전환 전에 등기부등본·보증보험·특약을 확인',
    },
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/housing`,
      title: '청년 주거정책 신청 가이드',
      desc: '월세 지원·전세임대 자격과 신청 방법 정리',
    },
  ],
  '/realestate/acqtax': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/home-purchase`,
      title: '주택 매수·취득세·대출 전 필수 체크리스트',
      desc: '취득세 외에 함께 드는 비용과 대출 조건 점검',
    },
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/housing-loan`,
      title: '청년 전세·주거 대출 비교',
      desc: '버팀목·전세대출 금리와 조건 비교',
    },
  ],
  '/realestate/commission': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/jeonse-safety`,
      title: '전세 계약 안전 체크리스트',
      desc: '계약금을 보내기 전에 확인해야 할 항목 정리',
    },
  ],
  '/loan': [
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/housing-loan`,
      title: '청년 전세·주거 대출 비교',
      desc: '버팀목·중소기업 전세대출 등 청년 대출 상품 비교',
    },
  ],
  '/loan/dsr': [
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/housing-loan`,
      title: '청년 전세·주거 대출 비교',
      desc: 'DSR 한도 안에서 이용할 수 있는 청년 대출 상품',
    },
  ],
  '/savings/doyak': [
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/finance`,
      title: '청년도약계좌 vs 청년미래적금',
      desc: '정부기여금·수익률·만기금액 비교로 유리한 쪽 고르기',
    },
  ],
  '/savings/mirae': [
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/finance`,
      title: '청년도약계좌 vs 청년미래적금',
      desc: '두 상품의 기여금과 만기 수령액을 나란히 비교',
    },
  ],
  '/daily/cartax': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/car-cost`,
      title: '자동차 구매·보유 비용 체크리스트',
      desc: '취득세·보험·유지비까지 1년 총비용 점검',
    },
  ],
  '/realestate/rental': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/single-household`,
      title: '1인 가구 월세·관리비·공과금 절약 체크리스트',
      desc: '임대인이 아닌 세입자라면 매달 새는 고정지출 점검',
    },
  ],
};

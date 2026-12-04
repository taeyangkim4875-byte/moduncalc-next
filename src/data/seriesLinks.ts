/**
 * 자매 사이트(모든 체크 · 모든 지원금 · 모든 서식)로 이어지는 문맥 링크.
 *
 * 계산기에서 숫자를 확인한 다음에 실제로 해야 할 일(서류 점검, 신청 자격,
 * 계약서·통지서 작성)이 남아 있는 페이지에만 붙입니다. 링크는 모두 라이브에서
 * 200 을 확인한 주소만 넣었습니다. 새 링크를 추가할 때도 먼저 응답을 확인하세요.
 */

export type SeriesLink = {
  /** 어느 사이트인지 — 카드에 표시 */
  site: '모든 체크' | '모든 지원금' | '모든 서식';
  href: string;
  /** 도착 페이지의 실제 제목 */
  title: string;
  /** 이 계산기와 어떻게 이어지는지 한 줄 */
  desc: string;
};

const CHECK_URL = 'https://check.moduncalc.com';
const YOUTH_URL = 'https://youth.moduncalc.com';
const FORM_URL = 'https://form.moduncalc.com';

export const SERIES_LINKS: Record<string, SeriesLink[]> = {
  '/salary': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/paystub-insurance`,
      title: '급여명세서·4대보험 점검 체크리스트',
      desc: '이 연봉이면 공제가 얼마여야 하는지 항목별로 대조 — 연봉이 함께 넘어갑니다',
    },
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/first-job`,
      title: '사회초년생 정책 체크리스트',
      desc: '첫 월급을 받기 시작했다면 챙겨야 할 청년 지원금과 세금 항목',
    },
    {
      site: '모든 서식',
      href: `${FORM_URL}/geunro-gyeyakseo`,
      title: '표준 근로계약서 무료 작성',
      desc: '연봉·임금 지급일·근로시간이 계약서에 적혀 있는지 확인하며 작성',
    },
  ],
  '/salary/table': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/paystub-insurance`,
      title: '급여명세서·4대보험 점검 체크리스트',
      desc: '표에서 내 연봉 구간의 공제액을 봤다면, 실제 급여명세서와 항목별로 대조 — 연봉이 함께 넘어갑니다',
    },
    {
      site: '모든 서식',
      href: `${FORM_URL}/geunro-gyeyakseo`,
      title: '표준 근로계약서 무료 작성',
      desc: '연봉·임금 지급일·근로시간이 계약서에 적혀 있는지 확인하며 작성',
    },
  ],
  '/salary/severance': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/jobless-benefit`,
      title: '실업급여 수급 자격·신청 체크리스트',
      desc: '월급과 근속 개월이 함께 넘어가 수급 요건을 바로 점검할 수 있어요',
    },
    {
      site: '모든 체크',
      href: `${CHECK_URL}/leaving-job`,
      title: '퇴직 전후 필수 체크리스트',
      desc: '퇴직금·연차수당·4대보험 정산에서 빠뜨리기 쉬운 항목 점검',
    },
    {
      site: '모든 서식',
      href: `${FORM_URL}/sajikseo`,
      title: '사직서 무료 작성',
      desc: '퇴직일과 사직 사유를 남겨 퇴직금 정산 기준일을 분명히 하기',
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
    {
      site: '모든 서식',
      href: `${FORM_URL}/geunro-gyeyakseo`,
      title: '표준 근로계약서 무료 작성',
      desc: '시급과 근로시간을 계약서에 명시해 최저임금 위반을 예방',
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
    {
      site: '모든 서식',
      href: `${FORM_URL}/yeoncha-sincheongseo`,
      title: '연차휴가 신청서 무료 작성',
      desc: '사용할 날짜를 미리 신청해 연차 사용 기록을 남기기',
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
    {
      site: '모든 서식',
      href: `${FORM_URL}/yeongsujeung`,
      title: '영수증·거래사실확인서 무료 작성',
      desc: '거래 일시·금액·부가세를 남겨 신고 증빙으로 쓰기',
    },
  ],
  '/realestate/convert': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/jeonse-safety`,
      title: '전세 계약 안전 체크리스트',
      desc: '전월세 전환 전에 등기부등본·보증보험·특약을 확인 — 보증금이 함께 넘어갑니다',
    },
    {
      site: '모든 서식',
      href: `${FORM_URL}/imdaecha-haeji-tongji`,
      title: '임대차 계약 해지 통지서 무료 작성',
      desc: '전환이 아니라 퇴거를 고민 중이라면 보증금을 넣어 통지서를 바로 작성',
    },
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/housing`,
      title: '청년 주거정책 신청 가이드',
      desc: '월세 지원·전세임대 자격과 신청 방법 정리',
    },
    {
      site: '모든 서식',
      href: `${FORM_URL}/hapwiseo`,
      title: '합의서 무료 작성',
      desc: '전환율과 보증금·월세 변경 내용을 서면으로 남기기',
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
  '/realestate/registration': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/home-purchase`,
      title: '주택 매수·취득세 체크리스트',
      desc: '등기 전에 취득세·대출·보증금까지 한 번에 점검 — 매매가가 함께 넘어갑니다',
    },
    {
      site: '모든 서식',
      href: `${FORM_URL}/wiimjang`,
      title: '위임장 무료 작성',
      desc: '잔금·등기를 대리로 진행할 때 필요한 위임장을 바로 작성',
    },
  ],
  '/realestate/commission': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/jeonse-safety`,
      title: '전세 계약 안전 체크리스트',
      desc: '계약금을 보내기 전에 확인해야 할 항목 정리',
    },
    {
      site: '모든 서식',
      href: `${FORM_URL}/naeyongjeungmyeong`,
      title: '내용증명 무료 작성',
      desc: '상한요율을 넘는 중개보수를 돌려받을 때 보낼 문서',
    },
  ],
  '/realestate/move-out': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/jeonse-safety`,
      title: '전세 계약 안전 체크리스트',
      desc: '보증금을 돌려받기 전에 확인할 등기·보증보험 항목 — 보증금이 함께 넘어갑니다',
    },
    {
      site: '모든 서식',
      href: `${FORM_URL}/imdaecha-haeji-tongji`,
      title: '임대차 계약 해지 통지서 무료 작성',
      desc: '이사·퇴거 일정을 서면으로 통지하고 보증금 반환을 요구',
    },
  ],
  '/loan': [
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/housing-loan`,
      title: '청년 전세·주거 대출 비교',
      desc: '버팀목·중소기업 전세대출 등 청년 대출 상품 비교',
    },
    {
      site: '모든 서식',
      href: `${FORM_URL}/chaeyongjeung`,
      title: '차용증(금전소비대차계약서) 무료 작성',
      desc: '지인 간 금전 거래라면 이자와 변제기한을 문서로 남기기',
    },
  ],
  '/loan/car': [
    {
      site: '모든 체크',
      href: `${CHECK_URL}/car-cost`,
      title: '자동차 구매·유지비 체크리스트',
      desc: '할부 월 납입액 말고도 보험·자동차세·유지비까지 1년 총비용 점검',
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
  '/savings/interest': [
    {
      site: '모든 지원금',
      href: `${YOUTH_URL}/guide/finance`,
      title: '청년도약계좌 vs 청년미래적금',
      desc: '같은 돈을 넣어도 정부기여금과 우대금리에 따라 만기 수령액이 달라집니다',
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

/**
 * 계산 근거와 소관 기관.
 *
 * 세율·요율이 법령으로 정해지는 계산기에만 붙입니다. 시장 평균값이나
 * 설문 분포처럼 출처를 특정할 수 없는 숫자를 쓰는 페이지에는 달지 않습니다.
 * 없는 출처를 적는 것이 출처를 안 적는 것보다 나쁘기 때문입니다.
 *
 * 조문 번호는 개정이 잦아 일부러 적지 않고 법령명까지만 남깁니다.
 * 요율이 바뀌면 basis 를 함께 고칠 것.
 */

export type Authority = {
  name: string;
  url: string;
};

export type SourceEntry = {
  /** 근거 법령 (법령명까지만) */
  laws: string[];
  /** 소관 기관 */
  authorities: Authority[];
  /** 세율·요율의 기준 시점 */
  basis: string;
};

const NTS: Authority = { name: '국세청', url: 'https://www.nts.go.kr' };
const MOIS: Authority = { name: '행정안전부', url: 'https://www.mois.go.kr' };
const MOEL: Authority = { name: '고용노동부', url: 'https://www.moel.go.kr' };
const MOLIT: Authority = { name: '국토교통부', url: 'https://www.molit.go.kr' };
const MOJ: Authority = { name: '법무부', url: 'https://www.moj.go.kr' };
const NPS: Authority = { name: '국민연금공단', url: 'https://www.nps.or.kr' };
const NHIS: Authority = { name: '국민건강보험공단', url: 'https://www.nhis.or.kr' };
const COMWEL: Authority = { name: '근로복지공단', url: 'https://www.comwel.or.kr' };
const FSC: Authority = { name: '금융위원회', url: 'https://www.fsc.go.kr' };
const FSS: Authority = { name: '금융감독원', url: 'https://www.fss.or.kr' };
const KINFA: Authority = { name: '서민금융진흥원', url: 'https://www.kinfa.or.kr' };
const MINWAGE: Authority = { name: '최저임금위원회', url: 'https://www.minimumwage.go.kr' };
const MOHW: Authority = { name: '보건복지부', url: 'https://www.mohw.go.kr' };
const KNS: Authority = { name: '한국영양학회', url: 'https://www.kns.or.kr' };
const SDWATER: Authority = { name: '서울특별시 상수도사업본부', url: 'https://arisu.seoul.go.kr' };
const POLICE: Authority = { name: '경찰청', url: 'https://www.police.go.kr' };
/** 전월세 전환율의 기준이 되는 기준금리 고시 주체 */
const BOK: Authority = { name: '한국은행', url: 'https://www.bok.or.kr' };
const KEPCO: Authority = { name: '한국전력공사', url: 'https://www.kepco.co.kr' };
const MOTIE: Authority = { name: '산업통상자원부', url: 'https://www.motie.go.kr' };
const ME: Authority = { name: '환경부', url: 'https://www.me.go.kr' };
const KDCA: Authority = { name: '질병관리청', url: 'https://www.kdca.go.kr' };
const HUG: Authority = { name: '주택도시보증공사', url: 'https://www.khug.or.kr' };
const HOMETAX: Authority = { name: '국세청 홈택스', url: 'https://www.hometax.go.kr' };
const WORK24: Authority = { name: '고용24', url: 'https://www.work24.go.kr' };

/** 법령 원문은 국가법령정보센터에서 확인할 수 있습니다. */
export const LAW_PORTAL = { name: '국가법령정보센터', url: 'https://www.law.go.kr' };

export const CALC_SOURCES: Record<string, SourceEntry> = {
  '/salary/annual': {
    laws: ['근로기준법'],
    authorities: [MOEL],
    basis: '2026년 기준',
  },
  '/salary/minimum': {
    laws: ['최저임금법', '근로기준법'],
    authorities: [MINWAGE, MOEL],
    basis: '2026년 시급 10,320원 · 2027년 시급 10,700원 (2026년 7월 14일 의결, 2027년 1월 1일 시행)',
  },
  '/salary': {
    laws: ['소득세법', '지방세법', '국민연금법', '국민건강보험법', '고용보험법'],
    authorities: [NTS, NPS, NHIS, MOEL],
    basis: '2026년 근로자 부담 4대보험 요율 · 소득세 누진세율 기준',
  },
  '/salary/severance': {
    laws: ['근로자퇴직급여 보장법', '근로기준법', '소득세법'],
    authorities: [MOEL, COMWEL, NTS],
    basis: '2026년 기준 (평균임금 산정 3개월·92일, 퇴직소득세 산식)',
  },
  '/salary/holiday-pay': {
    laws: ['근로기준법'],
    authorities: [MOEL],
    basis: '2026년 최저임금 시급 10,320원 기준',
  },
  '/salary/table': {
    laws: ['소득세법', '지방세법', '국민연금법', '국민건강보험법', '고용보험법'],
    authorities: [NTS, NPS, NHIS],
    basis: '2026년 요율·세율 기준',
  },
  '/salary/insurance': {
    laws: ['국민연금법', '국민건강보험법', '노인장기요양보험법', '고용보험법'],
    authorities: [NPS, NHIS, COMWEL],
    basis: '2026년 근로자 부담 요율 기준',
  },
  '/salary/parental': {
    laws: ['고용보험법', '남녀고용평등과 일·가정 양립 지원에 관한 법률'],
    authorities: [MOEL],
    basis: '2026년 기준',
  },
  '/salary/reverse': {
    laws: ['소득세법', '국민연금법', '국민건강보험법', '고용보험법'],
    authorities: [NTS, NPS, NHIS],
    basis: '2026년 요율 기준',
  },
  '/tax/income': {
    laws: ['소득세법', '지방세법'],
    authorities: [NTS],
    basis: '2026년 세율 기준',
  },
  '/tax/inherit': {
    laws: ['상속세 및 증여세법'],
    authorities: [NTS],
    basis: '2026년 세율·공제 기준',
  },
  '/tax/gift': {
    laws: ['상속세 및 증여세법'],
    authorities: [NTS],
    basis: '2026년 세율·증여재산공제 기준 (10년 합산, 신고세액공제 3%)',
  },
  '/tax/property': {
    laws: ['지방세법', '종합부동산세법'],
    authorities: [MOIS, NTS],
    basis: '2026년 세율·공정시장가액비율 기준',
  },
  '/tax/eitc': {
    laws: ['조세특례제한법'],
    authorities: [NTS],
    basis: '2026년 지급분 기준 (가구 유형별 소득 기준·최대 지급액)',
  },
  '/tax/vat': {
    laws: ['부가가치세법'],
    authorities: [NTS],
    basis: '2026년 기준 (일반과세 10%)',
  },
  '/realestate/acqtax': {
    laws: ['지방세법', '농어촌특별세법'],
    authorities: [MOIS],
    basis: '2026년 주택 취득세율 기준',
  },
  '/realestate/acqtax/reverse': {
    laws: ['지방세법', '농어촌특별세법'],
    authorities: [MOIS],
    basis: '2026년 주택 취득세율 기준',
  },
  '/realestate/commission': {
    laws: ['공인중개사법 시행규칙', '시·도 중개보수 조례'],
    authorities: [MOLIT],
    basis: '2026년 상한요율 기준',
  },
  '/realestate/convert': {
    laws: ['주택임대차보호법'],
    authorities: [MOJ, MOLIT, BOK],
    basis: '2026년 11월 기준금리 3.25% · 법정 전환율 상한 = 기준금리 + 2%p(연 10% 한도)',
  },
  '/realestate/move-out': {
    laws: ['공동주택관리법'],
    authorities: [MOLIT],
    basis: '2026년 기준',
  },
  '/realestate/registration': {
    laws: ['지방세법', '인지세법'],
    authorities: [MOIS, NTS],
    basis: '2026년 기준',
  },
  '/realestate/subscription': {
    laws: ['주택공급에 관한 규칙'],
    authorities: [MOLIT],
    basis: '2026년 청약 가점 기준',
  },
  '/realestate/transfer': {
    laws: ['소득세법'],
    authorities: [NTS],
    basis: '2026년 세율·공제 기준',
  },
  '/tax': {
    laws: ['소득세법', '부가가치세법', '상속세및증여세법', '지방세법'],
    authorities: [NTS, MOIS],
    basis: '2026년 기준',
  },
  '/realestate': {
    laws: ['지방세법', '소득세법', '주택임대차보호법'],
    authorities: [MOIS, NTS, MOLIT],
    basis: '2026년 기준',
  },
  '/pension/jobless': {
    laws: ['고용보험법'],
    authorities: [MOEL, COMWEL],
    basis: '2026년 구직급여 기준',
  },
  '/pension/nps': {
    laws: ['국민연금법'],
    authorities: [NPS],
    basis: '2026년 보험료율·기준소득월액 기준',
  },
  '/pension': {
    laws: ['국민연금법', '고용보험법'],
    authorities: [NPS, MOEL],
    basis: '2026년 기준',
  },
  '/loan/car': {
    laws: ['지방세법'],
    authorities: [MOIS],
    basis: '2026년 자동차 취득세 기준',
  },
  '/loan': {
    laws: [],
    authorities: [FSC, FSS],
    basis: '2026년 기준 (원리금균등·원금균등·만기일시 상환 산식)',
  },
  '/loan/dsr': {
    laws: ['은행업감독규정'],
    authorities: [FSC, FSS],
    basis: '2026년 DSR 규제 기준',
  },
  '/savings/doyak': {
    laws: ['조세특례제한법'],
    authorities: [KINFA, FSC],
    basis: '2026년 정부기여금·비과세 기준',
  },
  '/savings/mirae': {
    laws: [],
    authorities: [FSC, KINFA],
    basis: '2026년 상품 기준',
  },
  '/savings/interest': {
    laws: ['소득세법'],
    authorities: [NTS],
    basis: '2026년 이자소득세 15.4% 기준',
  },
  '/savings': {
    laws: ['조세특례제한법', '소득세법'],
    authorities: [FSC, NTS],
    basis: '2026년 기준',
  },
  /* ── 생활·건강 ─────────────────────────────────────── */
  /**
   * 수도요금은 국가 세율이 아니라 지방자치단체 조례로 정해지고,
   * 물이용부담금만 한강수계법에 근거합니다. 이 계산기는 서울 요금표를 씁니다.
   */
  '/daily/cartax': {
    laws: ['지방세법'],
    authorities: [MOIS],
    basis: '2026년 자동차세 세율·연식 경감 기준',
  },
  '/daily/water': {
    laws: ['서울특별시 수도 조례', '한강수계 상수원수질개선 및 주민지원 등에 관한 법률'],
    authorities: [SDWATER],
    basis: '2026년 서울시 가정용 상수도 요금표 기준',
  },
  /** 물 섭취량은 법령 요율이 아니라 보건복지부의 영양소 섭취기준이 근거입니다. */
  '/health/water': {
    laws: [],
    authorities: [MOHW, KNS],
    basis: '2025 한국인 영양소 섭취기준(성인 액체 1,000~1,200mL/일, 총수분 1,800~2,600mL/일) 및 체중 1kg당 30mL 실무 기준',
  },
  /**
   * 계산 자체는 단순 산술이라 법령과 무관하지만, 본문이 인용하는 고속도로·일반도로
   * 제한속도는 도로교통법 시행규칙이 정합니다. 그 부분만 근거를 밝힙니다.
   */
  '/daily/speed': {
    laws: ['도로교통법 시행규칙'],
    authorities: [POLICE],
    basis: '2026년 제한속도 기준 (고속도로 편도 2차로 100km/h, 3차로 이상 110km/h)',
  },
  '/daily/alcohol': {
    laws: ['도로교통법', '도로교통법 시행규칙'],
    authorities: [POLICE],
    basis: '2026년 음주운전 처벌 기준 (혈중알코올농도 0.03% 이상 면허 정지, 0.08% 이상 취소)',
  },
  '/daily/stock': {
    laws: ['증권거래세법', '소득세법'],
    authorities: [NTS, FSC],
    basis: '2026년 증권거래세율 기준 (코스피 0.20%, 코스닥 0.20%, 코넥스 0.10%)',
  },
  '/daily/crypto': {
    laws: ['소득세법'],
    authorities: [NTS, FSC],
    basis: '2027년 시행 예정인 가상자산 소득 과세 기준 (연 250만원 초과분 22%)',
  },
  '/daily/electric': {
    laws: ['전기사업법'],
    authorities: [KEPCO, MOTIE],
    basis: '2026년 주택용 전력(저압) 누진 요금표 기준',
  },
  '/daily/gas': {
    laws: ['도시가스사업법'],
    authorities: [MOTIE],
    basis: '2026년 서울 도시가스 가정용 요금 기준 (열량 단가 방식)',
  },
  '/health/bmi': {
    laws: [],
    authorities: [MOHW],
    basis: 'WHO 아시아태평양 BMI 기준 (정상 18.5~22.9, 과체중 23~24.9, 비만 25 이상)',
  },
  '/daily/bmi-child': {
    laws: [],
    authorities: [KDCA, MOHW],
    basis: '질병관리청 소아·청소년 성장도표(2023 개정) 기준',
  },
  '/salary/calendar': {
    laws: ['근로기준법'],
    authorities: [MOEL],
    basis: '2026년 근로기준법상 임금 지급 원칙(매월 1회 이상 정기 지급) 기준',
  },
  '/salary/convert': {
    laws: ['근로기준법'],
    authorities: [MOEL],
    basis: '2026년 최저임금 시급 10,320원 · 연간 근무일 252일 가정',
  },
  '/realestate/rental': {
    laws: ['소득세법', '주택임대차보호법', '민간임대주택에 관한 특별법'],
    authorities: [NTS, MOLIT],
    basis: '2026년 주택임대소득 과세·분리과세 기준',
  },
  '/pension/nps/reverse': {
    laws: ['국민연금법'],
    authorities: [NPS],
    basis: '2026년 국민연금 급여 산식(A값 3,193,511원) 기준',
  },
  /* ── 가이드 ─────────────────────────────────────────── */
  '/guide/4-insurance': {
    laws: ['국민연금법', '국민건강보험법', '노인장기요양보험법', '고용보험법', '산업재해보상보험법'],
    authorities: [NPS, NHIS, MOEL, COMWEL],
    basis: '2026년 근로자·사업주 부담 요율 기준',
  },
  '/guide/salary-net-pay': {
    laws: ['소득세법', '지방세법', '국민연금법', '국민건강보험법', '고용보험법'],
    authorities: [NTS, NPS, NHIS, MOEL],
    basis: '2026년 4대보험 요율·근로소득 간이세액표 기준',
  },
  '/guide/severance-pay': {
    laws: ['근로자퇴직급여 보장법', '근로기준법', '소득세법'],
    authorities: [MOEL, COMWEL, NTS],
    basis: '2026년 기준 (평균임금 3개월·퇴직소득세 산식)',
  },
  '/guide/minimum-wage': {
    laws: ['최저임금법', '근로기준법'],
    authorities: [MINWAGE, MOEL],
    basis: '2026년 시급 10,320원 · 2027년 시급 10,700원 (2026년 7월 의결)',
  },
  '/guide/year-end-tax': {
    laws: ['소득세법', '조세특례제한법'],
    authorities: [NTS],
    basis: '2026년 귀속 근로소득 연말정산 기준',
  },
  '/guide/investment-tax': {
    laws: ['소득세법', '조세특례제한법', '증권거래세법'],
    authorities: [NTS, FSC],
    basis: '2026년 양도소득세·배당소득세·증권거래세 기준',
  },
  '/guide/jeonse': {
    laws: ['주택임대차보호법', '주택도시기금법'],
    authorities: [MOJ, MOLIT, HUG],
    basis: '2026년 전세보증금 반환보증·계약갱신요구권 기준',
  },
  '/guide/doyak-vs-mirae': {
    laws: ['조세특례제한법'],
    authorities: [FSC, KINFA],
    basis: '2026년 청년도약계좌·청년미래적금 정부기여금·비과세 기준',
  },
  '/guide/loan-comparison': {
    laws: [],
    authorities: [FSC, FSS],
    basis: '2026년 기준 (원리금균등·원금균등·만기일시 상환 산식)',
  },
  '/guide/ev-subsidy': {
    laws: [],
    authorities: [ME],
    basis: '2026년 무공해차 구매보조금 공고 기준 (국고·지자체 이중 구조)',
  },
  '/guide/ev-charging-cost': {
    laws: ['전기사업법'],
    authorities: [KEPCO, ME],
    basis: '2026년 주택용 전력 요금표·급속충전기 요금 기준',
  },
  /* ── 2026-12-23 신규 심층 가이드 ──────────────────────── */
  '/guide/unemployment-benefit': {
    laws: ['고용보험법', '고용보험법 시행령'],
    authorities: [MOEL, WORK24],
    basis: '2026년 구직급여 1일 상한 68,100원·하한 66,048원, 소정급여일수 120~270일 기준',
  },
  '/guide/dsr-loan-limit': {
    laws: [],
    authorities: [FSC, FSS],
    basis: '2026년 스트레스 DSR 3단계 행정지도(2026.7.1~12.31, 2026.12.18 연장 공고) · DSR 40/50% 기준',
  },
  '/guide/capital-gains-tax': {
    laws: ['소득세법', '소득세법 시행령'],
    authorities: [NTS, HOMETAX, MOLIT],
    basis: '2026년 1세대1주택 12억원 비과세·장기보유특별공제·기본세율 기준',
  },
  '/guide/gift-tax': {
    laws: ['상속세 및 증여세법'],
    authorities: [NTS, HOMETAX],
    basis: '2026년 증여재산공제(10년 합산)·혼인·출산 공제·증여세율 기준',
  },
  '/guide/inheritance-tax': {
    laws: ['상속세 및 증여세법'],
    authorities: [NTS, HOMETAX],
    basis: '2026년 일괄공제 5억원·배우자상속공제·상속세율 10~50% 기준',
  },
  '/guide/freelancer-tax': {
    laws: ['소득세법', '조세특례제한법'],
    authorities: [NTS, HOMETAX, NHIS],
    basis: '2026년 사업소득 원천징수 3.3%·종합소득세 누진세율·연금계좌 세액공제 기준',
  },
  '/guide/monthly-rent-tax-credit': {
    laws: ['조세특례제한법', '주택임대차보호법'],
    authorities: [NTS, MOLIT, BOK],
    basis: '2026년 월세 세액공제(총급여 8,000만원 이하, 15~17%)·법정 전월세전환율 기준',
  },
  '/guide/vat-simplified': {
    laws: ['부가가치세법', '부가가치세법 시행령'],
    authorities: [NTS, HOMETAX],
    basis: '2026년 간이과세 기준 공급대가 1억 400만원·업종별 부가가치율 15~40% 기준',
  },
  '/guide/regional-health-insurance': {
    laws: ['국민건강보험법', '국민건강보험법 시행령'],
    authorities: [NHIS, MOHW],
    basis: '2026년 건강보험료율 7.19%·장기요양보험료율 0.9448%·부과점수당 211.5원 기준',
  },
  '/guide/national-pension': {
    laws: ['국민연금법', '국민연금법 시행령'],
    authorities: [NPS, MOHW],
    basis: '2026년 보험료율 9.5%·A값 3,193,511원·조기노령연금 감액·연기연금 가산 기준',
  },
  '/guide/property-tax': {
    laws: ['지방세법', '지방세법 시행령', '종합부동산세법'],
    authorities: [MOIS, NTS, MOLIT],
    basis: '2026년 재산세 공정시장가액비율·종합부동산세 공제 12억/9억·공정시장가액비율 60% 기준',
  },
  '/guide/retirement-pension-tax': {
    laws: ['소득세법', '근로자퇴직급여 보장법'],
    authorities: [NTS, MOEL, FSS],
    basis: '2026년 이연퇴직소득 연금수령 감면(30/40/50%)·연금수령한도·퇴직소득세 기준',
  },
  '/guide/weekly-holiday-allowance': {
    laws: ['근로기준법', '최저임금법'],
    authorities: [MOEL, MINWAGE],
    basis: '2026년 최저시급 10,320원·주휴시간 8시간 상한·가산수당 50% 기준',
  },
  '/guide/annual-leave': {
    laws: ['근로기준법'],
    authorities: [MOEL],
    basis: '2026년 근로기준법 제60조 연차 유급휴가·제59조 연차수당 기준',
  },
  '/guide/savings-interest': {
    laws: ['소득세법'],
    authorities: [NTS, FSC, FSS],
    basis: '2026년 이자소득세 15.4%·이자소득 종합과세 2,000만원 기준',
  },
};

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
};

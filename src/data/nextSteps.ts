/**
 * 계산기 바로 아래에 붙는 '다음 할 일' 링크.
 *
 * 왜 만드나 — 네이버 유입 상위 30개 페이지가 전체 클릭의 90%를 가져가는데,
 * 그 페이지들은 결과 숫자를 보여주고 끝났다. 사용자가 실제로 이어서 궁금해하는
 * 다음 계산(평수 → 복비 → 등기비용, 퇴직금 → 실수령액 → 사직서)은 본문 맨 끝에
 * 있어서 스크롤 1,500자를 지나야 만날 수 있었다. 그래서 결과 바로 아래, 한 손에
 * 잡히는 자리에 문맥 링크를 둔다.
 *
 * 서버 컴포넌트에서 그대로 렌더하므로 JS 없이도 HTML에 링크가 남는다(검색 로봇용).
 * 안쪽 링크는 모두 실재 라우트이고(check:rates 가 검사), 자매 사이트 링크는
 * 2026-12-11 라이브에서 200 을 확인한 주소만 넣었다.
 */

export type NextStepSite = '모든 체크' | '모든 지원금' | '모든 서식' | '모든 ETF';

export type NextStepLink = {
  href: string;
  label: string;
  desc: string;
  icon: string;
  /** 자매 사이트로 나가는 링크면 사이트 이름 (카드에 표시) */
  site?: NextStepSite;
};

export type NextStepGroup = {
  title: string;
  links: NextStepLink[];
};

const CHECK_URL = 'https://check.moduncalc.com';
const FORM_URL = 'https://form.moduncalc.com';
const ETF_URL = 'https://etf.moduncalc.com';

export const NEXT_STEPS: Record<string, NextStepGroup> = {
  '/daily/crypto': {
    title: '코인 수익, 여기서 이어서',
    links: [
      {
        href: `${ETF_URL}`,
        label: '비트코인 2배 ETF 주말 예상가',
        desc: '주말에 비트코인이 움직이면 BITX·BITU 월요일 시초가가 얼마에서 열릴지 계산해 둡니다',
        icon: '📈',
        site: '모든 ETF',
      },
      {
        href: '/daily/stock',
        label: '주식 수익률·물타기 계산',
        desc: '코인 대신 주식으로 샀다면 평단과 수익률이 어떻게 되는지',
        icon: '💹',
      },
      {
        href: '/daily/compound',
        label: '복리로 굴리면 얼마',
        desc: '수익을 다시 넣고 몇 년 두면 불어나는 금액',
        icon: '🔁',
      },
    ],
  },

  '/daily/stock': {
    title: '주식 수익, 여기서 이어서',
    links: [
      {
        href: `${ETF_URL}/calc`,
        label: '레버리지 ETF 평단·물타기 계산',
        desc: 'SOXL·TQQQ처럼 2~3배 ETF는 같은 하락에도 평단이 다르게 움직입니다',
        icon: '📈',
        site: '모든 ETF',
      },
      {
        href: `${ETF_URL}/guide/weekend-gap-calculation`,
        label: '주말 시초가 갭이 생기는 이유',
        desc: '국내 휴장 중 해외 종가와 기초자산 움직임으로 월요일 시초가를 가늠하는 법',
        icon: '🌙',
        site: '모든 ETF',
      },
      {
        href: '/daily/crypto',
        label: '비트코인 수익률 계산',
        desc: '매수가와 현재가만 넣으면 수수료 뺀 실수익이 나옵니다',
        icon: '🪙',
      },
    ],
  },

  '/daily/lunar': {
    title: '음력 날짜, 여기서 이어서',
    links: [
      {
        href: '/daily/dday',
        label: '음력 생일·제사까지 D-day 세기',
        desc: '양력으로 바꾼 날짜를 넣으면 남은 날이 바로 나옵니다',
        icon: '📅',
      },
      {
        href: '/daily/anniversary',
        label: '100일·200일 기념일 계산',
        desc: '생일이나 처음 만난 날 기준 기념일 날짜를 한 번에',
        icon: '🎉',
      },
      {
        href: '/daily/age',
        label: '만 나이·연 나이 확인',
        desc: '음력 생일이면 만 나이가 언제 올라가는지 헷갈릴 때',
        icon: '🎂',
      },
    ],
  },

  '/daily/alcohol': {
    title: '술 마신 다음 날, 같이 볼 것',
    links: [
      {
        href: '/health/sleep',
        label: '잠은 몇 시간 자야 개운한지',
        desc: '술 마신 날은 얕은 잠이 늘어서 평소보다 더 필요합니다',
        icon: '😴',
      },
      {
        href: '/daily/fuel',
        label: '대리운전비 vs 기름값 비교',
        desc: '서울→부산 기름값이 얼마인지 미리 계산해 두면 판단이 쉽습니다',
        icon: '⛽',
      },
      {
        href: '/health/water',
        label: '하루 물 섭취량 계산',
        desc: '숙취엔 물이 답 — 내 체중 기준으로 얼마나 마셔야 하는지',
        icon: '💧',
      },
    ],
  },

  '/daily/pyeong': {
    title: '평수 봤으면, 이사 비용도',
    links: [
      {
        href: '/realestate/commission',
        label: '이 평수 매매 중개수수료',
        desc: '매매가를 넣으면 상한요율로 복비가 나옵니다',
        icon: '🏢',
      },
      {
        href: '/realestate/acqtax',
        label: '취득세 얼마인지',
        desc: '전용 85㎡ 초과 여부로 농특세가 갈립니다',
        icon: '🏢',
      },
      {
        href: '/realestate/registration',
        label: '등기비용까지 정리',
        desc: '인지세·법무사 비용을 합쳐 실제 잔금일 지출을 확인',
        icon: '🏢',
      },
    ],
  },

  '/daily/water': {
    title: '공과금, 같이 보면 좋은 것',
    links: [
      {
        href: '/daily/electric',
        label: '전기요금 누진 구간 확인',
        desc: '여름에 갑자기 오른 전기요금이 어느 구간인지',
        icon: '⚡',
      },
      {
        href: '/daily/gas',
        label: '도시가스 요금 계산',
        desc: '겨울 난방비가 궁금하다면 사용량으로 바로',
        icon: '🔥',
      },
      {
        href: `${CHECK_URL}/single-household`,
        label: '1인 가구 고정지출 점검',
        desc: '월세·관리비·공과금에서 새는 항목을 체크리스트로',
        icon: '✅',
        site: '모든 체크',
      },
    ],
  },

  '/daily/youtube': {
    title: '채널 운영에 쓰는 계산기',
    links: [
      {
        href: '/daily/charcount',
        label: '제목·스크립트 글자수 세기',
        desc: '유튜브 제목 100자, 설명 첫 줄이 잘리는 지점 확인',
        icon: '🔤',
      },
      {
        href: '/daily/stock',
        label: '수익금으로 산 주식 수익률',
        desc: '얼마에 사서 얼마에 팔면 얼마 남는지',
        icon: '📈',
      },
      {
        href: '/calc',
        label: '비율·퍼센트 계산기',
        desc: '조회수 증가율이나 CTR을 직접 계산할 때',
        icon: '🧮',
      },
    ],
  },

  '/savings/doyak': {
    title: '도약계좌, 이어서 비교',
    links: [
      {
        href: '/savings/mirae',
        label: '청년미래적금으로 갈아타면',
        desc: '같은 납입액으로 만기 수령액을 나란히 비교',
        icon: '🏦',
      },
      {
        href: '/guide/doyak-vs-mirae',
        label: '두 상품 조건 정리해서 읽기',
        desc: '기여금·우대금리·중도해지 조건이 어떻게 다른지',
        icon: '📖',
      },
      {
        href: '/savings/interest',
        label: '일반 적금 이자와 비교',
        desc: '은행 적금에 넣었을 때 만기 금액과 차이 확인',
        icon: '🏦',
      },
    ],
  },

  '/salary/severance': {
    title: '퇴직금 다음에 할 일',
    links: [
      {
        href: '/salary/live',
        label: '이 월급, 초당 얼마인지',
        desc: '퇴직금 받을 때까지 버는 속도를 눈으로 확인',
        icon: '⏱️',
      },
      {
        href: '/salary/calendar',
        label: '마지막 월급날은 언제인지',
        desc: '퇴사일 정할 때 급여일과 겹치지 않게',
        icon: '📆',
      },
      {
        href: '/guide/severance-pay',
        label: '퇴직금 계산법·평균임금 정리',
        desc: '상여금과 연차수당이 평균임금에 들어가는지',
        icon: '📖',
      },
    ],
  },

  '/tax/gift': {
    title: '증여세 계산 후 챙길 것',
    links: [
      {
        href: '/tax/inherit',
        label: '상속세와 비교해 보기',
        desc: '증여와 상속은 공제 구조가 달라 유리한 쪽이 갈립니다',
        icon: '🧾',
      },
      {
        href: '/tax/property',
        label: '보유세까지 합쳐 보기',
        desc: '집을 넘겨받았다면 재산세·종부세도 이어집니다',
        icon: '🏘️',
      },
      {
        href: `${FORM_URL}/chaeyongjeung`,
        label: '차용증 써서 증여세 피하기',
        desc: '돌려받을 돈이라면 금전소비대차계약서를 남겨야 인정됩니다',
        icon: '📝',
        site: '모든 서식',
      },
    ],
  },

  '/daily/bmi-child': {
    title: '아이 건강, 이어서 볼 것',
    links: [
      {
        href: '/health/bmi',
        label: '성인 BMI 기준으로도 보기',
        desc: '같은 키·체중으로 성인 기준 수치를 확인',
        icon: '⚖️',
      },
      {
        href: '/health/bodyfat',
        label: '체지방률 계산',
        desc: 'BMI는 근육과 지방을 구분하지 못합니다',
        icon: '💪',
      },
      {
        href: '/health/bmr',
        label: '기초대사량으로 하루 필요 열량',
        desc: '아이 성장에 필요한 대략적인 열량 감각 잡기',
        icon: '🔥',
      },
    ],
  },

  '/daily/fuel': {
    title: '차 유지비, 이어서 계산',
    links: [
      {
        href: '/daily/ev',
        label: '전기차로 바꾸면 충전비는',
        desc: '같은 거리를 전기로 달릴 때와 비교',
        icon: '🔌',
      },
      {
        href: '/daily/cartax',
        label: '자동차세 얼마인지',
        desc: '기름값 다음으로 매년 나가는 고정비',
        icon: '🚗',
      },
      {
        href: '/loan/car',
        label: '할부 끼면 월 얼마인지',
        desc: '차값과 선수금으로 월 납입액 계산',
        icon: '🏠',
      },
    ],
  },

  '/daily/gold': {
    title: '금 계산, 이어서 볼 것',
    links: [
      {
        href: '/daily/stock',
        label: '주식 수익률 계산',
        desc: '금 대신 주식으로 샀다면 얼마 남았을지',
        icon: '📈',
      },
      {
        href: '/daily/compound',
        label: '복리로 굴리면 얼마',
        desc: '금을 팔지 않고 몇 년 더 두면 어떻게 되는지',
        icon: '📈',
      },
      {
        href: '/tax/gift',
        label: '가족에게 금을 준다면 증여세',
        desc: '현금이 아닌 금도 증여세 대상입니다',
        icon: '🧾',
      },
    ],
  },

  '/daily/baby100': {
    title: '아기 날짜, 이어서 볼 것',
    links: [
      {
        href: '/daily/due-date',
        label: '출산 예정일·임신 주수',
        desc: '둘째를 계획 중이라면 마지막 생리일로 계산',
        icon: '🤰',
      },
      {
        href: '/daily/dday',
        label: 'D-day로 남은 날 세기',
        desc: '백일·돌까지 며칠 남았는지 한 줄로',
        icon: '📅',
      },
      {
        href: '/daily/anniversary',
        label: '기념일로 등록해 두기',
        desc: '200일·500일까지 자동으로 날짜가 나옵니다',
        icon: '🎉',
      },
    ],
  },

  '/daily/random': {
    title: '뽑았으면 이어서',
    links: [
      {
        href: '/daily/password',
        label: '랜덤 비밀번호 만들기',
        desc: '같은 암호화 난수로 기호 섞인 비밀번호를 바로 생성',
        icon: '🔐',
      },
      {
        href: '/daily/dutch',
        label: '모임 비용 N빵 정산',
        desc: '누가 얼마 낼지 정했으면 인원수대로 나누기',
        icon: '🍽️',
      },
      {
        href: '/calc',
        label: '확률·퍼센트 계산기',
        desc: '뽑힐 확률이 궁금할 때 직접 계산',
        icon: '🧮',
      },
    ],
  },

  '/salary/live': {
    title: '월급 카운터, 이어서 볼 것',
    links: [
      {
        href: '/salary/table',
        label: '연봉별 실수령액 표',
        desc: '내 연봉 옆 구간과 비교해 보기',
        icon: '📋',
      },
      {
        href: '/salary/calendar',
        label: '다음 월급날까지 D-day',
        desc: '급여일이 주말·공휴일이면 언제 들어오는지',
        icon: '📆',
      },
      {
        href: '/salary/convert',
        label: '내 월급이면 며칠 벌어야 아이폰',
        desc: '숫자를 쇼핑 감각으로 바꿔 보기',
        icon: '🛒',
      },
    ],
  },
};

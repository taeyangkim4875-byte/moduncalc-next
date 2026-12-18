import { ogImageUrl } from '@/utils/og';
import { won, fmtSalary } from '@/utils/format';
import { netPay } from '@/utils/tax';

/**
 * 결과 링크(쿼리스트링에 입력값이 담긴 주소)를 카카오톡·슬랙 같은 곳에 붙였을 때
 * 보여 줄 미리보기 카드(og:title / og:image)를 계산한다.
 *
 * 예전에는 각 계산기 page.tsx 의 generateMetadata 가 searchParams 를 읽어
 * 이 값을 만들었는데, 그렇게 하면 그 페이지 전체가 요청마다 서버에서 다시 그려지는
 * 동적 라우트가 된다(크롤러·봇 한 번에 React 트리 전체 + /api/og 호출).
 * 지금은 페이지는 정적으로 내보내고, 소셜 봇이 결과 링크를 요청할 때만
 * next.config.ts 의 rewrite 로 /api/share-og 가 이 값을 계산해 최소한의 HTML 을 돌려준다.
 */

export const SHARE_PAGE_KEYS = [
  'loan',
  'salary',
  'insurance',
  'bmi',
  'acqtax',
  'eitc',
  'property',
  'nps',
] as const;

export type SharePageKey = (typeof SHARE_PAGE_KEYS)[number];

export type ShareMeta = {
  /** 문서 제목 (루트 layout 의 "%s | 모든 계산기" 템플릿이 붙는다) */
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  imageUrl: string;
};

type BaseMeta = Omit<ShareMeta, 'imageUrl'>;

const BASE: Record<SharePageKey, BaseMeta> = {
  loan: {
    title: '대출 이자 계산기 - 원리금균등·원금균등 상환',
    description:
      '3억을 30년 원리금균등으로 빌리면 월 얼마일까요? 원금균등과 나란히 놓고 월 납입액과 총 이자 차이를 비교합니다. 거치기간도 넣을 수 있습니다.',
    canonical: 'https://moduncalc.com/loan',
    ogTitle: '대출 이자 계산기 - 원리금균등 vs 원금균등 비교 (2026)',
    ogDescription:
      '3억을 30년 원리금균등으로 빌리면 월 얼마일까요? 원금균등과 나란히 놓고 월 납입액과 총 이자 차이를 비교합니다. 거치기간도 넣을 수 있습니다.',
  },
  salary: {
    title: '연봉 실수령액 계산기 · 2026',
    description:
      '연봉 5,000만원이면 4대보험·소득세 떼고 매달 얼마 들어올까요? 실수령액과 같은 또래 상위 몇 %인지까지 한 번에 보여드립니다.',
    canonical: 'https://moduncalc.com/salary',
    ogTitle: '2026 연봉 실수령액 계산기 - 4대보험 공제 후 실수령액',
    ogDescription:
      '연봉 5,000만원이면 4대보험·소득세 떼고 매달 얼마 들어올까요? 실수령액과 같은 또래 상위 몇 %인지까지 한 번에 보여드립니다.',
  },
  insurance: {
    title: '4대보험 계산기 - 국민연금·건강보험·고용보험 보험료 계산 (2026)',
    description:
      '월급 300만원이면 4대보험으로 얼마가 빠질까요? 국민연금·건강보험·장기요양·고용보험을 근로자와 사업주 부담으로 나눠 계산합니다.',
    canonical: 'https://moduncalc.com/salary/insurance',
    ogTitle: '4대보험 계산기 - 국민연금·건강보험·고용보험 보험료 (2026)',
    ogDescription:
      '월급 300만원이면 4대보험으로 얼마가 빠질까요? 국민연금·건강보험·장기요양·고용보험을 근로자와 사업주 부담으로 나눠 계산합니다.',
  },
  bmi: {
    title: 'BMI 계산기 - 체질량지수·비만도 판정',
    description:
      '키와 체중만 넣으면 BMI가 나옵니다. 한국은 23부터 과체중으로 보는 아시아태평양 기준을 씁니다. 근육이 많으면 BMI가 높게 나오는 이유까지 설명합니다.',
    canonical: 'https://moduncalc.com/health/bmi',
    ogTitle: 'BMI 계산기 - 체질량지수·비만도 판정',
    ogDescription:
      '키와 체중만 넣으면 BMI가 나옵니다. 한국은 23부터 과체중으로 보는 아시아태평양 기준을 씁니다. 근육이 많으면 BMI가 높게 나오는 이유까지 설명합니다.',
  },
  acqtax: {
    title: '취득세 계산기 - 주택 매매 취득세·농특세·교육세',
    description:
      '6억짜리 집을 사면 취득세가 얼마일까요? 매매가와 주택 수만 넣으면 취득세·농어촌특별세·지방교육세가 나옵니다. 6억~9억 구간 계산식까지 정리했습니다.',
    canonical: 'https://moduncalc.com/realestate/acqtax',
    ogTitle: '취득세 계산기 - 주택 매매 취득세·농특세·교육세 (2026)',
    ogDescription:
      '6억짜리 집을 사면 취득세가 얼마일까요? 매매가와 주택 수만 넣으면 취득세·농어촌특별세·지방교육세가 나옵니다. 6억~9억 구간 계산식까지 정리했습니다.',
  },
  eitc: {
    title: '근로장려금 계산기 - 자녀장려금 포함 예상 수령액 (2026)',
    description:
      '총급여 2,200만원 단독가구라면 근로장려금이 얼마 나오는지, 가구 유형과 재산으로 계산합니다. 자녀장려금과 재산 감액까지 반영합니다.',
    canonical: 'https://moduncalc.com/tax/eitc',
    ogTitle: '근로장려금 계산기 - 자녀장려금 포함 예상 수령액 (2026)',
    ogDescription:
      '총급여 2,200만원 단독가구라면 근로장려금이 얼마 나오는지, 가구 유형과 재산으로 계산합니다. 자녀장려금과 재산 감액까지 반영합니다.',
  },
  property: {
    title: '종합부동산세 계산기 - 1주택·다주택 종부세 시뮬레이션 (2026)',
    description:
      '공시가격 15억짜리 아파트, 종부세가 얼마일까요? 1주택 공제 12억과 공정시장가액비율 60%를 반영해 종부세와 농특세를 계산합니다.',
    canonical: 'https://moduncalc.com/tax/property',
    ogTitle: '종합부동산세 계산기 - 1주택·다주택 종부세 시뮬레이션 (2026)',
    ogDescription:
      '공시가격 15억짜리 아파트, 종부세가 얼마일까요? 1주택 공제 12억과 공정시장가액비율 60%를 반영해 종부세와 농특세를 계산합니다.',
  },
  nps: {
    title: '2026 국민연금 계산기 - 예상 월 수령액',
    description:
      '내 국민연금, 노후에 매달 얼마 받을까요? 소득과 가입기간을 넣으면 예상 수령액이 나옵니다. 2026년 연금개혁 보험료율 9.5%까지 반영했습니다.',
    canonical: 'https://moduncalc.com/pension/nps',
    ogTitle: '2026 국민연금 계산기 - 예상 월 수령액 조회',
    ogDescription:
      '내 국민연금, 노후에 매달 얼마 받을까요? 소득과 가입기간을 넣으면 예상 수령액이 나옵니다. 2026년 연금개혁 보험료율 9.5%까지 반영했습니다.',
  },
};

const DEFAULT_IMAGE_TITLE: Record<SharePageKey, string> = {
  loan: '대출 이자 계산기',
  salary: '연봉 실수령액 계산기',
  insurance: '4대보험 계산기',
  bmi: 'BMI 계산기',
  acqtax: '취득세 계산기',
  eitc: '근로장려금 계산기',
  property: '종합부동산세 계산기',
  nps: '국민연금 계산기',
};

function num(sp: URLSearchParams, key: string): number {
  const raw = sp.get(key);
  if (!raw) return 0;
  const n = Number(raw);
  return Number.isFinite(n) ? n : 0;
}

/** 입력값이 유효할 때 결과 숫자를 담은 og 이미지 파라미터. 없으면 제목만 있는 기본 카드. */
function dynamicImage(key: SharePageKey, sp: URLSearchParams): Parameters<typeof ogImageUrl>[0] | null {
  switch (key) {
    case 'loan': {
      const amount = num(sp, 'amount');
      const rate = num(sp, 'rate');
      const term = num(sp, 'term');
      if (!(amount > 0 && rate > 0 && term > 0)) return null;
      const P = amount * 10000;
      const r = rate / 100 / 12;
      const n = term * 12;
      const monthly =
        r > 0 ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : P / n;
      return {
        title: '대출 이자 계산기',
        result: `월 ${won(monthly)}`,
        inputs: `${amount.toLocaleString()}만원 · 연 ${rate}% · ${term}년`,
        desc: '원리금균등 월 상환액',
      };
    }
    case 'salary': {
      const salary = num(sp, 'salary');
      if (!(salary > 0)) return null;
      const dependents = num(sp, 'dependents') || 1;
      const nontax = sp.get('nontax') !== 'false';
      const pay = netPay(salary, dependents, nontax);
      return {
        title: '연봉 실수령액 계산기',
        result: `월 ${won(pay.netMonth)}`,
        inputs: `연봉 ${fmtSalary(salary)}원`,
        desc: '4대보험·소득세 공제 후',
      };
    }
    case 'insurance': {
      const salary = num(sp, 'salary');
      if (!(salary > 0)) return null;
      const s = salary * 10000;
      const npBase = Math.min(s, 6590000);
      const np = Math.round(npBase * 0.0475);
      const hi = Math.round(s * 0.03595);
      const ltc = Math.round(hi * 0.1314);
      const ei = Math.round(s * 0.009);
      const total = np + hi + ltc + ei;
      return {
        title: '4대보험 계산기',
        result: `월 ${won(total)}`,
        inputs: `월 급여 ${salary.toLocaleString()}만원`,
        desc: '근로자 부담 보험료',
      };
    }
    case 'bmi': {
      const height = num(sp, 'height');
      const weight = num(sp, 'weight');
      if (!(height > 0 && weight > 0)) return null;
      const bmi = weight / Math.pow(height / 100, 2);
      return {
        title: 'BMI 계산기',
        result: `BMI ${bmi.toFixed(1)}`,
        inputs: `${height}cm · ${weight}kg`,
      };
    }
    case 'acqtax': {
      const price = num(sp, 'price');
      if (!(price > 0)) return null;
      const houseCount = num(sp, 'houseCount') || 1;
      const area = num(sp, 'area') || 85;
      const priceWon = price * 10000;
      let rate: number;
      if (houseCount === 1) {
        if (price <= 60000) rate = 0.01;
        else if (price <= 90000) {
          const r = ((price / 10000) * 2 / 3 - 3) / 100;
          rate = Math.max(0.01, Math.min(0.03, r));
        } else rate = 0.03;
      } else if (houseCount === 2) rate = 0.08;
      else rate = 0.12;
      const acqTax = Math.round(priceWon * rate);
      const nongTax = area <= 85 ? 0 : Math.round(priceWon * 0.002);
      const eduTax =
        houseCount >= 2 ? Math.round(priceWon * 0.004) : Math.round(acqTax * 0.1);
      const total = acqTax + nongTax + eduTax;
      return {
        title: '취득세 계산기',
        result: won(total),
        inputs: `매매가 ${price.toLocaleString()}만원 · ${houseCount}주택`,
      };
    }
    case 'eitc': {
      const income = num(sp, 'income');
      const type = sp.get('type') || '';
      if (!(income > 0 && type)) return null;
      const typeLabel =
        type === 'single' ? '단독가구' : type === 'one-earner' ? '홑벌이' : '맞벌이';
      return {
        title: '근로장려금 계산기',
        result: `총급여 ${income.toLocaleString()}만원`,
        inputs: typeLabel,
        desc: '예상 장려금 확인',
      };
    }
    case 'property': {
      const price = num(sp, 'price');
      if (!(price > 0)) return null;
      const type = sp.get('type') === 'general' ? 'general' : 'single';
      const deduction = type === 'single' ? 120000 : 90000;
      const taxableMan = Math.max(0, price - deduction);
      const taxBase = taxableMan * 0.6;
      if (!(taxBase > 0)) return null;
      let mainTax: number;
      if (type === 'single') {
        if (taxBase <= 30000) mainTax = taxBase * 0.005;
        else if (taxBase <= 60000) mainTax = 150 + (taxBase - 30000) * 0.007;
        else if (taxBase <= 120000) mainTax = 360 + (taxBase - 60000) * 0.01;
        else if (taxBase <= 250000) mainTax = 960 + (taxBase - 120000) * 0.013;
        else if (taxBase <= 500000) mainTax = 2650 + (taxBase - 250000) * 0.015;
        else if (taxBase <= 940000) mainTax = 6400 + (taxBase - 500000) * 0.02;
        else mainTax = 15200 + (taxBase - 940000) * 0.027;
      } else {
        if (taxBase <= 30000) mainTax = taxBase * 0.005;
        else if (taxBase <= 60000) mainTax = 150 + (taxBase - 30000) * 0.007;
        else if (taxBase <= 120000) mainTax = 360 + (taxBase - 60000) * 0.01;
        else if (taxBase <= 250000) mainTax = 960 + (taxBase - 120000) * 0.013;
        else if (taxBase <= 500000) mainTax = 2650 + (taxBase - 250000) * 0.02;
        else if (taxBase <= 940000) mainTax = 7650 + (taxBase - 500000) * 0.03;
        else mainTax = 20850 + (taxBase - 940000) * 0.05;
      }
      mainTax = Math.round(mainTax * 10000);
      const total = mainTax + Math.round(mainTax * 0.2);
      const priceUk = (price / 10000).toFixed(1);
      return {
        title: '종합부동산세 계산기',
        result: won(total),
        inputs: `공시가격 ${priceUk}억원 · ${type === 'single' ? '1주택' : '다주택'}`,
        desc: '종부세+농특세 합계',
      };
    }
    case 'nps': {
      const income = num(sp, 'income');
      const years = num(sp, 'years');
      if (!(income > 0 && years >= 10)) return null;
      const NPS_CONST = 1.29;
      const NPS_A = 3193511;
      const NPS_CAP = 6590000;
      const NPS_FLOOR = 410000;
      const B = Math.min(Math.max(income * 10000, NPS_FLOOR), NPS_CAP);
      const n = Math.max(0, years - 20) * 12;
      const baseRatio = Math.min(years, 20) / 20;
      const basicYear = NPS_CONST * (NPS_A + B) * baseRatio * (1 + (0.05 * n) / 12);
      const monthly = basicYear / 12;
      return {
        title: '국민연금 계산기',
        result: `월 ${won(monthly)}`,
        inputs: `월 소득 ${income}만원 · ${years}년 가입`,
      };
    }
    default:
      return null;
  }
}

export function isSharePageKey(value: string | null): value is SharePageKey {
  return value !== null && (SHARE_PAGE_KEYS as readonly string[]).includes(value);
}

/**
 * 페이지 메타데이터와 소셜 봇용 미리보기 HTML 이 함께 쓰는 값.
 * 쿼리스트링이 없거나 숫자가 비어 있으면 결과 카드 대신 계산기 이름만 담은 기본 카드를 쓴다.
 */
export function getShareMeta(key: SharePageKey, sp: URLSearchParams): ShareMeta {
  const base = BASE[key];
  const image = dynamicImage(key, sp);
  return {
    ...base,
    imageUrl: image
      ? ogImageUrl(image)
      : ogImageUrl({ title: DEFAULT_IMAGE_TITLE[key] }),
  };
}

/** 정적 페이지(page.tsx)의 metadata 를 만들 때 쓴다. 쿼리 없이 기본 카드만 담는다. */
export function staticShareMetadata(key: SharePageKey): {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  imageUrl: string;
} {
  return getShareMeta(key, new URLSearchParams());
}

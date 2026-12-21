/**
 * 계산 결과 바로 뒤에 뜨는 '놓치기 쉬운 혜택 · 다음 행동' 규칙.
 *
 * 지금 보고 있는 숫자(연봉·나이·대출·저축액)에 따라 조건부로 한 줄 카드를 띄운다.
 * 링크는 실제로 있는 라우트와 2026-12-11 라이브에서 200 을 확인한 자매 사이트
 * 주소(src/data/seriesLinks.ts 와 같은 목록)만 쓴다.
 *
 * UI 없이 테스트할 수 있도록 순수 함수로 둔다.
 */

export type BenefitSite = '모든 체크' | '모든 지원금' | '모든 서식' | '모든 ETF' | '모든 계산기';

export interface BenefitNudge {
  id: string;
  emoji: string;
  title: string;
  desc: string;
  href: string;
  site?: BenefitSite;
}

export interface BenefitContext {
  /** 지금 보고 있는 계산기 경로 (예: '/salary') */
  route: string;
  /** 나이 (만) */
  age?: number;
  /** 세전 연봉·연소득 (만원) */
  salary?: number;
  /** 대출 금액 (만원) */
  amount?: number;
  /** 월 납입·저축액 (만원) */
  pay?: number;
  /** 월평균 임금 (만원) */
  wage?: number;
  /** 투자·가입 기간 (년) */
  years?: number;
  /** 부양가족 수 (본인 포함) */
  dependents?: number;
}

const CHECK_URL = 'https://check.moduncalc.com';
const YOUTH_URL = 'https://youth.moduncalc.com';
const ETF_URL = 'https://etf.moduncalc.com';

const MAX_NUDGES = 3;

/** 청년 정책·청년 금융상품의 기준 나이 구간 (만 19~34세). */
export function isYouthAge(age?: number): boolean {
  return age !== undefined && Number.isFinite(age) && age >= 19 && age <= 34;
}

function n(
  id: string, emoji: string, title: string, desc: string, href: string, site?: BenefitSite,
): BenefitNudge {
  return { id, emoji, title, desc, href, site };
}

/** 경로별로 조건에 맞는 카드 목록을 만든다. 최대 3개. */
export function getBenefitNudges(ctx: BenefitContext): BenefitNudge[] {
  const out: BenefitNudge[] = [];
  const salary = ctx.salary;
  const hasSalary = salary !== undefined && Number.isFinite(salary) && salary > 0;
  const youth = isYouthAge(ctx.age);
  const youthSalary = hasSalary && salary! <= 6000;

  switch (ctx.route) {
    case '/salary': {
      if (youth && youthSalary) {
        out.push(n(
          'youth-savings', '🏦',
          '이 연봉이면 청년도약계좌·미래적금 구간에 들어갑니다',
          '정부기여금까지 더한 만기 수령액을 3초 만에 비교',
          '/savings/doyak', '모든 계산기',
        ));
      }
      out.push(n(
        'year-end-tax', '🧾',
        '연말정산, 이 연봉에서 빠진 공제는 없나요',
        '월세·의료비·연금저축 공제를 항목별로 점검',
        `${CHECK_URL}/year-end-tax`, '모든 체크',
      ));
      if (youth) {
        out.push(n(
          'first-job', '💰',
          '사회초년생이 놓치기 쉬운 청년 지원금',
          '첫 월급을 받는 지금 챙길 수 있는 정책만 추려 봅니다',
          `${YOUTH_URL}/guide/first-job`, '모든 지원금',
        ));
      } else {
        out.push(n(
          'severance', '📦',
          '이 연봉이면 퇴직금은 얼마인지도 같이',
          '월급과 근속을 넣으면 예상 퇴직금이 바로 나옵니다',
          '/salary/severance', '모든 계산기',
        ));
      }
      if (hasSalary) {
        out.push(n(
          'paystub', '✅',
          '급여명세서 공제가 요율에 맞는지 대조',
          '4대보험·소득세 공제 항목을 연봉과 함께 점검',
          `${CHECK_URL}/paystub-insurance`, '모든 체크',
        ));
      }
      break;
    }

    case '/salary/severance': {
      out.push(n(
        'jobless-benefit', '✅',
        '퇴직했을 때 실업급여 받을 수 있는지 확인',
        '월급과 근속이 넘어가 수급 요건을 바로 점검',
        `${CHECK_URL}/jobless-benefit`, '모든 체크',
      ));
      out.push(n(
        'leaving-job', '📋',
        '퇴직 전에 챙겨야 할 것이 더 있습니다',
        '연차수당·4대보험 정산·증명서 발급 체크리스트',
        `${CHECK_URL}/leaving-job`, '모든 체크',
      ));
      if (ctx.wage && Number.isFinite(ctx.wage) && ctx.wage > 0) {
        const annual = Math.round(ctx.wage * 12);
        out.push(n(
          'salary-after-tax', '💵',
          '이 월급의 실수령액은 얼마인지',
          '4대보험·소득세를 뺀 매달 통장에 들어오는 금액',
          `/salary?salary=${annual}`, '모든 계산기',
        ));
      }
      break;
    }

    case '/salary/convert': {
      if (hasSalary) {
        out.push(n(
          'salary-net', '💵',
          '이 연봉의 월 실수령액 보기',
          '세금·4대보험을 뺀 금액과 동 연령대 백분위',
          `/salary?salary=${Math.round(salary!)}`, '모든 계산기',
        ));
      }
      if (youth && youthSalary) {
        out.push(n(
          'youth-finance', '🏦',
          '이 연봉이면 청년도약계좌·미래적금을 확인해 보세요',
          '정부기여금과 우대금리로 만기 수령액이 달라집니다',
          `${YOUTH_URL}/guide/finance`, '모든 지원금',
        ));
      }
      out.push(n(
        'paystub', '✅',
        '내 급여명세서, 공제가 맞게 빠지고 있나요',
        '4대보험·소득세 항목별 대조 체크리스트',
        `${CHECK_URL}/paystub-insurance`, '모든 체크',
      ));
      break;
    }

    case '/tax/income': {
      out.push(n(
        'freelancer-tax', '✅',
        '신고 전에 빠뜨린 경비·증빙이 없는지',
        '사업자등록·경비 증빙·신고 기한 체크리스트',
        `${CHECK_URL}/freelancer-tax`, '모든 체크',
      ));
      if (hasSalary) {
        out.push(n(
          'salary-net', '💵',
          '근로소득이라면 실수령액도 함께',
          '연봉 기준 4대보험·소득세를 뺀 월 금액',
          `/salary?salary=${Math.round(salary!)}`, '모든 계산기',
        ));
      }
      if (youth && youthSalary) {
        out.push(n(
          'youth-finance', '🏦',
          '청년도약계좌·미래적금 대상 구간인지',
          '소득 구간별 정부기여금과 만기 수령액 비교',
          `${YOUTH_URL}/guide/finance`, '모든 지원금',
        ));
      }
      out.push(n(
        'vat', '🧾',
        '부가세 신고도 남아 있다면',
        '간이·일반 과세 구간별 부가세 계산기',
        '/tax/vat', '모든 계산기',
      ));
      break;
    }

    case '/loan': {
      out.push(n(
        'dsr', '📊',
        '이 대출, DSR 40% 안에 들어오나요',
        '연소득 대비 원리금 비율과 추가로 빌릴 수 있는 한도',
        ctx.amount ? `/loan/dsr?amount=${Math.round(ctx.amount)}` : '/loan/dsr', '모든 계산기',
      ));
      if (ctx.amount && ctx.amount >= 10000) {
        out.push(n(
          'acqtax', '🏠',
          '주택 구입 자금이라면 취득세까지',
          '매매가 기준 취득세와 부대비용을 같이 계산',
          `/realestate/acqtax?price=${Math.round(ctx.amount)}`, '모든 계산기',
        ));
      }
      out.push(n(
        'housing-loan', '💰',
        '더 낮은 금리의 청년·정책 대출이 있나',
        '버팀목·전세대출 등 조건과 금리 비교',
        `${YOUTH_URL}/guide/housing-loan`, '모든 지원금',
      ));
      out.push(n(
        'home-purchase', '✅',
        '대출 실행 전에 확인할 것들',
        '취득세·대출 조건·보증금을 한 번에 점검',
        `${CHECK_URL}/home-purchase`, '모든 체크',
      ));
      break;
    }

    case '/loan/dsr': {
      out.push(n(
        'housing-loan', '💰',
        '한도 안에서 받을 수 있는 정책 대출',
        '청년 전세·주거 대출의 금리와 조건 비교',
        `${YOUTH_URL}/guide/housing-loan`, '모든 지원금',
      ));
      out.push(n(
        'loan-interest', '🏦',
        '한도가 나왔다면 월 납입액·총 이자 확인',
        '원리금균등과 원금균등을 같은 조건에서 비교',
        '/loan', '모든 계산기',
      ));
      out.push(n(
        'home-purchase', '✅',
        '주택 구입이라면 매수 전 체크리스트',
        '취득세·대출·보증금까지 한 번에 점검',
        `${CHECK_URL}/home-purchase`, '모든 체크',
      ));
      break;
    }

    case '/loan/reverse': {
      out.push(n(
        'dsr', '📊',
        '이 정도 빌리면 DSR은 통과될까요',
        '연소득과 기존 대출을 넣으면 한도가 바로 나옵니다',
        '/loan/dsr', '모든 계산기',
      ));
      out.push(n(
        'loan-interest', '🏦',
        '대출금을 정했다면 월 납입액 계산',
        '상환 방식별 월 납입액과 총 이자 비교',
        '/loan', '모든 계산기',
      ));
      out.push(n(
        'housing-loan', '💰',
        '더 낮은 금리의 청년·정책 대출 확인',
        '버팀목·전세대출 등 조건과 금리 비교',
        `${YOUTH_URL}/guide/housing-loan`, '모든 지원금',
      ));
      break;
    }

    case '/savings/doyak': {
      out.push(n(
        'mirae-compare', '🔁',
        '같은 돈을 미래적금에 넣으면 얼마인지',
        '3년 만기·기본금리 5%로 만기 수령액을 나란히 비교',
        '/savings/mirae', '모든 계산기',
      ));
      out.push(n(
        'youth-finance', '💰',
        '두 상품 중 뭐가 유리한지 한 번에 정리',
        '기여금·우대금리·해지 조건 비교 가이드',
        `${YOUTH_URL}/guide/finance`, '모든 지원금',
      ));
      out.push(n(
        'compound', '📈',
        '만기 후 받은 목돈, 더 굴리면 어떻게 될까',
        '복리로 몇 년 두면 불어나는 금액',
        '/daily/compound', '모든 계산기',
      ));
      break;
    }

    case '/savings/mirae': {
      out.push(n(
        'doyak-compare', '🔁',
        '도약계좌와 비교하면 어느 쪽이 유리한지',
        '5년 만기·정부기여금까지 넣은 수령액 비교',
        '/savings/doyak', '모든 계산기',
      ));
      out.push(n(
        'youth-finance', '💰',
        '두 상품 조건을 표로 정리해서 보기',
        '기여금·우대금리·중도해지 조건 비교',
        `${YOUTH_URL}/guide/finance`, '모든 지원금',
      ));
      out.push(n(
        'compound', '📈',
        '만기 후 목돈은 복리로 굴리면',
        '재투자 기간·수익률별 미래 금액 시뮬레이션',
        '/daily/compound', '모든 계산기',
      ));
      break;
    }

    case '/daily/compound': {
      out.push(n(
        'investment-tax', '🧾',
        '이자·배당에 붙는 세금 아끼는 법',
        'ISA·연금저축 세액공제와 과세 구조 정리',
        '/guide/investment-tax', '모든 계산기',
      ));
      out.push(n(
        'doyak', '🏦',
        '비과세로 같은 돈을 굴릴 수 있는 계좌',
        '청년도약계좌·미래적금 만기 수령액 비교',
        '/savings/doyak', '모든 계산기',
      ));
      out.push(n(
        'etf', '📈',
        'ETF로 투자한다면 평단·주말 갭도',
        '레버리지 ETF 평단가와 월요일 예상 시초가',
        `${ETF_URL}/calc`, '모든 ETF',
      ));
      break;
    }

    default:
      break;
  }

  // 같은 링크가 두 번 나오지 않게, 최대 3개까지만
  const seen = new Set<string>();
  return out.filter(x => {
    if (seen.has(x.href)) return false;
    seen.add(x.href);
    return true;
  }).slice(0, MAX_NUDGES);
}

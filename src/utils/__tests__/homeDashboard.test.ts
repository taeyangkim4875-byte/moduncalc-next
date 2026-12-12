import { describe, it, expect } from 'vitest';
import { netPay } from '../tax';
import { calcLoan } from '../loan';
import {
  HOME_DEFAULTS,
  salarySummary,
  loanSummary,
  dsrMaxLoan,
  dsrLevel,
  youthBenefits,
  jeonseBurden,
  bmiSummary,
  waterIntake,
  bmrSummary,
  summaryLine,
  DOYAK_SALARY_MAX,
  MIRAE_SALARY_MAX,
  RENT_CREDIT_SALARY_MAX,
  RENT_CREDIT_17_MAX,
} from '../homeDashboard';

/**
 * 홈 대시보드가 개별 계산기와 같은 숫자를 보여 주는지 확인한다.
 * 홈에서 본 금액과 /salary·/loan/dsr 에서 본 금액이 다르면 사이트 전체를 믿을 수 없다.
 */

describe('월 실수령액 요약', () => {
  it('연봉 계산기(netPay)와 같은 실수령액·공제액을 낸다', () => {
    for (const [salary, deps] of [
      [3600, 1],
      [4500, 1],
      [5000, 3],
      [8000, 2],
      [15000, 1],
    ] as const) {
      const pay = netPay(salary, deps, true);
      const s = salarySummary(salary, deps);
      expect(s.netMonth).toBeCloseTo(pay.netMonth, 6);
      expect(s.netYear).toBeCloseTo(pay.netYear, 6);
      expect(s.deductMonth).toBeCloseTo(pay.deductMonth, 6);
      expect(s.insuranceMonth).toBeCloseTo(pay.insurance / 12, 6);
      expect(s.taxMonth).toBeCloseTo((pay.incomeTax + pay.localTax) / 12, 6);
    }
  });

  it('스택 바 세 비율을 더하면 100% 다', () => {
    const s = salarySummary(4500, 1);
    expect(s.netShare + s.insuranceShare + s.taxShare).toBeCloseTo(100, 6);
  });

  it('실효 공제율은 세전 월급 대비 공제 비율이다', () => {
    const s = salarySummary(4500, 1);
    expect(s.grossMonth).toBeCloseTo(45000000 / 12, 6);
    expect(s.effectiveRate).toBeCloseTo((s.deductMonth / s.grossMonth) * 100, 6);
    // 연봉 4,500만원·1인·비과세 식대 적용이면 12~16% 사이
    expect(s.effectiveRate).toBeGreaterThan(11);
    expect(s.effectiveRate).toBeLessThan(17);
  });

  it('연봉이 0이어도 터지지 않는다', () => {
    const s = salarySummary(0, 1);
    expect(s.netMonth).toBe(0);
    expect(s.netShare).toBe(0);
  });
});

describe('대출 DSR 요약', () => {
  it('월 상환액은 대출 계산기(calcLoan)의 원리금균등과 같다', () => {
    const loan = calcLoan(20000, 4.2, 30);
    const l = loanSummary(4500, 20000, 4.2, 30);
    expect(l.monthly).toBeCloseTo(loan.eqMonthly, 6);
    expect(l.annualPayment).toBeCloseTo(loan.eqMonthly * 12, 6);
    expect(l.months).toBe(360);
  });

  it('DSR = 연간 원리금 ÷ 연소득 × 100', () => {
    const l = loanSummary(5000, 30000, 4.0, 30);
    expect(l.dsr).toBeCloseTo((l.monthly * 12) / 50000000 * 100, 6);
  });

  it('DSR 계산기(40% 한도)의 역산식과 같은 값을 낸다', () => {
    // DsrCalc 의 calcMaxLoan(40) 과 같은 식을 독립적으로 계산해 비교
    const income = 5000;
    const annualIncome = income * 10000;
    const rate = 4.0;
    const months = 30 * 12;
    const monthlyRate = rate / 100 / 12;
    const maxMonthly = (annualIncome * 40) / 100 / 12;
    const expected =
      (maxMonthly * (Math.pow(1 + monthlyRate, months) - 1)) /
      (monthlyRate * Math.pow(1 + monthlyRate, months));

    expect(dsrMaxLoan(annualIncome, 40, rate, 30)).toBeCloseTo(expected, 4);
    expect(loanSummary(income, 30000, rate, 30).maxLoan40).toBeCloseTo(expected, 4);
  });

  it('한도를 넘으면 headroom 이 음수다', () => {
    const over = loanSummary(4000, 60000, 5.0, 30);
    expect(over.dsr).toBeGreaterThan(40);
    expect(over.headroom).toBeLessThan(0);

    const roomy = loanSummary(7000, 10000, 3.5, 30);
    expect(roomy.dsr).toBeLessThan(40);
    expect(roomy.headroom).toBeGreaterThan(0);
  });

  it('DSR 구간 판정 — 40 이하 안전, 50 이하 주의, 그 위 초과', () => {
    expect(dsrLevel(0)).toBe('safe');
    expect(dsrLevel(40)).toBe('safe');
    expect(dsrLevel(40.01)).toBe('caution');
    expect(dsrLevel(50)).toBe('caution');
    expect(dsrLevel(50.01)).toBe('over');
  });

  it('대출이 0이면 DSR 0, 한도는 소득으로만 결정된다', () => {
    const none = loanSummary(4500, 0, 4.2, 30);
    expect(none.monthly).toBe(0);
    expect(none.dsr).toBe(0);
    expect(none.maxLoan40).toBeGreaterThan(10000);
  });
});

describe('청년·주거 혜택 판정', () => {
  it('만 32세·연봉 4,500만원은 도약계좌·미래적금·월세 공제 모두 대상', () => {
    const badges = youthBenefits(32, 4500);
    expect(badges.map(b => b.key)).toEqual(['doyak', 'mirae', 'rent']);
    expect(badges.every(b => b.eligible)).toBe(true);
    expect(badges[2].detail).toContain('17%');
  });

  it('총급여 5,000만원을 넘으면 미래적금만 빠진다', () => {
    const badges = youthBenefits(30, 6000);
    expect(badges.find(b => b.key === 'doyak')?.eligible).toBe(true);
    expect(badges.find(b => b.key === 'mirae')?.eligible).toBe(false);
    expect(badges.find(b => b.key === 'rent')?.eligible).toBe(true);
    expect(badges.find(b => b.key === 'rent')?.detail).toContain('15%');
  });

  it('나이가 34세를 넘으면 청년 상품은 모두 대상 밖', () => {
    const badges = youthBenefits(36, 3000);
    expect(badges.find(b => b.key === 'doyak')?.eligible).toBe(false);
    expect(badges.find(b => b.key === 'mirae')?.eligible).toBe(false);
    expect(badges.find(b => b.key === 'doyak')?.detail).toContain('초과');
  });

  it('소득 상한 경계값은 대상에 포함된다', () => {
    expect(youthBenefits(25, DOYAK_SALARY_MAX).find(b => b.key === 'doyak')?.eligible).toBe(true);
    expect(youthBenefits(25, MIRAE_SALARY_MAX).find(b => b.key === 'mirae')?.eligible).toBe(true);
    expect(youthBenefits(25, MIRAE_SALARY_MAX + 1).find(b => b.key === 'mirae')?.eligible).toBe(false);
  });

  it('월세 세액공제는 총급여 8,000만원까지 — 넘으면 조건 밖', () => {
    // 조세특례제한법 제95조의2(2026년 시행분): 총급여 8,000만원 이하
    expect(RENT_CREDIT_SALARY_MAX).toBe(8000);
    expect(youthBenefits(40, RENT_CREDIT_SALARY_MAX).find(b => b.key === 'rent')?.eligible).toBe(true);
    const over = youthBenefits(40, RENT_CREDIT_SALARY_MAX + 1).find(b => b.key === 'rent');
    expect(over?.eligible).toBe(false);
    expect(over?.detail).toContain('8,000만원 초과');
  });

  it('월세 세액공제율은 총급여 5,500만원까지 17%, 그 위는 15%', () => {
    const rateAt = (salary: number) =>
      youthBenefits(40, salary).find(b => b.key === 'rent')?.detail ?? '';
    expect(rateAt(RENT_CREDIT_17_MAX)).toContain('17%');
    expect(rateAt(RENT_CREDIT_17_MAX + 1)).toContain('15%');
  });

  it('전세 배수는 보증금 ÷ 연봉', () => {
    expect(jeonseBurden(12000, 4000)).toBeCloseTo(3, 6);
    expect(jeonseBurden(12000, 0)).toBe(0);
  });
});

describe('건강 지표', () => {
  it('BMI 와 판정이 BMI 계산기와 같다', () => {
    const b = bmiSummary(170, 70);
    expect(b.bmi).toBeCloseTo(24.22, 2);
    expect(b.category).toBe('과체중'); // 아시아태평양 기준 23 이상
    expect(b.normalRange).toEqual([53.5, 66.2]);
    expect(b.standard).toBe(63);
  });

  it('경계값 판정 — 18.5 미만 저체중, 23 이상 과체중, 25 이상 비만', () => {
    const at = (bmi: number) => {
      // 170cm 기준으로 원하는 BMI 가 나오는 체중을 역산
      const weight = bmi * 1.7 * 1.7;
      return bmiSummary(170, weight).category;
    };
    expect(at(18.4)).toBe('저체중');
    expect(at(18.6)).toBe('정상');
    expect(at(22.9)).toBe('정상');
    expect(at(23.1)).toBe('과체중');
    expect(at(25.1)).toBe('비만 1단계');
    expect(at(31)).toBe('비만 2단계');
    expect(at(36)).toBe('고도비만');
  });

  it('키나 몸무게가 0이면 계산하지 않는다', () => {
    expect(bmiSummary(0, 70).bmi).toBe(0);
    expect(bmiSummary(170, 0).category).toBe('-');
  });

  it('물 섭취량은 체중 × 30ml × 1.2배', () => {
    const w = waterIntake(70);
    expect(w.ml).toBe(2520);
    expect(w.cups).toBe(13);
    expect(w.bottles).toBe(5);
  });

  it('기초대사량은 Mifflin-St Jeor 공식 그대로', () => {
    expect(bmrSummary('male', 32, 172, 68).bmr).toBe(1600);
    expect(bmrSummary('female', 32, 172, 68).bmr).toBe(1434);
    expect(bmrSummary('male', 32, 172, 68).tdee).toBe(2480);
  });
});

describe('한 줄 요약', () => {
  it('월 실수령액·DSR·BMI 를 모두 담는다', () => {
    const line = summaryLine(HOME_DEFAULTS);
    expect(line).toContain('연봉 4,500만원·1인');
    expect(line).toContain('월 실수령');
    expect(line).toContain('DSR');
    expect(line).toContain('BMI');
    expect(line).not.toContain('NaN');
    expect(line).not.toContain('Infinity');
  });
});

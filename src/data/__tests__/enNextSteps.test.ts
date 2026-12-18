import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { getCalc } from '../calculators';
import { EN_NEXT_STEPS, buildEnNextHref, getEnNextSteps } from '../enNextSteps';

const root = path.resolve(__dirname, '../../..');
const read = (rel: string) => readFileSync(path.join(root, rel), 'utf8');

describe('영문 다음 단계 여정 (enNextSteps)', () => {
  it('모든 계산기(ALL_EN)에 다음 단계가 정의되어 있다', () => {
    const calcPaths = Object.keys(EN_NEXT_STEPS);
    expect(calcPaths.length).toBeGreaterThanOrEqual(40);
    for (const from of calcPaths) {
      const meta = getCalc(from);
      expect(meta, `${from} 는 calculators.ts 에 없음`).toBeTruthy();
      expect(from.startsWith('/en/')).toBe(true);
    }
  });

  it('모든 다음 단계 링크는 실제 영문 도구를 가리킨다', () => {
    for (const [from, steps] of Object.entries(EN_NEXT_STEPS)) {
      expect(steps.length, `${from} 단계 수`).toBeGreaterThanOrEqual(2);
      expect(steps.length, `${from} 단계 수`).toBeLessThanOrEqual(3);
      const seen = new Set<string>();
      for (const step of steps) {
        expect(step.to.startsWith('/en/'), `${from} → ${step.to}`).toBe(true);
        expect(getCalc(step.to), `${from} → ${step.to} 없음`).toBeTruthy();
        expect(step.to, `${from} 자기 자신으로 링크`).not.toBe(from);
        expect(seen.has(step.to), `${from} 중복 ${step.to}`).toBe(false);
        seen.add(step.to);
        expect(step.label.trim().length).toBeGreaterThan(0);
        expect(step.reason.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it('등록되지 않은 경로는 빈 배열', () => {
    expect(getEnNextSteps('/en/does-not-exist')).toEqual([]);
  });

  it('연봉 → 연금 환급: 월 급여(만원)로 나눠 넘긴다', () => {
    const step = EN_NEXT_STEPS['/en/salary'].find(s => s.to === '/en/pension-refund')!;
    expect(buildEnNextHref(step, { salary: 5000, dependents: 1, nontax: false })).toBe(
      '/en/pension-refund?monthlySalary=417',
    );
  });

  it('연봉 → 19% 평탄세 비교: 입력값과 boolean 을 그대로 넘긴다', () => {
    const step = EN_NEXT_STEPS['/en/salary'].find(s => s.to === '/en/tax-comparison')!;
    expect(buildEnNextHref(step, { salary: 6000, dependents: 2, nontax: true })).toBe(
      '/en/tax-comparison?salary=6000&dependents=2&nontax=true',
    );
  });

  it('종합소득세 → 연봉 계산기: 문자열 숫자 grossMan 도 단위 그대로 넘긴다', () => {
    const step = EN_NEXT_STEPS['/en/income-tax'].find(s => s.to === '/en/salary')!;
    expect(buildEnNextHref(step, { grossMan: '5000', dependents: 2, mealAllowance: true })).toBe(
      '/en/salary?salary=5000&dependents=2&nontax=true',
    );
  });

  it('전세/월세 → 이사 비용: 원 단위로 맞춘 보증금·월세를 그대로 넘긴다', () => {
    const step = EN_NEXT_STEPS['/en/rent'].find(s => s.to === '/en/move-in-cost')!;
    expect(buildEnNextHref(step, { depositWon: 10_875_000, monthlyRentWon: 800_000 })).toBe(
      '/en/move-in-cost?deposit=10875000&monthlyRent=800000',
    );
  });

  it('이사 비용 → 전세/월세: 원을 만원으로 되돌리고 mode=toJeonse 를 붙인다', () => {
    const step = EN_NEXT_STEPS['/en/move-in-cost'].find(s => s.to === '/en/rent')!;
    expect(buildEnNextHref(step, { deposit: 10_000_000, monthlyRent: 500_000 })).toBe(
      '/en/rent?wolseDeposit=1000&wolse=50&mode=toJeonse',
    );
  });

  it('고정 쿼리(병원 → 회화 탭)를 붙인다', () => {
    const step = EN_NEXT_STEPS['/en/hospital'].find(s => s.to === '/en/korean-phrases')!;
    expect(buildEnNextHref(step, {})).toBe('/en/korean-phrases?tab=emergency');
  });

  it('params 가 없으면 주소만 반환한다', () => {
    const step = EN_NEXT_STEPS['/en/salary'].find(s => s.to === '/en/tax-comparison')!;
    expect(buildEnNextHref(step)).toBe('/en/tax-comparison');
  });

  it('모든 영문 계산기 페이지에 EnNextSteps(직접 또는 페이지에서)가 있다', () => {
    for (const from of Object.keys(EN_NEXT_STEPS)) {
      const slug = from.replace('/en/', '');
      const page = read(`src/app/en/${slug}/page.tsx`);
      const dir = path.resolve(root, `src/app/en/${slug}`);
      const files = readdirSync(dir) as string[];
      const all = files.filter(f => f.endsWith('.tsx')).map(f => read(`src/app/en/${slug}/${f}`)).join('\n');
      expect(all.includes('EnNextSteps'), `${slug} 에 EnNextSteps 없음`).toBe(true);
      expect(page.includes('KoreaCultureTip'), `${slug} page 에 KoreaCultureTip 없음`).toBe(true);
    }
  });
});

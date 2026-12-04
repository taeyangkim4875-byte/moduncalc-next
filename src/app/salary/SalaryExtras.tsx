'use client';

import { useState } from 'react';
import SliderInput from '@/components/SliderInput';
import CompareSimulator from '@/components/CompareSimulator';
import CompareBox, { type CompareDraft } from '@/components/CompareBox';
import { won, fmtSalary } from '@/utils/format';
import { netPay } from '@/utils/tax';
import { clampNum } from '@/utils/params';

/**
 * 연봉 실수령액 — A(현재) vs B(조정) 시뮬레이터와 비교함.
 *
 * 계산은 utils/tax 의 netPay 하나만 쓴다. 위 결과 카드와 같은 함수라
 * 슬라이더를 0으로 두면 두 숫자가 정확히 일치한다.
 */

function signed(n: number): string {
  const v = Math.round(n);
  if (v === 0) return '0원';
  return `${v > 0 ? '+' : '-'}${won(Math.abs(v))}`;
}

export default function SalaryExtras({
  salary,
  dependents,
  nontax,
}: {
  salary: number;
  dependents: number;
  nontax: boolean;
}) {
  const [delta, setDelta] = useState(0);

  const base = netPay(salary, dependents, nontax);
  const altSalary = Math.round(clampNum(salary + delta, 0, 30000));
  const alt = netPay(altSalary, dependents, nontax);
  const appliedDelta = altSalary - salary;

  const monthlyRows = (net: ReturnType<typeof netPay>): CompareDraft['rows'] => [
    { label: '4대보험(월)', value: won(net.insurance / 12) },
    { label: '소득세+지방세(월)', value: won((net.incomeTax + net.localTax) / 12) },
    { label: '공제 합계(월)', value: won(net.deductMonth) },
    { label: '월 실수령액', value: won(net.netMonth) },
  ];

  const draftOf = (keptSalary: number, net: ReturnType<typeof netPay>): CompareDraft => ({
    key: `salary-${keptSalary}`,
    label: '비교함에 담기',
    title: `연봉 ${fmtSalary(keptSalary)}원`,
    sub: `월 ${won(net.netMonth)}`,
    rows: [{ label: '연봉', value: `${fmtSalary(keptSalary)}원` }, ...monthlyRows(net)],
  });

  const drafts: CompareDraft[] = [
    { ...draftOf(salary, base), key: 'current', label: delta === 0 ? '현재 결과 담기' : '현재 연봉 담기' },
  ];
  if (appliedDelta !== 0) {
    drafts.push({
      ...draftOf(altSalary, alt),
      key: 'alt',
      label: `${appliedDelta > 0 ? '+' : ''}${appliedDelta.toLocaleString()}만 시나리오 담기`,
    });
  }

  return (
    <>
      <CompareSimulator
        title="연봉 변화 시뮬레이터"
        desc="연봉이 오르거나 내리면 월 실수령액이 얼마나 달라지는지 바로 비교해 보세요. 부양가족·비과세 식대 조건은 그대로 둡니다."
        baseLabel="현재 연봉"
        baseValue={`월 ${won(base.netMonth)}`}
        baseSub={`연 ${fmtSalary(salary)}원 · 연 실수령 ${won(base.netYear)}`}
        altLabel={appliedDelta === 0 ? '조정 연봉 (아직 그대로)' : `조정 연봉 (${appliedDelta > 0 ? '+' : ''}${appliedDelta.toLocaleString()}만원)`}
        altValue={`월 ${won(alt.netMonth)}`}
        altSub={`연 ${fmtSalary(altSalary)}원 · 연 실수령 ${won(alt.netYear)}`}
        bars={{ base: base.netMonth, alt: alt.netMonth, label: '월 실수령액' }}
        controls={
          <div>
            <SliderInput
              label="연봉 조정"
              hint={appliedDelta === 0 ? '현재 연봉과 같음' : `${appliedDelta > 0 ? '+' : ''}${appliedDelta.toLocaleString()}만원`}
              value={delta}
              onChange={v => setDelta(v || 0)}
              min={-1000}
              max={2000}
              step={100}
              unit="만원"
              minLabel="-1,000만원"
              maxLabel="+2,000만원"
              trackId="salary.sim.delta"
            />
            <div className="flex flex-wrap gap-2 -mt-1 mb-2">
              {[300, 500, 1000].map(v => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setDelta(v)}
                  className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-extrabold border cursor-pointer transition-colors ${
                    delta === v
                      ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]'
                      : 'bg-white border-[var(--line)] text-[var(--sub)] hover:border-[#C9D0D6]'
                  }`}
                >
                  +{v.toLocaleString()}만원
                </button>
              ))}
            </div>
          </div>
        }
        onReset={() => setDelta(0)}
        metrics={[
          {
            label: '연봉',
            base: `${fmtSalary(salary)}원`,
            alt: `${fmtSalary(altSalary)}원`,
            diff: appliedDelta === 0 ? undefined : signed(appliedDelta * 10000),
            tone: appliedDelta >= 0 ? 'pos' : 'neg',
          },
          {
            label: '4대보험(연)',
            base: won(base.insurance),
            alt: won(alt.insurance),
            diff: signed(alt.insurance - base.insurance),
            tone: alt.insurance > base.insurance ? 'neg' : alt.insurance < base.insurance ? 'pos' : 'muted',
          },
          {
            label: '소득세+지방세(연)',
            base: won(base.incomeTax + base.localTax),
            alt: won(alt.incomeTax + alt.localTax),
            diff: signed((alt.incomeTax + alt.localTax) - (base.incomeTax + base.localTax)),
            tone:
              alt.incomeTax + alt.localTax > base.incomeTax + base.localTax
                ? 'neg'
                : alt.incomeTax + alt.localTax < base.incomeTax + base.localTax
                  ? 'pos'
                  : 'muted',
          },
          {
            label: '연 실수령액',
            base: won(base.netYear),
            alt: won(alt.netYear),
            diff: signed(alt.netYear - base.netYear),
            tone: alt.netYear >= base.netYear ? 'pos' : 'neg',
          },
        ]}
        note="국민연금 상한(기준소득월액 659만원)에 걸리면 연봉이 더 올라도 국민연금은 늘지 않습니다. 그래서 고연봉 구간에서는 증가폭이 조금 달라집니다."
      />

      <CompareBox calcId="salary" drafts={drafts} />
    </>
  );
}

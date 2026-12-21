'use client';

import { useState } from 'react';
import SliderInput from '@/components/SliderInput';
import CompareSimulator from '@/components/CompareSimulator';
import CompareBox, { type CompareDraft } from '@/components/CompareBox';
import { won } from '@/utils/format';
import { progressiveTax } from '@/utils/tax';
import { clampNum } from '@/utils/params';

/**
 * 종합소득세 — 소득 증감 시뮬레이터와 비교함.
 * 세액은 utils/tax 의 progressiveTax 하나만 쓴다(위 결과 카드와 같은 함수).
 */

function planOf(income: number, deduction: number, dependents: number) {
  const dep = dependents || 1;
  const base = Math.max(0, (income - deduction) * 10000 - dep * 1500000);
  const tax = Math.round(progressiveTax(base));
  const local = Math.round(tax * 0.1);
  const total = tax + local;
  const effectiveRate = income > 0 ? (total / (income * 10000) * 100) : 0;
  return { income, base, tax, local, total, effectiveRate };
}

function signedWon(n: number): string {
  const v = Math.round(n);
  if (v === 0) return '0원';
  return `${v > 0 ? '+' : '-'}${won(Math.abs(v))}`;
}

export default function IncomeTaxExtras({
  income,
  deduction,
  dependents,
}: {
  income: number;
  deduction: number;
  dependents: number;
}) {
  const [delta, setDelta] = useState(0);

  const base = planOf(income, deduction, dependents);
  const altIncome = Math.round(clampNum(income + delta, 0, 100000));
  const alt = planOf(altIncome, deduction, dependents);
  const applied = altIncome - income;

  const rowsOf = (p: ReturnType<typeof planOf>): CompareDraft['rows'] => [
    { label: '총 수입금액', value: `${p.income.toLocaleString()}만원` },
    { label: '과세표준', value: won(p.base) },
    { label: '산출세액', value: won(p.tax) },
    { label: '총 세금(지방세 포함)', value: won(p.total) },
    { label: '실효세율', value: `${p.effectiveRate.toFixed(1)}%` },
  ];

  const drafts: CompareDraft[] = [
    {
      key: 'current',
      label: applied === 0 ? '현재 결과 담기' : '현재 소득 담기',
      title: `소득 ${income.toLocaleString()}만원`,
      sub: `총 세금 ${won(base.total)}`,
      rows: rowsOf(base),
    },
  ];
  if (applied !== 0) {
    drafts.push({
      key: 'alt',
      label: `${applied > 0 ? '+' : ''}${applied.toLocaleString()}만 시나리오 담기`,
      title: `소득 ${altIncome.toLocaleString()}만원`,
      sub: `총 세금 ${won(alt.total)}`,
      rows: rowsOf(alt),
    });
  }

  return (
    <>
      <CompareSimulator
        title="소득 증감 시뮬레이터"
        desc="총 수입금액이 오르거나 줄면 과세표준과 세금이 얼마나 달라지는지 바로 비교합니다. 필요경비·인적공제는 그대로 둡니다."
        baseLabel="현재 소득"
        baseValue={won(base.total)}
        baseSub={`소득 ${income.toLocaleString()}만원 · 실효세율 ${base.effectiveRate.toFixed(1)}%`}
        altLabel={applied === 0 ? '조정 소득 (아직 그대로)' : `조정 소득 (${applied > 0 ? '+' : ''}${applied.toLocaleString()}만원)`}
        altValue={won(alt.total)}
        altSub={`소득 ${altIncome.toLocaleString()}만원 · 실효세율 ${alt.effectiveRate.toFixed(1)}%`}
        bars={{ base: base.total, alt: alt.total, label: '총 세금 (지방세 포함)' }}
        controls={
          <div>
            <SliderInput
              label="총 수입금액 조정"
              hint={applied === 0 ? '현재 소득과 같음' : `${applied > 0 ? '+' : ''}${applied.toLocaleString()}만원`}
              value={delta}
              onChange={v => setDelta(v || 0)}
              min={-2000}
              max={2000}
              step={100}
              unit="만원"
              minLabel="-2,000만원"
              maxLabel="+2,000만원"
              trackId="incomeTax.sim.income"
            />
            <div className="flex flex-wrap gap-2 -mt-1 mb-2">
              {[-500, 500, 1000].map(v => (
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
                  {v > 0 ? '+' : ''}{v.toLocaleString()}만원
                </button>
              ))}
            </div>
          </div>
        }
        onReset={() => setDelta(0)}
        metrics={[
          {
            label: '총 수입금액',
            base: `${income.toLocaleString()}만원`,
            alt: `${altIncome.toLocaleString()}만원`,
            diff: applied === 0 ? undefined : signedWon(applied * 10000),
            tone: applied >= 0 ? 'pos' : 'neg',
          },
          {
            label: '과세표준',
            base: won(base.base),
            alt: won(alt.base),
            diff: signedWon(alt.base - base.base),
            tone: alt.base >= base.base ? 'neg' : 'pos',
          },
          {
            label: '산출세액',
            base: won(base.tax),
            alt: won(alt.tax),
            diff: signedWon(alt.tax - base.tax),
            tone: alt.tax > base.tax ? 'neg' : alt.tax < base.tax ? 'pos' : 'muted',
          },
          {
            label: '총 세금 (지방세 포함)',
            base: won(base.total),
            alt: won(alt.total),
            diff: signedWon(alt.total - base.total),
            tone: alt.total > base.total ? 'neg' : alt.total < base.total ? 'pos' : 'muted',
          },
        ]}
        note="소득이 늘면 누진세율 구간이 바뀌면서 세금이 빠르게 늘 수 있습니다. 실제 신고 세액은 경비·공제·감면에 따라 달라집니다."
      />

      <CompareBox calcId="income-tax" drafts={drafts} />
    </>
  );
}

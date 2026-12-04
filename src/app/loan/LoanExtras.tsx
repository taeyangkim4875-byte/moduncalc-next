'use client';

import { useState } from 'react';
import SliderInput from '@/components/SliderInput';
import CompareSimulator from '@/components/CompareSimulator';
import CompareBox, { type CompareDraft } from '@/components/CompareBox';
import { won } from '@/utils/format';
import { calcLoan } from '@/utils/loan';
import { clampNum } from '@/utils/params';

/**
 * 대출 — 금리 변화 시뮬레이터와 비교함.
 *
 * 상환 계산은 utils/loan 의 calcLoan 하나만 쓴다. 위 결과 카드와 같은 함수라
 * 금리 변화를 0으로 두면 두 숫자가 정확히 일치한다.
 */

function signed(n: number): string {
  const v = Math.round(n);
  if (v === 0) return '0원';
  return `${v > 0 ? '+' : '-'}${won(Math.abs(v))}`;
}

export default function LoanExtras({
  amount,
  rate,
  term,
  grace,
}: {
  amount: number;
  rate: number;
  term: number;
  grace: number;
}) {
  const [rateDelta, setRateDelta] = useState(0);

  const base = calcLoan(amount, rate, term, grace);
  const altRate = Math.round(clampNum(rate + rateDelta, 0, 30) * 10) / 10;
  const alt = calcLoan(amount, altRate, term, grace);
  const appliedDelta = Math.round((altRate - rate) * 10) / 10;

  const rowsOf = (r: number, plan: ReturnType<typeof calcLoan>): CompareDraft['rows'] => [
    { label: '대출금액', value: `${amount.toLocaleString()}만원` },
    { label: '금리', value: `${r}% · ${term}년` },
    { label: '월 납입액(원리금균등)', value: won(plan.eqMonthly) },
    { label: '총 이자(원리금균등)', value: won(plan.eqTotalInterest) },
    { label: '원금균등 총 이자', value: won(plan.prTotalInterest) },
    { label: '총 상환액', value: won(plan.eqTotal) },
  ];

  const drafts: CompareDraft[] = [
    {
      key: 'current',
      label: appliedDelta === 0 ? '현재 조건 담기' : '현재 금리 담기',
      title: `금리 ${rate}%`,
      sub: `월 ${won(base.eqMonthly)}`,
      rows: rowsOf(rate, base),
    },
  ];
  if (appliedDelta !== 0) {
    drafts.push({
      key: 'alt',
      label: `금리 ${appliedDelta > 0 ? '+' : ''}${appliedDelta}%p 담기`,
      title: `금리 ${altRate}%`,
      sub: `월 ${won(alt.eqMonthly)}`,
      rows: rowsOf(altRate, alt),
    });
  }

  return (
    <>
      <CompareSimulator
        title="금리 변화 시뮬레이터"
        desc="대출금액·기간·거치기간은 그대로 두고 금리만 올리거나 내렸을 때 월 납입액과 총 이자가 얼마나 달라지는지 비교합니다."
        baseLabel="현재 금리"
        baseValue={`월 ${won(base.eqMonthly)}`}
        baseSub={`${rate}% · 총 이자 ${won(base.eqTotalInterest)}`}
        altLabel={
          appliedDelta === 0
            ? '바꾼 금리 (아직 그대로)'
            : `금리 ${altRate}% (${appliedDelta > 0 ? '+' : ''}${appliedDelta}%p)`
        }
        altValue={`월 ${won(alt.eqMonthly)}`}
        altSub={`${altRate}% · 총 이자 ${won(alt.eqTotalInterest)}`}
        bars={{ base: base.eqMonthly, alt: alt.eqMonthly, label: '월 납입액(원리금균등)' }}
        controls={
          <div>
            <SliderInput
              label="금리 조정"
              hint={appliedDelta === 0 ? '현재 금리와 같음' : `${appliedDelta > 0 ? '+' : ''}${appliedDelta}%p`}
              value={rateDelta}
              onChange={v => setRateDelta(v || 0)}
              min={-2}
              max={2}
              step={0.1}
              unit="%p"
              minLabel="-2%p"
              maxLabel="+2%p"
              trackId="loan.sim.rate"
            />
            <div className="flex flex-wrap gap-2 -mt-1 mb-2">
              {[-1, -0.5, 0.5, 1].map(v => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setRateDelta(v)}
                  className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-extrabold border cursor-pointer transition-colors ${
                    rateDelta === v
                      ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]'
                      : 'bg-white border-[var(--line)] text-[var(--sub)] hover:border-[#C9D0D6]'
                  }`}
                >
                  {v > 0 ? '+' : '−'}{Math.abs(v)}%p
                </button>
              ))}
            </div>
          </div>
        }
        onReset={() => setRateDelta(0)}
        metrics={[
          {
            label: '금리',
            base: `${rate}%`,
            alt: `${altRate}%`,
            diff: appliedDelta === 0 ? undefined : `${appliedDelta > 0 ? '+' : ''}${appliedDelta}%p`,
            tone: appliedDelta > 0 ? 'neg' : appliedDelta < 0 ? 'pos' : 'muted',
          },
          {
            label: '월 납입액',
            base: won(base.eqMonthly),
            alt: won(alt.eqMonthly),
            diff: signed(alt.eqMonthly - base.eqMonthly),
            tone: alt.eqMonthly > base.eqMonthly ? 'neg' : alt.eqMonthly < base.eqMonthly ? 'pos' : 'muted',
          },
          {
            label: '총 이자',
            base: won(base.eqTotalInterest),
            alt: won(alt.eqTotalInterest),
            diff: signed(alt.eqTotalInterest - base.eqTotalInterest),
            tone:
              alt.eqTotalInterest > base.eqTotalInterest
                ? 'neg'
                : alt.eqTotalInterest < base.eqTotalInterest
                  ? 'pos'
                  : 'muted',
          },
          {
            label: '총 상환액',
            base: won(base.eqTotal),
            alt: won(alt.eqTotal),
            diff: signed(alt.eqTotal - base.eqTotal),
            tone: alt.eqTotal > base.eqTotal ? 'neg' : alt.eqTotal < base.eqTotal ? 'pos' : 'muted',
          },
        ]}
        note="금리는 0.1%p 단위로 반영합니다. 실제 금리에는 우대금리·인상 시점 조건이 붙으므로 참고용으로만 보세요."
      />

      <CompareBox calcId="loan" drafts={drafts} />
    </>
  );
}

'use client';

import { useState } from 'react';
import SliderInput from '@/components/SliderInput';
import CompareSimulator from '@/components/CompareSimulator';
import CompareBox, { type CompareDraft } from '@/components/CompareBox';
import { won } from '@/utils/format';
import { calcLoan, calcExtraRepayment } from '@/utils/loan';
import { clampNum } from '@/utils/params';

/**
 * 대출 — 금리·만기·월 추가상환 시뮬레이터와 비교함.
 *
 * 상환 계산은 utils/loan 의 calcLoan·calcExtraRepayment 만 쓴다. 위 결과 카드와
 * 같은 함수라 슬라이더를 0으로 두면 두 숫자가 정확히 일치한다.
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
  const [termDelta, setTermDelta] = useState(0);
  const [extraMonthly, setExtraMonthly] = useState(0);

  const base = calcLoan(amount, rate, term, grace);
  const altRate = Math.round(clampNum(rate + rateDelta, 0, 30) * 10) / 10;
  const altTerm = Math.round(clampNum(term + termDelta, 1, 50));
  const altBase = calcLoan(amount, altRate, altTerm, grace);
  const extra = calcExtraRepayment(amount, altRate, altTerm, grace, extraMonthly);

  const appliedDelta = Math.round((altRate - rate) * 10) / 10;
  const appliedTerm = altTerm - term;
  const changed = appliedDelta !== 0 || appliedTerm !== 0 || extraMonthly !== 0;

  const altMonthly = altBase.eqMonthly + extraMonthly * 10000;
  const altInterest = extraMonthly > 0 ? extra.newInterest : altBase.eqTotalInterest;
  const altTotal = amount * 10000 + altInterest;

  const rowsOf = (
    r: number, t: number, extraMan: number, plan: ReturnType<typeof calcLoan>, interest: number, total: number,
  ): CompareDraft['rows'] => [
    { label: '대출금액', value: `${amount.toLocaleString()}만원` },
    { label: '금리·기간', value: `${r}% · ${t}년${extraMan > 0 ? ` · 월 추가상환 ${extraMan}만원` : ''}` },
    { label: '월 납입액(원리금균등)', value: won(plan.eqMonthly + extraMan * 10000) },
    { label: '총 이자', value: won(interest) },
    { label: '총 상환액', value: won(total) },
  ];

  const drafts: CompareDraft[] = [
    {
      key: 'current',
      label: appliedDelta === 0 && appliedTerm === 0 && extraMonthly === 0 ? '현재 조건 담기' : '현재 금리 담기',
      title: `금리 ${rate}% · ${term}년`,
      sub: `월 ${won(base.eqMonthly)}`,
      rows: rowsOf(rate, term, 0, base, base.eqTotalInterest, base.eqTotal),
    },
  ];
  if (changed) {
    drafts.push({
      key: 'alt',
      label: '바꾼 조건 담기',
      title: `금리 ${altRate}% · ${altTerm}년`,
      sub: `월 ${won(altMonthly)}`,
      rows: rowsOf(altRate, altTerm, extraMonthly, altBase, altInterest, altTotal),
    });
  }

  const altParts: string[] = [];
  if (appliedDelta !== 0) altParts.push(`금리 ${appliedDelta > 0 ? '+' : ''}${appliedDelta}%p`);
  if (appliedTerm !== 0) altParts.push(`만기 ${appliedTerm > 0 ? '+' : ''}${appliedTerm}년`);
  if (extraMonthly > 0) altParts.push(`월 +${extraMonthly}만원 상환`);

  return (
    <>
      <CompareSimulator
        title="상환 조건 시뮬레이터"
        desc="금리·만기·매달 추가 상환액을 하나씩 바꿔 보면 월 납입액과 총 이자가 얼마나 달라지는지 바로 비교합니다. 대출금액·거치기간은 그대로 둡니다."
        baseLabel="지금 조건"
        baseValue={`월 ${won(base.eqMonthly)}`}
        baseSub={`${rate}% · ${term}년 · 총 이자 ${won(base.eqTotalInterest)}`}
        altLabel={changed ? `바꾼 조건 (${altParts.join(', ')})` : '바꾼 조건 (아직 그대로)'}
        altValue={`월 ${won(altMonthly)}`}
        altSub={`${altRate}% · ${altTerm}년 · 총 이자 ${won(altInterest)}`}
        bars={{ base: base.eqMonthly, alt: altMonthly, label: '월 납입액(원리금균등)' }}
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
            <SliderInput
              label="만기 조정"
              hint={appliedTerm === 0 ? `현재 ${term}년` : `${appliedTerm > 0 ? '+' : ''}${appliedTerm}년 → ${altTerm}년`}
              value={termDelta}
              onChange={v => setTermDelta(v || 0)}
              min={-15}
              max={15}
              step={1}
              unit="년"
              minLabel="-15년"
              maxLabel="+15년"
              trackId="loan.sim.term"
            />
            <SliderInput
              className="mb-2"
              label="월 추가 상환 (원금)"
              hint={extraMonthly === 0 ? '추가 상환 없음' : `매달 원금 ${extraMonthly}만원 더`}
              value={extraMonthly}
              onChange={v => setExtraMonthly(Math.round(Math.min(Math.max(v || 0, 0), 100)))}
              min={0}
              max={100}
              step={5}
              unit="만원"
              minLabel="0"
              maxLabel="+100만원"
              trackId="loan.sim.extra"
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
              <button
                type="button"
                onClick={() => setExtraMonthly(50)}
                className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-extrabold border cursor-pointer transition-colors ${
                  extraMonthly === 50
                    ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]'
                    : 'bg-white border-[var(--line)] text-[var(--sub)] hover:border-[#C9D0D6]'
                }`}
              >
                월 +50만원 상환
              </button>
            </div>
          </div>
        }
        onReset={() => {
          setRateDelta(0);
          setTermDelta(0);
          setExtraMonthly(0);
        }}
        metrics={[
          {
            label: '금리',
            base: `${rate}%`,
            alt: `${altRate}%`,
            diff: appliedDelta === 0 ? undefined : `${appliedDelta > 0 ? '+' : ''}${appliedDelta}%p`,
            tone: appliedDelta > 0 ? 'neg' : appliedDelta < 0 ? 'pos' : 'muted',
          },
          {
            label: '만기',
            base: `${term}년`,
            alt: `${altTerm}년`,
            diff: appliedTerm === 0 ? undefined : `${appliedTerm > 0 ? '+' : ''}${appliedTerm}년`,
            tone: 'muted',
          },
          {
            label: '월 납입액',
            base: won(base.eqMonthly),
            alt: won(altMonthly),
            diff: signed(altMonthly - base.eqMonthly),
            tone: altMonthly > base.eqMonthly ? 'neg' : altMonthly < base.eqMonthly ? 'pos' : 'muted',
          },
          {
            label: '총 이자',
            base: won(base.eqTotalInterest),
            alt: won(altInterest),
            diff: signed(altInterest - base.eqTotalInterest),
            tone: altInterest > base.eqTotalInterest ? 'neg' : altInterest < base.eqTotalInterest ? 'pos' : 'muted',
          },
          {
            label: '총 상환액',
            base: won(base.eqTotal),
            alt: won(altTotal),
            diff: signed(altTotal - base.eqTotal),
            tone: altTotal > base.eqTotal ? 'neg' : altTotal < base.eqTotal ? 'pos' : 'muted',
          },
          ...(extraMonthly > 0
            ? [{
                label: '상환 기간',
                base: `${term}년`,
                alt: `${extra.newMonths}개월`,
                diff: extra.savedMonths > 0 ? `${extra.savedMonths}개월 단축` : undefined,
                tone: 'pos' as const,
              }]
            : []),
        ]}
        note="금리는 0.1%p 단위로 반영합니다. 추가 상환은 거치기간이 끝난 뒤 매달 원금에 더하는 것으로 계산했고, 중도상환수수료는 빼지 않았습니다."
      />

      <CompareBox calcId="loan" drafts={drafts} />
    </>
  );
}

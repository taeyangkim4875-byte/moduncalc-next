'use client';

import { useState } from 'react';
import SliderInput from '@/components/SliderInput';
import CompareSimulator from '@/components/CompareSimulator';
import CompareBox, { type CompareDraft } from '@/components/CompareBox';
import { won, compactWon } from '@/utils/format';
import { calcDsrPlan, type DsrMethod } from '@/utils/dsr';
import { clampNum } from '@/utils/params';

/**
 * DSR — 금리·만기 변화 시뮬레이터와 비교함.
 *
 * 계산은 utils/dsr 의 calcDsrPlan 하나만 쓴다. 위 결과 카드와 같은 함수라
 * 슬라이더를 0으로 두면 두 숫자가 정확히 일치한다.
 */

function fmtLimit(n: number): string {
  if (n <= 0) return '불가';
  return compactWon(n);
}

/** 한도 차이 배지 — 결과 카드의 한도 표기와 같은 단위(억원/만원)로 보여 준다.
 *  예전에는 원 단위 그대로라 '+37,121,633원'처럼 길게 나왔다. */
function signedLimit(n: number): string {
  const v = Math.round(n);
  if (v === 0) return '0원';
  return `${v > 0 ? '+' : '-'}${compactWon(Math.abs(v))}`;
}

function signedPct(n: number): string {
  const v = Math.round(n * 10) / 10;
  if (Math.abs(v) < 0.05) return '0%p';
  return `${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%p`;
}

function signedWon(n: number): string {
  const v = Math.round(n);
  if (v === 0) return '0원';
  return `${v > 0 ? '+' : '-'}${won(Math.abs(v))}`;
}

export default function DsrExtras({
  income,
  existingPayment,
  loanAmount,
  rate,
  term,
  method,
}: {
  income: number;
  existingPayment: number;
  loanAmount: number;
  rate: number;
  term: number;
  method: DsrMethod;
}) {
  const [rateDelta, setRateDelta] = useState(0);
  const [termDelta, setTermDelta] = useState(0);

  const base = calcDsrPlan({ income, existingPayment, loanAmount, rate, term, method });
  const altRate = Math.round(clampNum(rate + rateDelta, 0.1, 30) * 10) / 10;
  const altTerm = Math.round(clampNum(term + termDelta, 5, 40));
  const alt = calcDsrPlan({ income, existingPayment, loanAmount, rate: altRate, term: altTerm, method });
  const appliedRate = Math.round((altRate - rate) * 10) / 10;
  const appliedTerm = altTerm - term;
  const changed = appliedRate !== 0 || appliedTerm !== 0;

  const rowsOf = (p: ReturnType<typeof calcDsrPlan>, r: number, t: number): CompareDraft['rows'] => [
    { label: '연소득', value: `${Math.round(income).toLocaleString()}만원` },
    { label: '신규 대출', value: `${Math.round(loanAmount).toLocaleString()}만원 · ${r}% · ${t}년` },
    { label: '월 상환액', value: won(p.monthlyPayment) },
    { label: 'DSR', value: `${p.dsr.toFixed(1)}%` },
    { label: 'DSR 40% 한도', value: fmtLimit(p.max40) },
  ];

  const drafts: CompareDraft[] = [
    {
      key: 'current',
      label: changed ? '현재 조건 담기' : '현재 결과 담기',
      title: `금리 ${rate}% · ${term}년`,
      sub: `DSR ${base.dsr.toFixed(1)}%`,
      rows: rowsOf(base, rate, term),
    },
  ];
  if (changed) {
    drafts.push({
      key: 'alt',
      label: `바꾼 조건 담기`,
      title: `금리 ${altRate}% · ${altTerm}년`,
      sub: `DSR ${alt.dsr.toFixed(1)}%`,
      rows: rowsOf(alt, altRate, altTerm),
    });
  }

  const altParts: string[] = [];
  if (appliedRate !== 0) altParts.push(`금리 ${appliedRate > 0 ? '+' : ''}${appliedRate}%p`);
  if (appliedTerm !== 0) altParts.push(`만기 ${appliedTerm > 0 ? '+' : ''}${appliedTerm}년`);

  return (
    <>
      <CompareSimulator
        title="DSR 변화 시뮬레이터"
        desc="금리나 대출 기간이 바뀌면 DSR과 대출 한도가 얼마나 달라지는지 바로 비교합니다. 소득·기존 대출·신규 대출액은 그대로 둡니다."
        baseLabel="지금 조건"
        baseValue={`DSR ${base.dsr.toFixed(1)}%`}
        baseSub={`월 ${won(base.monthlyPayment)} · ${method === 'equal' ? '원리금균등' : '원금균등'}`}
        altLabel={changed ? `바꾼 조건 (${altParts.join(', ')})` : '바꾼 조건 (아직 그대로)'}
        altValue={`DSR ${alt.dsr.toFixed(1)}%`}
        altSub={`월 ${won(alt.monthlyPayment)} · ${altRate}% · ${altTerm}년`}
        bars={{ base: base.dsr, alt: alt.dsr, label: 'DSR (%)' }}
        controls={
          <div>
            <SliderInput
              label="금리 조정"
              hint={appliedRate === 0 ? '현재 금리와 같음' : `${appliedRate > 0 ? '+' : ''}${appliedRate}%p`}
              value={rateDelta}
              onChange={v => setRateDelta(v || 0)}
              min={-2}
              max={2}
              step={0.25}
              unit="%p"
              minLabel="-2%p"
              maxLabel="+2%p"
              trackId="dsr.sim.rate"
            />
            <SliderInput
              className="mb-2"
              label="대출 기간 조정"
              hint={appliedTerm === 0 ? `현재 ${term}년` : `${appliedTerm > 0 ? '+' : ''}${appliedTerm}년 → ${altTerm}년`}
              value={termDelta}
              onChange={v => setTermDelta(v || 0)}
              min={-15}
              max={10}
              step={1}
              unit="년"
              minLabel="-15년"
              maxLabel="+10년"
              trackId="dsr.sim.term"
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
              {[5, 10].map(v => (
                <button
                  key={`t${v}`}
                  type="button"
                  onClick={() => setTermDelta(v)}
                  className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-extrabold border cursor-pointer transition-colors ${
                    termDelta === v
                      ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]'
                      : 'bg-white border-[var(--line)] text-[var(--sub)] hover:border-[#C9D0D6]'
                  }`}
                >
                  만기 +{v}년
                </button>
              ))}
            </div>
          </div>
        }
        onReset={() => {
          setRateDelta(0);
          setTermDelta(0);
        }}
        metrics={[
          {
            label: '월 상환액',
            base: won(base.monthlyPayment),
            alt: won(alt.monthlyPayment),
            diff: signedWon(alt.monthlyPayment - base.monthlyPayment),
            tone: alt.monthlyPayment > base.monthlyPayment ? 'neg' : alt.monthlyPayment < base.monthlyPayment ? 'pos' : 'muted',
          },
          {
            label: 'DSR',
            base: `${base.dsr.toFixed(1)}%`,
            alt: `${alt.dsr.toFixed(1)}%`,
            diff: signedPct(alt.dsr - base.dsr),
            tone: alt.dsr > base.dsr ? 'neg' : alt.dsr < base.dsr ? 'pos' : 'muted',
          },
          {
            label: 'DSR 40% 한도',
            base: fmtLimit(base.max40),
            alt: fmtLimit(alt.max40),
            diff: changed ? signedLimit(alt.max40 - base.max40) : undefined,
            tone: alt.max40 > base.max40 ? 'pos' : alt.max40 < base.max40 ? 'neg' : 'muted',
          },
        ]}
        note="만기를 늘리면 월 상환액과 DSR은 내려가지만 총 이자는 늘어납니다. 실제 심사에서는 스트레스 금리와 은행별 산정 방식이 더해질 수 있습니다."
      />

      <CompareBox calcId="dsr" drafts={drafts} />
    </>
  );
}

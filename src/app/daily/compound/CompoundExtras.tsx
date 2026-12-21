'use client';

import { useState } from 'react';
import SliderInput from '@/components/SliderInput';
import CompareSimulator from '@/components/CompareSimulator';
import CompareBox, { type CompareDraft } from '@/components/CompareBox';
import { calcCompoundPlan } from '@/utils/savings';

/**
 * 복리 — 기간·수익률·월 적립액 시뮬레이터와 비교함.
 * 계산은 utils/savings 의 calcCompoundPlan 하나만 쓴다(위 결과 카드와 같은 함수).
 */

const fmtW = (n: number): string => {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}억원`;
  return `${Math.round(n).toLocaleString()}만원`;
};

function signedMan(n: number): string {
  const v = Math.round(n);
  if (v === 0) return '0만원';
  return `${v > 0 ? '+' : '-'}${fmtW(Math.abs(v))}`;
}

export default function CompoundExtras({
  principal,
  monthly,
  rate,
  years,
}: {
  principal: number;
  monthly: number;
  rate: number;
  years: number;
}) {
  const [altYears, setAltYears] = useState(years);
  const [altRate, setAltRate] = useState(rate);
  const [altMonthly, setAltMonthly] = useState(monthly);

  const base = calcCompoundPlan({ principalMan: principal, monthlyMan: monthly, ratePct: rate, years });
  const altYearsSafe = Math.max(1, Math.round(altYears || 1));
  const altRateSafe = Math.max(0.1, Math.round((altRate || 0) * 10) / 10);
  const altMonthlySafe = Math.max(0, Math.round(altMonthly || 0));
  const alt = calcCompoundPlan({
    principalMan: principal,
    monthlyMan: altMonthlySafe,
    ratePct: altRateSafe,
    years: altYearsSafe,
  });

  const changed = altYearsSafe !== years || altRateSafe !== rate || altMonthlySafe !== monthly;

  const rowsOf = (p: ReturnType<typeof calcCompoundPlan>, y: number, r: number, m: number): CompareDraft['rows'] => [
    { label: '조건', value: `${y}년 · 연 ${r}% · 월 ${m}만원` },
    { label: '총 투자 원금', value: fmtW(p.invested / 10000) },
    { label: '총 수익', value: fmtW(p.profit / 10000) },
    { label: '복리 최종 금액', value: fmtW(p.compoundTotal / 10000) },
  ];

  const drafts: CompareDraft[] = [
    {
      key: 'current',
      label: changed ? '현재 조건 담기' : '현재 결과 담기',
      title: `${years}년 · 연 ${rate}%`,
      sub: `최종 ${fmtW(base.compoundTotal / 10000)}`,
      rows: rowsOf(base, years, rate, monthly),
    },
  ];
  if (changed) {
    drafts.push({
      key: 'alt',
      label: '바꾼 조건 담기',
      title: `${altYearsSafe}년 · 연 ${altRateSafe}%`,
      sub: `최종 ${fmtW(alt.compoundTotal / 10000)}`,
      rows: rowsOf(alt, altYearsSafe, altRateSafe, altMonthlySafe),
    });
  }

  const altParts: string[] = [];
  if (altYearsSafe !== years) altParts.push(`${altYearsSafe}년`);
  if (altRateSafe !== rate) altParts.push(`연 ${altRateSafe}%`);
  if (altMonthlySafe !== monthly) altParts.push(`월 ${altMonthlySafe}만원`);

  return (
    <>
      <CompareSimulator
        title="복리 조건 바꿔 보기"
        desc="기간·수익률·월 적립액을 하나씩 움직여 보면 최종 금액이 얼마나 달라지는지 바로 비교합니다. 초기 원금은 그대로 둡니다."
        baseLabel="지금 조건"
        baseValue={fmtW(base.compoundTotal / 10000)}
        baseSub={`${years}년 · 연 ${rate}% · 월 ${monthly}만원`}
        altLabel={changed ? `바꾼 조건 (${altParts.join(' · ')})` : '바꾼 조건 (아직 그대로)'}
        altValue={fmtW(alt.compoundTotal / 10000)}
        altSub={`총 수익 ${fmtW(alt.profit / 10000)}`}
        bars={{ base: base.compoundTotal, alt: alt.compoundTotal, label: '복리 최종 금액' }}
        controls={
          <div>
            <SliderInput
              label="투자 기간 조정"
              hint={altYearsSafe === years ? `현재 ${years}년` : `${altYearsSafe}년`}
              value={altYears}
              onChange={v => setAltYears(Math.round(Math.min(Math.max(v || 1, 1), 40)))}
              min={1}
              max={40}
              step={1}
              unit="년"
              minLabel="1년"
              maxLabel="40년"
              trackId="compound.sim.years"
            />
            <SliderInput
              label="연 수익률 조정"
              hint={altRateSafe === rate ? `현재 ${rate}%` : `연 ${altRateSafe}%`}
              value={altRate}
              onChange={v => setAltRate(Math.min(Math.max(v || 0, 0.1), 20))}
              min={0.5}
              max={15}
              step={0.5}
              unit="%"
              minLabel="0.5%"
              maxLabel="15%"
              trackId="compound.sim.rate"
            />
            <SliderInput
              className="mb-2"
              label="월 적립액 조정"
              hint={altMonthlySafe === monthly ? `현재 ${monthly}만원` : `월 ${altMonthlySafe}만원`}
              value={altMonthly}
              onChange={v => setAltMonthly(Math.round(Math.min(Math.max(v || 0, 0), 300)))}
              min={0}
              max={300}
              step={10}
              unit="만원"
              minLabel="0"
              maxLabel="300만원"
              trackId="compound.sim.monthly"
            />
            <div className="flex flex-wrap gap-2 -mt-1 mb-2">
              {[5, 10, 20].map(v => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setAltYears(v)}
                  className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-extrabold border cursor-pointer transition-colors ${
                    altYearsSafe === v
                      ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]'
                      : 'bg-white border-[var(--line)] text-[var(--sub)] hover:border-[#C9D0D6]'
                  }`}
                >
                  {v}년
                </button>
              ))}
            </div>
          </div>
        }
        onReset={() => {
          setAltYears(years);
          setAltRate(rate);
          setAltMonthly(monthly);
        }}
        metrics={[
          {
            label: '복리 최종 금액',
            base: fmtW(base.compoundTotal / 10000),
            alt: fmtW(alt.compoundTotal / 10000),
            diff: signedMan((alt.compoundTotal - base.compoundTotal) / 10000),
            tone: alt.compoundTotal > base.compoundTotal ? 'pos' : alt.compoundTotal < base.compoundTotal ? 'neg' : 'muted',
          },
          {
            label: '총 투자 원금',
            base: fmtW(base.invested / 10000),
            alt: fmtW(alt.invested / 10000),
            diff: signedMan((alt.invested - base.invested) / 10000),
            tone: alt.invested > base.invested ? 'neg' : alt.invested < base.invested ? 'pos' : 'muted',
          },
          {
            label: '총 수익',
            base: fmtW(base.profit / 10000),
            alt: fmtW(alt.profit / 10000),
            diff: signedMan((alt.profit - base.profit) / 10000),
            tone: alt.profit > base.profit ? 'pos' : alt.profit < base.profit ? 'neg' : 'muted',
          },
          {
            label: '복리 효과 (단리 대비)',
            base: fmtW((base.compoundTotal - base.simpleTotal) / 10000),
            alt: fmtW((alt.compoundTotal - alt.simpleTotal) / 10000),
            diff: signedMan(((alt.compoundTotal - alt.simpleTotal) - (base.compoundTotal - base.simpleTotal)) / 10000),
            tone: 'muted',
          },
        ]}
        note="세전·수수료 전 금액입니다. 실제로는 이자·배당에 15.4% 세금이 붙고, 물가 상승률만큼 실질 가치는 줄어듭니다."
      />

      <CompareBox calcId="compound" drafts={drafts} />
    </>
  );
}

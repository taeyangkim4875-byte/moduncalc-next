'use client';

import { useState } from 'react';
import SliderInput from '@/components/SliderInput';
import CompareSimulator from '@/components/CompareSimulator';
import CompareBox, { type CompareDraft } from '@/components/CompareBox';
import { won } from '@/utils/format';
import { calcMiraePlan } from '@/utils/savings';

/**
 * 청년미래적금 — 월 납입액 시뮬레이터와 비교함.
 * 계산은 utils/savings 의 calcMiraePlan 하나만 쓴다(위 결과 카드와 같은 함수).
 */

function signedWon(n: number): string {
  const v = Math.round(n);
  if (v === 0) return '0원';
  return `${v > 0 ? '+' : '-'}${won(Math.abs(v))}`;
}

export default function MiraeExtras({
  pay,
  salary,
  size,
  houseIncome,
  dual,
  totalRate,
  bankName,
}: {
  pay: number;
  salary: number;
  size: number;
  houseIncome: number;
  dual: boolean;
  totalRate: number;
  bankName: string;
}) {
  const [altPay, setAltPay] = useState(pay);

  const input = { salary, size, houseIncome, dual, totalRate };
  const base = calcMiraePlan({ ...input, pay });
  const alt = calcMiraePlan({ ...input, pay: altPay });
  if (!base.ok || !alt.ok) return null;

  const changed = altPay !== pay;

  const rowsOf = (p: ReturnType<typeof calcMiraePlan>, payMan: number): CompareDraft['rows'] => [
    { label: '월 납입액', value: `${payMan}만원 · 연 ${totalRate.toFixed(1)}%` },
    { label: '납입 원금', value: won(p.principal) },
    { label: '정부 기여금', value: won(p.contrib) },
    { label: '이자 (비과세)', value: won(p.interest) },
    { label: '만기 수령액', value: won(p.total) },
  ];

  const drafts: CompareDraft[] = [
    {
      key: 'current',
      label: changed ? '현재 조건 담기' : '현재 결과 담기',
      title: `월 ${pay}만원 · ${bankName}`,
      sub: `만기 ${won(base.total)}`,
      rows: rowsOf(base, pay),
    },
  ];
  if (changed) {
    drafts.push({
      key: 'alt',
      label: '바꾼 조건 담기',
      title: `월 ${altPay}만원 · ${bankName}`,
      sub: `만기 ${won(alt.total)}`,
      rows: rowsOf(alt, altPay),
    });
  }

  return (
    <>
      <CompareSimulator
        title="납입액 시뮬레이터"
        desc="매달 납입액을 바꿔 보면 3년 만기 수령액과 정부 기여금이 얼마나 달라지는지 바로 비교합니다. 은행 우대금리와 소득 구간은 그대로 둡니다."
        baseLabel="현재 조건"
        baseValue={won(base.total)}
        baseSub={`월 ${pay}만원 · ${base.type}`}
        altLabel={changed ? `바꾼 조건 (월 ${altPay}만원)` : '바꾼 조건 (아직 그대로)'}
        altValue={won(alt.total)}
        altSub={`납입 원금 ${won(alt.principal)}`}
        bars={{ base: base.total, alt: alt.total, label: '만기 수령액' }}
        controls={
          <div>
            <SliderInput
              label="월 납입액 조정"
              hint={altPay === pay ? `현재 ${pay}만원` : `${altPay}만원`}
              value={altPay}
              onChange={v => setAltPay(Math.round(Math.min(Math.max(v || 0, 0), 50)))}
              min={0}
              max={50}
              step={1}
              unit="만원"
              minLabel="0"
              maxLabel="50만원"
              trackId="mirae.sim.pay"
            />
            <div className="flex flex-wrap gap-2 -mt-1 mb-2">
              {[20, 30, 50].map(v => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setAltPay(v)}
                  className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-extrabold border cursor-pointer transition-colors ${
                    altPay === v
                      ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]'
                      : 'bg-white border-[var(--line)] text-[var(--sub)] hover:border-[#C9D0D6]'
                  }`}
                >
                  월 {v}만원
                </button>
              ))}
            </div>
          </div>
        }
        onReset={() => setAltPay(pay)}
        metrics={[
          {
            label: '만기 수령액',
            base: won(base.total),
            alt: won(alt.total),
            diff: signedWon(alt.total - base.total),
            tone: alt.total > base.total ? 'pos' : alt.total < base.total ? 'neg' : 'muted',
          },
          {
            label: '납입 원금',
            base: won(base.principal),
            alt: won(alt.principal),
            diff: signedWon(alt.principal - base.principal),
            tone: alt.principal > base.principal ? 'neg' : alt.principal < base.principal ? 'pos' : 'muted',
          },
          {
            label: '정부 기여금',
            base: won(base.contrib),
            alt: won(alt.contrib),
            diff: signedWon(alt.contrib - base.contrib),
            tone: alt.contrib > base.contrib ? 'pos' : alt.contrib < base.contrib ? 'neg' : 'muted',
          },
          {
            label: '이자 (비과세)',
            base: won(base.interest),
            alt: won(alt.interest),
            diff: signedWon(alt.interest - base.interest),
            tone: alt.interest > base.interest ? 'pos' : alt.interest < base.interest ? 'neg' : 'muted',
          },
        ]}
        note="기여금은 월 납입액 50만원까지만 산정됩니다(우대형 월 최대 6만원·일반형 월 최대 3만원). 그 이상 넣으면 기여금 없이 본인 납입분으로만 쌓입니다."
      />

      <CompareBox calcId="mirae" drafts={drafts} />
    </>
  );
}

'use client';

import { useState } from 'react';
import SliderInput from '@/components/SliderInput';
import CompareSimulator from '@/components/CompareSimulator';
import CompareBox, { type CompareDraft } from '@/components/CompareBox';
import { won } from '@/utils/format';
import { calcDoyakPlan } from '@/utils/savings';

/**
 * 청년도약계좌 — 월 납입액·우대금리 시뮬레이터와 비교함.
 * 계산은 utils/savings 의 calcDoyakPlan 하나만 쓴다(위 결과 카드와 같은 함수).
 */

function signedWon(n: number): string {
  const v = Math.round(n);
  if (v === 0) return '0원';
  return `${v > 0 ? '+' : '-'}${won(Math.abs(v))}`;
}

export default function DoyakExtras({
  pay,
  salary,
  baseRate,
  varRate,
  dohyakBonus,
  bonusStart,
}: {
  pay: number;
  salary: number;
  baseRate: number;
  varRate: number;
  dohyakBonus: number;
  bonusStart: number;
}) {
  const [altPay, setAltPay] = useState(pay);
  const [altBonus, setAltBonus] = useState(dohyakBonus);

  const base = calcDoyakPlan({ pay, salary, baseRate, varRate, dohyakBonus, bonusStart });
  const alt = calcDoyakPlan({ pay: altPay, salary, baseRate, varRate, dohyakBonus: altBonus, bonusStart });
  if (!base.ok || !alt.ok) return null;

  const changed = altPay !== pay || altBonus !== dohyakBonus;

  const rowsOf = (p: ReturnType<typeof calcDoyakPlan>, payMan: number, bonus: number): CompareDraft['rows'] => [
    { label: '월 납입액', value: `${payMan}만원 · 우대 ${bonus}%p` },
    { label: '납입 원금', value: won(p.principal) },
    { label: '정부 기여금', value: won(p.contrib) },
    { label: '이자 (비과세)', value: won(p.interest) },
    { label: '만기 수령액', value: won(p.total) },
  ];

  const drafts: CompareDraft[] = [
    {
      key: 'current',
      label: changed ? '현재 조건 담기' : '현재 결과 담기',
      title: `월 ${pay}만원 · 우대 ${dohyakBonus}%p`,
      sub: `만기 ${won(base.total)}`,
      rows: rowsOf(base, pay, dohyakBonus),
    },
  ];
  if (changed) {
    drafts.push({
      key: 'alt',
      label: '바꾼 조건 담기',
      title: `월 ${altPay}만원 · 우대 ${altBonus}%p`,
      sub: `만기 ${won(alt.total)}`,
      rows: rowsOf(alt, altPay, altBonus),
    });
  }

  return (
    <>
      <CompareSimulator
        title="납입액·우대금리 시뮬레이터"
        desc="매달 넣는 금액과 우대금리를 바꿔 보면 5년 만기 수령액이 얼마나 달라지는지 바로 비교합니다."
        baseLabel="현재 조건"
        baseValue={won(base.total)}
        baseSub={`월 ${pay}만원 · 우대 ${dohyakBonus}%p`}
        altLabel={changed ? `바꾼 조건 (월 ${altPay}만원 · 우대 ${altBonus}%p)` : '바꾼 조건 (아직 그대로)'}
        altValue={won(alt.total)}
        altSub={`납입 원금 ${won(alt.principal)}`}
        bars={{ base: base.total, alt: alt.total, label: '만기 수령액' }}
        controls={
          <div>
            <SliderInput
              label="월 납입액 조정"
              hint={altPay === pay ? `현재 ${pay}만원` : `${altPay}만원`}
              value={altPay}
              onChange={v => setAltPay(Math.round(Math.min(Math.max(v || 0, 0), 70)))}
              min={0}
              max={70}
              step={1}
              unit="만원"
              minLabel="0"
              maxLabel="70만원"
              trackId="doyak.sim.pay"
            />
            <SliderInput
              className="mb-2"
              label="은행 우대금리 조정"
              hint={altBonus === dohyakBonus ? `현재 ${dohyakBonus}%p` : `${altBonus}%p`}
              value={altBonus}
              onChange={v => setAltBonus(Math.round(Math.min(Math.max(v || 0, 0), 1.5) * 10) / 10)}
              min={0}
              max={1.5}
              step={0.5}
              unit="%p"
              minLabel="0"
              maxLabel="1.5%p"
              trackId="doyak.sim.bonus"
            />
            <div className="flex flex-wrap gap-2 -mt-1 mb-2">
              {[30, 50, 70].map(v => (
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
        onReset={() => {
          setAltPay(pay);
          setAltBonus(dohyakBonus);
        }}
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
        note="정부 기여금은 총급여 구간별 월 한도(최대 70만원 납입 기준)가 있어, 납입액을 그 이상 늘려도 기여금은 더 붙지 않습니다."
      />

      <CompareBox calcId="doyak" drafts={drafts} />
    </>
  );
}

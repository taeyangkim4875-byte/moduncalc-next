'use client';

import { useState } from 'react';
import SliderInput from '@/components/SliderInput';
import CompareSimulator from '@/components/CompareSimulator';
import CompareBox, { type CompareDraft } from '@/components/CompareBox';
import { won } from '@/utils/format';
import { addMonthsToDate, calcSeverance, daysBetween } from '@/utils/severance';
import { clampNum } from '@/utils/params';

/**
 * 퇴직금 — 월급·근속 변화 시뮬레이터와 비교함.
 *
 * 계산은 utils/severance 의 calcSeverance 하나만 쓴다. 위 결과 카드와 같은 함수라
 * 슬라이더를 0으로 두면 두 숫자가 정확히 일치한다.
 * 근속 연장은 퇴사일을 그만큼 미루는 것으로 보고, 재직일수를 다시 센다.
 */

function signed(n: number): string {
  const v = Math.round(n);
  if (v === 0) return '0원';
  return `${v > 0 ? '+' : '-'}${won(Math.abs(v))}`;
}

export default function SeveranceExtras({
  startDate,
  endDate,
  wage,
  bonus,
  annualLeave,
}: {
  startDate: string;
  endDate: string;
  wage: number;
  bonus: number;
  annualLeave: number;
}) {
  const [wageDelta, setWageDelta] = useState(0);
  const [extraMonths, setExtraMonths] = useState(0);

  const baseDays = daysBetween(startDate, endDate);
  if (baseDays <= 0) return null;

  const altWage = Math.round(clampNum(wage + wageDelta, 0, 10000));
  const altEnd = addMonthsToDate(endDate, extraMonths);
  const altDays = Math.max(0, baseDays + daysBetween(endDate, altEnd));

  const base = calcSeverance(baseDays, wage, bonus, annualLeave);
  const alt = calcSeverance(altDays, altWage, bonus, annualLeave);
  const changed = altWage !== wage || altDays !== baseDays;

  const rowsOf = (r: ReturnType<typeof calcSeverance>, keptWage: number): CompareDraft['rows'] => [
    { label: '월평균 임금', value: `${keptWage.toLocaleString()}만원` },
    { label: '재직일수', value: `${r.days.toLocaleString()}일` },
    { label: '1일 평균임금', value: won(r.dailyAvg) },
    { label: '예상 퇴직금', value: won(r.severance) },
  ];

  const drafts: CompareDraft[] = [
    {
      key: 'current',
      label: changed ? '현재 조건 담기' : '현재 결과 담기',
      title: `월 ${wage.toLocaleString()}만원`,
      sub: `재직 ${base.days.toLocaleString()}일`,
      rows: rowsOf(base, wage),
    },
  ];
  if (changed) {
    drafts.push({
      key: 'alt',
      label: '바꾼 조건 담기',
      title: `월 ${altWage.toLocaleString()}만원`,
      sub: `재직 ${alt.days.toLocaleString()}일`,
      rows: rowsOf(alt, altWage),
    });
  }

  const altLabelParts: string[] = [];
  if (altWage !== wage) altLabelParts.push(`월급 ${altWage - wage > 0 ? '+' : ''}${(altWage - wage).toLocaleString()}만`);
  if (altDays !== baseDays) altLabelParts.push(`근속 ${extraMonths > 0 ? '+' : ''}${extraMonths}개월`);

  return (
    <>
      <CompareSimulator
        title="퇴직금 변화 시뮬레이터"
        desc="월급이 오르거나, 퇴사일이 미뤄져 근속이 늘면 퇴직금이 얼마나 달라지는지 비교합니다. 상여금·연차수당은 그대로 둡니다."
        baseLabel="지금 조건"
        baseValue={won(base.severance)}
        baseSub={`월 ${wage.toLocaleString()}만원 · 재직 ${base.days.toLocaleString()}일`}
        altLabel={changed ? `바꾼 조건 (${altLabelParts.join(', ')})` : '바꾼 조건 (아직 그대로)'}
        altValue={won(alt.severance)}
        altSub={`월 ${altWage.toLocaleString()}만원 · 재직 ${alt.days.toLocaleString()}일`}
        bars={{ base: base.severance, alt: alt.severance, label: '예상 퇴직금' }}
        controls={
          <div>
            <SliderInput
              label="월평균 임금 조정"
              hint={`${wageDelta === 0 ? '현재와 같음' : `${wageDelta > 0 ? '+' : ''}${wageDelta.toLocaleString()}만원`}`}
              value={wageDelta}
              onChange={v => setWageDelta(v || 0)}
              min={-100}
              max={200}
              step={10}
              unit="만원"
              minLabel="-100만원"
              maxLabel="+200만원"
              trackId="severance.sim.wage"
            />
            <SliderInput
              label="근속 연장 (퇴사일 미루기)"
              hint={extraMonths === 0 ? '지금 퇴사일 그대로' : `+${extraMonths}개월`}
              value={extraMonths}
              onChange={v => setExtraMonths(v || 0)}
              min={0}
              max={36}
              step={1}
              unit="개월"
              minLabel="0개월"
              maxLabel="+36개월"
              trackId="severance.sim.months"
            />
            <div className="flex flex-wrap gap-2 -mt-1 mb-2">
              {[50, 100].map(v => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setWageDelta(v)}
                  className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-extrabold border cursor-pointer transition-colors ${
                    wageDelta === v
                      ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]'
                      : 'bg-white border-[var(--line)] text-[var(--sub)] hover:border-[#C9D0D6]'
                  }`}
                >
                  월급 +{v}만원
                </button>
              ))}
              <button
                type="button"
                onClick={() => setExtraMonths(12)}
                className={`py-1.5 px-2.5 rounded-lg text-[11.5px] font-extrabold border cursor-pointer transition-colors ${
                  extraMonths === 12
                    ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]'
                    : 'bg-white border-[var(--line)] text-[var(--sub)] hover:border-[#C9D0D6]'
                }`}
              >
                1년 더 근무
              </button>
            </div>
          </div>
        }
        onReset={() => {
          setWageDelta(0);
          setExtraMonths(0);
        }}
        metrics={[
          {
            label: '월평균 임금',
            base: `${wage.toLocaleString()}만원`,
            alt: `${altWage.toLocaleString()}만원`,
            diff: altWage === wage ? undefined : signed((altWage - wage) * 10000),
            tone: altWage >= wage ? 'pos' : 'neg',
          },
          {
            label: '재직일수',
            base: `${base.days.toLocaleString()}일`,
            alt: `${alt.days.toLocaleString()}일`,
            diff:
              altDays === baseDays
                ? undefined
                : `${altDays - baseDays > 0 ? '+' : ''}${(altDays - baseDays).toLocaleString()}일`,
            tone: altDays >= baseDays ? 'pos' : 'neg',
          },
          {
            label: '1일 평균임금',
            base: won(base.dailyAvg),
            alt: won(alt.dailyAvg),
            diff: signed(alt.dailyAvg - base.dailyAvg),
            tone: alt.dailyAvg >= base.dailyAvg ? 'pos' : 'neg',
          },
          {
            label: '예상 퇴직금',
            base: won(base.severance),
            alt: won(alt.severance),
            diff: signed(alt.severance - base.severance),
            tone: alt.severance >= base.severance ? 'pos' : 'neg',
          },
        ]}
        note={
          alt.years < 1
            ? '1년 미만 근무면 법정 퇴직금이 발생하지 않습니다. 회사 규정에 따라 지급하는 곳도 있으니 취업규칙을 확인하세요.'
            : '퇴직금 = 1일 평균임금 × 30일 × (재직일수 ÷ 365). 근속 연장은 퇴사일을 그만큼 미루는 것으로 계산했고, 상여·연차수당은 그대로 두었습니다.'
        }
      />

      <CompareBox calcId="severance" drafts={drafts} />
    </>
  );
}

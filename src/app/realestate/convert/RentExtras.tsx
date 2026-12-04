'use client';

import { useState } from 'react';
import SliderInput from '@/components/SliderInput';
import CompareSimulator from '@/components/CompareSimulator';
import CompareBox, { type CompareDraft } from '@/components/CompareBox';
import { won } from '@/utils/format';
import { clampNum } from '@/utils/params';

/**
 * 전월세 전환 — 전세 vs 보증금+월세 2년 총주거비 비교와 비교함.
 *
 * 전세는 보증금을 묶어 두는 비용(기회비용)만, 월세는 실제로 나가는 월세 + 보증금
 * 기회비용으로 본다. 두 쪽 모두 이 페이지의 전환율을 자본비용(연 %)으로 쓰기 때문에
 * 전환율을 그대로 넣으면 두 값이 같아지고, 그 값이 곧 손익분기 월세가 된다.
 * 관리비·이사비·대출 조건은 빼고 비교한다.
 */

function signed(n: number): string {
  const v = Math.round(n);
  if (v === 0) return '0원';
  return `${v > 0 ? '+' : '-'}${won(Math.abs(v))}`;
}

export default function RentExtras({
  dir,
  jeonse,
  deposit,
  rent,
  rate,
}: {
  dir: 'j2m' | 'm2j';
  jeonse: number;
  deposit: number;
  rent: number;
  rate: number;
}) {
  /* 월세→전세 모드에서는 입력한 월세를 그대로 전세로 환산한 값이 기준이 된다. */
  const rateRatio = rate > 0 ? rate / 100 : 0;
  const jeonseEq = Math.round(
    dir === 'j2m' ? jeonse : deposit + (rateRatio > 0 ? (rent * 12) / rateRatio : 0),
  );
  const breakEvenRent = Math.max(0, Math.round((jeonseEq - deposit) * rateRatio / 12));
  const standardRent = dir === 'j2m' ? breakEvenRent : Math.max(0, Math.round(rent));

  const [cmpRent, setCmpRent] = useState(standardRent);
  const appliedRent = Math.round(clampNum(cmpRent, 0, 5000));

  // 2년 기준, 단위 만원
  const jeonseCost = jeonseEq * rateRatio * 2;
  const depositCost = deposit * rateRatio * 2;
  const monthlyCost = appliedRent * 24;
  const rentCost = monthlyCost + depositCost;
  const gap = rentCost - jeonseCost;

  const rowsOf = (m: number): CompareDraft['rows'] => {
    const rc = m * 24 + depositCost;
    return [
      { label: '전세보증금', value: `${jeonseEq.toLocaleString()}만원` },
      { label: '월세보증금', value: `${deposit.toLocaleString()}만원` },
      { label: '월세', value: `${m.toLocaleString()}만원` },
      { label: '2년 전세 비용', value: won(jeonseCost * 10000) },
      { label: '2년 월세 비용', value: won(rc * 10000) },
      { label: '차이(월세−전세)', value: signed((rc - jeonseCost) * 10000) },
    ];
  };

  const drafts: CompareDraft[] = [
    {
      key: 'standard',
      label: dir === 'j2m' ? '환산 월세 담기' : '입력한 월세 담기',
      title: `월세 ${standardRent.toLocaleString()}만원`,
      sub: gapTitle(standardRent),
      rows: rowsOf(standardRent),
    },
  ];
  if (appliedRent !== standardRent) {
    drafts.push({
      key: 'adjusted',
      label: `월세 ${appliedRent.toLocaleString()}만원 담기`,
      title: `월세 ${appliedRent.toLocaleString()}만원`,
      sub: gapTitle(appliedRent),
      rows: rowsOf(appliedRent),
    });
  }

  function gapTitle(m: number): string {
    const rc = m * 24 + depositCost;
    const d = rc - jeonseCost;
    if (Math.abs(d) < 1) return '전세와 비슷';
    return d > 0 ? `전세가 ${won(Math.abs(d) * 10000)} 유리` : `월세가 ${won(Math.abs(d) * 10000)} 유리`;
  }

  /* 전환율이 0이면 기회비용이 사라져 비교가 성립하지 않는다. */
  if (rate <= 0) return null;

  return (
    <>
      <CompareSimulator
        title="전세 vs 월세 2년 총주거비"
        desc="같은 집을 전세로 살 때와 보증금+월세로 살 때, 2년 동안 드는 돈을 나란히 놓고 비교합니다. 전환율은 보증금을 묶어 두는 비용(연 %)으로 씁니다."
        baseLabel="전세 2년"
        baseValue={won(jeonseCost * 10000)}
        baseSub={`보증금 ${jeonseEq.toLocaleString()}만원의 기회비용`}
        altLabel={`월세 2년 (월 ${appliedRent.toLocaleString()}만원)`}
        altValue={won(rentCost * 10000)}
        altSub={`월세 ${won(monthlyCost * 10000)} + 보증금 기회비용`}
        bars={{ base: jeonseCost, alt: rentCost, label: '2년 총주거비' }}
        controls={
          <div>
            <SliderInput
              label="비교할 월세"
              hint={`월 ${appliedRent.toLocaleString()}만원`}
              value={cmpRent}
              onChange={v => setCmpRent(v || 0)}
              min={0}
              max={Math.max(300, standardRent * 2)}
              step={1}
              unit="만원"
              minLabel="0만원"
              maxLabel={`${Math.max(300, standardRent * 2).toLocaleString()}만원`}
              trackId="convert.sim.rent"
            />
            <div className="flex flex-wrap gap-2 -mt-1 mb-2">
              <button
                type="button"
                onClick={() => setCmpRent(standardRent)}
                className="py-1.5 px-2.5 rounded-lg text-[11.5px] font-extrabold border border-[var(--primary)] bg-[var(--primary-weak)] text-[var(--primary-dark)] cursor-pointer"
              >
                손익분기 월세 {standardRent.toLocaleString()}만원으로 맞추기
              </button>
            </div>
          </div>
        }
        onReset={() => setCmpRent(standardRent)}
        metrics={[
          {
            label: '2년 월세 지출',
            base: '0원',
            alt: won(monthlyCost * 10000),
            tone: 'muted',
          },
          {
            label: '보증금 기회비용(2년)',
            base: won(jeonseCost * 10000),
            alt: won(depositCost * 10000),
          },
          {
            label: '2년 총주거비',
            base: won(jeonseCost * 10000),
            alt: won(rentCost * 10000),
            diff: signed(gap * 10000),
            tone: gap > 0 ? 'neg' : gap < 0 ? 'pos' : 'muted',
          },
        ]}
        note={`이 조건의 손익분기 월세는 ${standardRent.toLocaleString()}만원입니다. 그보다 싸면 월세, 비싸면 전세가 유리해요. 관리비·이사비·대출 금리 조건은 빼고 계산했습니다.`}
      />

      <CompareBox calcId="realestate-convert" drafts={drafts} />
    </>
  );
}

'use client';

import { useState, useMemo } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import ShareButtons from '@/components/ShareButtons';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultRow from '@/components/ResultRow';
import { won } from '@/utils/format';

const RATES = {
  heating: { base: 1100, unit: 17.46 },
  cooking: { base: 880, unit: 18.10 },
};

export default function GasCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const [purpose, setPurpose] = useState<'heating' | 'cooking' | 'both'>('heating');
  const [usage, setUsage] = useState(30);
  const [heatFactor, setHeatFactor] = useState(43.0);

  const result = useMemo(() => {
    const u = usage || 0;
    const factor = heatFactor || 43.0;
    const mj = u * factor;

    let baseFee = 0;
    let usageFee = 0;

    if (purpose === 'both') {
      const heatingUsage = u * 0.7;
      const cookingUsage = u * 0.3;
      const heatingMj = heatingUsage * factor;
      const cookingMj = cookingUsage * factor;
      baseFee = RATES.heating.base + RATES.cooking.base;
      usageFee = heatingMj * RATES.heating.unit + cookingMj * RATES.cooking.unit;
    } else {
      const r = RATES[purpose];
      baseFee = r.base;
      usageFee = mj * r.unit;
    }

    const subtotal = baseFee + usageFee;
    const vat = Math.round(subtotal * 0.1);
    const total = subtotal + vat;

    const calcSeason = (su: number) => {
      const smj = su * factor;
      const p = purpose as string;
      if (p === 'both') {
        const sb = RATES.heating.base + RATES.cooking.base;
        const suf = su * 0.7 * factor * RATES.heating.unit + su * 0.3 * factor * RATES.cooking.unit;
        return Math.round((sb + suf) * 1.1);
      }
      const r = RATES[purpose === 'both' ? 'heating' : purpose];
      return Math.round((r.base + smj * r.unit) * 1.1);
    };
    const summer = calcSeason(5);
    const winter = calcSeason(80);

    return { mj, baseFee, usageFee, vat, total, summer, winter };
  }, [usage, purpose, heatFactor]);

  return (
    <>
      <Card>
        <SectionTitle num="1">사용 정보</SectionTitle>
        <OptionChips<'heating' | 'cooking' | 'both'>
          className="mb-4"
          label="용도"
          columns={3}
          value={purpose}
          onChange={setPurpose}
          options={[
            { value: 'heating', label: '난방용' },
            { value: 'cooking', label: '취사용' },
            { value: 'both', label: '전체(합산)' },
          ]}
        />
        <NumberField
          className="mb-4"
          label="월 사용량"
          hint="가스 고지서의 ㎥"
          unit="㎥"
          value={usage}
          min={0}
          max={500}
          presets={[
            { label: '5 (여름)', value: 5 },
            { label: '20', value: 20 },
            { label: '30 (봄·가을)', value: 30 },
            { label: '50', value: 50 },
            { label: '80 (겨울)', value: 80 },
          ]}
          onChange={setUsage}
          slider={{ min: 0, max: 200, step: 1, minLabel: '0㎥', maxLabel: '200㎥' }}
        />
        <NumberField
          className="mb-0"
          label="열량환산계수"
          hint={`고시 열량 ${result.mj.toFixed(0)} MJ`}
          unit="MJ/㎥"
          value={heatFactor}
          decimals={2}
          min={30}
          max={60}
          presets={[{ label: '43.0', value: 43 }]}
          onChange={setHeatFactor}
          note="가스 고지서에 적힌 열량환산계수를 그대로 넣으면 더 정확합니다."
        />
      </Card>

      <div id="calc-result">
        <div className="text-lg font-extrabold mt-4 mb-3 px-1">🔥 가스요금 계산 결과</div>
        <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
          <div className="text-center py-2">
            <div className="text-sm font-bold text-[var(--sub)]">예상 총 가스요금</div>
            <div className="text-[44px] font-extrabold text-[var(--primary-dark)] tracking-tight">{won(result.total)}</div>
            <div className="text-sm text-[var(--sub)]">월 {usage}㎥ · {purpose === 'heating' ? '난방용' : purpose === 'cooking' ? '취사용' : '합산'} 기준</div>
          </div>

          <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2.5 text-[13.5px]">
            <ResultRow label="기본료" value={won(result.baseFee)} bold />
            <ResultRow label="사용료" value={won(result.usageFee)} bold />
            <ResultRow label="부가세 (10%)" value={won(result.vat)} bold />
            <ResultRow label="합계" value={won(result.total)} bold bg />
          </div>
          {usage > 0 && (
            <p className="mt-3 mb-0 rounded-xl bg-[var(--bg)] px-3 py-2 text-[11.5px] leading-snug text-[var(--sub)]">
              ㎥당 평균 {Math.round(result.total / usage).toLocaleString()}원 · 고시 열량 {result.mj.toFixed(0)}MJ 기준
            </p>
          )}

          <div className="mt-4 border-t border-[var(--line)] pt-3.5">
            <div className="text-xs font-bold text-[var(--sub)] mb-2.5">계절별 예상 비교</div>
            <div className="flex gap-3">
              <div className="flex-1 bg-[#E3F2FD] rounded-xl p-3 text-center">
                <div className="text-2xl mb-1">☀️</div>
                <div className="text-[11px] text-[var(--sub)] font-bold">여름 (5㎥)</div>
                <div className="text-sm font-extrabold mt-1">{won(result.summer)}</div>
              </div>
              <div className="flex-1 bg-[#FFF3E0] rounded-xl p-3 text-center">
                <div className="text-2xl mb-1">🍂</div>
                <div className="text-[11px] text-[var(--sub)] font-bold">현재 ({usage}㎥)</div>
                <div className="text-sm font-extrabold mt-1">{won(result.total)}</div>
              </div>
              <div className="flex-1 bg-[#E8EAF6] rounded-xl p-3 text-center">
                <div className="text-2xl mb-1">❄️</div>
                <div className="text-[11px] text-[var(--sub)] font-bold">겨울 (80㎥)</div>
                <div className="text-sm font-extrabold mt-1">{won(result.winter)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ShareButtons title="가스요금 계산 결과" />

      {afterResult}

      <Card>
        <h2 className="text-base font-extrabold mb-3">이 계산기는요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed">겨울 난방비 얼마 나올지 궁금하면 사용량 넣어보세요. 기본료 + 사용료 + 부가세 구조로 계산해드려요.</p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
        <div className="flex flex-col gap-4">
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 열량환산계수란?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 가스 1㎥당 발생하는 열량(MJ)이에요. 가스 고지서에서 확인할 수 있어요.</div></div>
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 겨울 난방비가 갑자기 많이 나온 이유는?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 사용량 증가에 열량환산계수도 올라가서 이중으로 요금이 높아져요.</div></div>
        </div>
      </Card>

      <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
        <div className="bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">서울도시가스 기준 요금이며, 지역·가스회사에 따라 다를 수 있습니다. 정확한 요금은 해당 도시가스 회사에 문의하세요.</div>
      </footer>
    </>
  );
}

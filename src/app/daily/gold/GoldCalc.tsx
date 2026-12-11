'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';

type Unit = 'don' | 'g' | 'oz';

const UNIT_TO_G: Record<Unit, number> = {
  don: 3.75,
  g: 1,
  oz: 31.1035,
};

const UNIT_LABELS: Record<Unit, string> = {
  don: '돈',
  g: 'g',
  oz: 'oz',
};

const QUICK_REF = [
  { label: '1푼', g: 0.375 },
  { label: '1돈', g: 3.75 },
  { label: '5돈', g: 18.75 },
  { label: '1냥 (10돈)', g: 37.5 },
  { label: '1트로이온스', g: 31.1035 },
  { label: '100g', g: 100 },
];

export default function GoldCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const [weight, setWeight] = useState('1');
  const [unit, setUnit] = useState<Unit>('don');
  const [goldPrice, setGoldPrice] = useState('115000');

  const weightNum = +weight || 0;
  const pricePerG = +goldPrice || 0;
  const weightInG = weightNum * UNIT_TO_G[unit];
  const totalPrice = Math.round(weightInG * pricePerG);

  return (
    <>
      {/* 입력 */}
      <Card>
        <SectionTitle num="1">금 무게·시세 입력</SectionTitle>
        <div className="flex flex-col gap-3">
          <div>
            <NumberField
              label="금 무게"
              unit={UNIT_LABELS[unit]}
              value={weightNum}
              decimals={3}
              onChange={v => setWeight(v ? String(v) : '')}
              placeholder="무게 입력"
            />
            {/* 무게+단위를 한 번에 바꾸는 프리셋. 1돈·1냥·1온스는 단위가 달라서
                숫자만 바꾸면 뜻이 틀어진다. */}
            <div className="mb-1 mt-2 text-xs font-bold text-[var(--sub)]">빠른 무게</div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: '1돈', w: '1', u: 'don' as Unit },
                { label: '5돈', w: '5', u: 'don' as Unit },
                { label: '1냥 (10돈)', w: '10', u: 'don' as Unit },
                { label: '3.75g', w: '3.75', u: 'g' as Unit },
                { label: '1온스', w: '1', u: 'oz' as Unit },
              ].map(p => {
                const active = weight === p.w && unit === p.u;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => { setWeight(p.w); setUnit(p.u); }}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded-xl border-[1.5px] px-3 text-[12px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                        : 'border-[var(--line)] bg-white text-[var(--sub)] hover:border-[var(--primary)] hover:text-[var(--primary-dark)]'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
            <OptionChips<Unit>
              className="mt-2"
              label="단위"
              columns={3}
              value={unit}
              onChange={setUnit}
              options={(['don', 'g', 'oz'] as const).map(u => ({ value: u, label: UNIT_LABELS[u] }))}
            />
            <p className="m-0 mt-1.5 text-[11px] leading-snug text-[var(--sub)]">
              단위를 바꾸면 입력한 숫자의 뜻이 바뀝니다(1돈 = 3.75g = 0.12oz).
            </p>
          </div>
          <NumberField
            label="금 시세"
            unit="원/g"
            thousand
            value={pricePerG}
            onChange={v => setGoldPrice(v ? String(v) : '')}
            placeholder="115000"
            presets={[
              { label: '10만', value: 100000 },
              { label: '11.5만', value: 115000 },
              { label: '13만', value: 130000 },
            ]}
            note="현재 시세를 넣으세요. 위 숫자는 참고용 기본값입니다."
          />
        </div>
      </Card>

      {/* 결과 */}
      <Card className="!p-5">
        <div className="text-center mb-3">
          <div className="text-xs font-bold text-[var(--sub)] mb-1">환산 금액</div>
          <div className="text-[40px] font-extrabold text-[var(--primary-dark)] tracking-tight leading-none tabular-nums">
            {totalPrice.toLocaleString()}원
          </div>
          <div className="text-xs text-[var(--sub)] mt-2">
            {weightNum > 0 && `${weightNum}${UNIT_LABELS[unit]} = ${weightInG.toFixed(2)}g`}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="bg-[var(--bg)] rounded-xl p-2 text-center">
            <div className="text-[15px] font-extrabold text-[var(--ink)] tabular-nums">{weightInG.toFixed(2)}</div>
            <div className="text-[9px] text-[var(--sub)] font-bold">g</div>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-2 text-center">
            <div className="text-[15px] font-extrabold text-[var(--ink)] tabular-nums">{(weightInG / 3.75).toFixed(2)}</div>
            <div className="text-[9px] text-[var(--sub)] font-bold">돈</div>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-2 text-center">
            <div className="text-[15px] font-extrabold text-[var(--ink)] tabular-nums">{(weightInG / 31.1035).toFixed(4)}</div>
            <div className="text-[9px] text-[var(--sub)] font-bold">oz</div>
          </div>
        </div>
      </Card>

      {/* 빠른 참조 */}
      <Card>
        <SectionTitle num="2">주요 무게별 시세</SectionTitle>
        <div className="flex flex-col gap-1.5">
          {QUICK_REF.map(item => (
            <div key={item.label} className="flex justify-between items-center bg-[var(--bg)] rounded-xl px-3 py-2.5">
              <span className="text-[13px] font-semibold">{item.label} ({item.g}g)</span>
              <span className="text-[13px] font-bold tabular-nums">{Math.round(item.g * pricePerG).toLocaleString()}원</span>
            </div>
          ))}
        </div>
      </Card>

      {/* 가이드 */}
      {afterResult}
      <Card>
        <h2 className="text-base font-extrabold mb-3">이 계산기는요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed">금 1돈이 얼마인지 바로 환산할 수 있어요. 1돈 = 3.75g이에요. 돈, g, oz 단위를 자유롭게 변환해드려요.</p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
        <div className="flex flex-col gap-4">
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 금 1돈은 몇 그램인가요?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">A. 1돈 = 3.75g이에요. 1냥은 10돈(37.5g)이고요.</div>
          </div>
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 금 거래 시 세금이 있나요?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">A. 골드바는 부가세 10%가 붙어요. KRX 금시장은 부가세 면제, 양도세 비과세라 투자 목적이면 유리해요.</div>
          </div>
        </div>
      </Card>

      <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
        <div className="bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">
          금 시세는 실시간으로 변동됩니다. 기본값은 참고용이며, 실제 거래 시 금거래소나 은행의 현재 시세를 확인하세요.
        </div>
      </footer>
    </>
  );
}

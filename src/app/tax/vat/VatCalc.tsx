'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultRow from '@/components/ResultRow';

type Mode = 'supply' | 'total';

/** 실무에서 자주 오가는 금액 — 누르면 바로 결과가 바뀐다. */
const PRESETS = [
  { label: '100만', value: 1_000_000 },
  { label: '110만', value: 1_100_000 },
  { label: '330만', value: 3_300_000 },
  { label: '1,100만', value: 11_000_000 },
];

export default function VatCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>('supply');
  const [amount, setAmount] = useState(1_000_000);

  const supply = mode === 'supply' ? amount : Math.round(amount / 1.1);
  const vat = mode === 'supply' ? Math.round(amount * 0.1) : amount - supply;
  const total = mode === 'supply' ? amount + vat : amount;
  const won = (n: number) => n.toLocaleString('ko-KR');

  return (
    <>
      <Card>
        <SectionTitle num="1">금액 입력</SectionTitle>
        <OptionChips<Mode>
          className="mb-4"
          label="어떤 금액을 알고 있나요?"
          columns={2}
          value={mode}
          onChange={setMode}
          options={[
            { value: 'supply', label: '공급가액 (부가세 붙이기)' },
            { value: 'total', label: '합계금액 (부가세 빼기)' },
          ]}
        />
        <NumberField
          className="mb-0"
          label={mode === 'supply' ? '공급가액' : '합계금액'}
          hint={mode === 'supply' ? '부가세 제외 금액' : '부가세 포함 금액'}
          unit="원"
          value={amount}
          thousand
          min={0}
          max={1_000_000_000}
          presets={PRESETS}
          onChange={setAmount}
          note={
            mode === 'supply'
              ? '부가세 = 공급가액 × 10% · 합계금액 = 공급가액 × 1.1'
              : '공급가액 = 합계금액 ÷ 1.1 · 합계금액에서 10%를 그냥 빼면 안 됩니다'
          }
        />
      </Card>

      <div className="mb-3.5 rounded-[18px] border-[1.5px] border-[var(--primary)] bg-white p-5 shadow-[var(--shadow)]">
        <div className="text-center">
          <div className="text-[11px] font-bold tracking-wide text-[var(--sub)]">부가세 (10%)</div>
          <div className="mt-1 flex flex-wrap items-baseline justify-center gap-x-1.5">
            <span className="text-[38px] font-extrabold leading-none tracking-tight text-[var(--primary-dark)] tabular-nums sm:text-[42px]">
              {won(vat)}
            </span>
            <span className="text-base font-bold text-[var(--sub)]">원</span>
          </div>
          <div className="mt-2 text-[12.5px] font-semibold text-[var(--sub)]">
            {won(supply)}원 + 부가세 = {won(total)}원
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--line)] pt-3.5">
          <ResultRow label="공급가액" value={`${won(supply)}원`} bold />
          <ResultRow label="부가세 (10%)" value={`${won(vat)}원`} color="var(--primary-dark)" bold />
          <ResultRow label="합계금액" value={`${won(total)}원`} bold bg />
        </div>

        <p className="mt-3 mb-0 rounded-xl bg-[var(--bg)] px-3 py-2 text-[11.5px] leading-snug text-[var(--sub)]">
          합계금액을 11로 나누면 부가세, 1.1로 나누면 공급가액이 나옵니다. 영수증 금액에서 부가세만
          뽑을 때는 <strong className="text-[var(--ink)]">÷11</strong>이 가장 빠릅니다.
        </p>
      </div>

      {afterResult}

      <Card>
        <h2 className="text-base font-extrabold mb-3">이 계산기는요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          부가세 역산이 필요할 때 합계금액만 넣으면 돼요. 공급가액 = 합계금액 / 1.1로 계산해요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
        <div className="flex flex-col gap-4">
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 부가세 포함가에서 공급가를 구하는 공식은?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">
              A. 공급가액 = 합계금액 ÷ 1.1, 부가세 = 합계금액 - 공급가액입니다. 예를 들어 110,000원의
              합계금액에서 공급가 100,000원, 부가세 10,000원이 됩니다.
            </div>
          </div>
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 부가세가 면제되는 품목이 있나요?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">
              A. 네, 미가공 식료품, 의료·교육 서비스, 도서·신문, 대중교통 등은 부가세가 면제됩니다. 이를
              &apos;면세&apos;라 하며, 면세 사업자는 부가세 신고 의무가 없습니다.
            </div>
          </div>
        </div>
      </Card>
    </>
  );
}

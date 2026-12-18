'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultShare from '@/components/ResultShare';
import EnNextSteps from '@/components/EnNextSteps';
import RealityLine from '@/components/RealityLine';
import { MAN_SUFFIX_EN, MAN_SUFFIX_EN_MONTHLY, won, wonFromMan } from '@/utils/krwEn';
import { getEnParam, getEnStr, useEnParams, useEnCalcSync } from '@/utils/enCalc';

const DEPOSIT_PRESETS = [
  { label: '₩5M', value: 500 },
  { label: '₩10M', value: 1000 },
  { label: '₩20M', value: 2000 },
  { label: '₩50M', value: 5000 },
];
const JEONSE_PRESETS = [
  { label: '₩100M', value: 10000 },
  { label: '₩200M', value: 20000 },
  { label: '₩300M', value: 30000 },
  { label: '₩500M', value: 50000 },
];
const WOLSE_PRESETS = [
  { label: '₩500K', value: 50 },
  { label: '₩800K', value: 80 },
  { label: '₩1M', value: 100 },
  { label: '₩1.5M', value: 150 },
];
const RATE_PRESETS = [
  { label: '4.5%', value: 4.5 },
  { label: '5.0%', value: 5.0 },
  { label: '5.5%', value: 5.5 },
];

export default function RentCalcEn() {
  const [mode, setMode] = useState<'toWolse' | 'toJeonse'>('toWolse');
  const [jeonse, setJeonse] = useState(30000); // 만원
  const [deposit, setDeposit] = useState(1000); // 만원
  const [rate, setRate] = useState(4.5); // 전환율 %
  const [wolse, setWolse] = useState(80); // 만원/월
  const [wolseDeposit, setWolseDeposit] = useState(1000);

  useEnParams(p => {
    const m = getEnStr(p, 'mode');
    if (m === 'toWolse' || m === 'toJeonse') setMode(m);
    const v1 = getEnParam(p, 'jeonse', 0, 1000000); if (v1 !== undefined) setJeonse(v1);
    const v2 = getEnParam(p, 'deposit', 0, 1000000); if (v2 !== undefined) setDeposit(v2);
    const v3 = getEnParam(p, 'rate', 0, 10); if (v3 !== undefined) setRate(v3);
    const v4 = getEnParam(p, 'wolse', 0, 100000); if (v4 !== undefined) setWolse(v4);
    const v5 = getEnParam(p, 'wolseDeposit', 0, 1000000); if (v5 !== undefined) setWolseDeposit(v5);
  });

  // Jeonse → Wolse conversion
  const safeRate = rate || 0;
  const monthlyRent = safeRate ? (((jeonse || 0) - (deposit || 0)) * 10000 * (safeRate / 100)) / 12 : 0;

  // Wolse → Jeonse conversion
  const jeonseEquiv = safeRate ? (wolseDeposit || 0) + ((wolse || 0) * 12 / (safeRate / 100)) / 10000 : 0;

  const primaryOutput = mode === 'toWolse'
    ? `Monthly rent ${won(monthlyRent)}`
    : `Jeonse ${wonFromMan(Math.round(jeonseEquiv))}`;

  useEnCalcSync('/en/rent', { mode, jeonse, deposit, rate, wolse, wolseDeposit }, primaryOutput);

  // 원 단위로 맞춘 '실제 월세·보증금' — 다음 계산기(이사 비용)로 넘길 때 쓴다.
  const effectiveDepositWon = Math.round((mode === 'toWolse' ? deposit : wolseDeposit || 0) * 10000);
  const effectiveMonthlyRentWon = mode === 'toWolse' ? Math.round(monthlyRent) : Math.round((wolse || 0) * 10000);

  const summary = mode === 'toWolse'
    ? `Jeonse ${wonFromMan(jeonse)} → deposit ${wonFromMan(deposit)} · ${rate}% → ${won(monthlyRent)}/month`
    : `Wolse deposit ${wonFromMan(wolseDeposit)} + ${wonFromMan(wolse)}/mo · ${rate}% → jeonse ${wonFromMan(Math.round(jeonseEquiv))}`;

  return (
    <>
      <Card>
        <SectionTitle num="1">Conversion</SectionTitle>
        <OptionChips<'toWolse' | 'toJeonse'>
          className="mb-4"
          columns={2}
          value={mode}
          onChange={setMode}
          options={[
            { value: 'toWolse', label: 'Jeonse → Wolse' },
            { value: 'toJeonse', label: 'Wolse → Jeonse' },
          ]}
        />

        {mode === 'toWolse' ? (
          <>
            <NumberField
              className="mb-4"
              label="Jeonse Deposit"
              hint={wonFromMan(jeonse)}
              value={jeonse}
              onChange={setJeonse}
              unit={MAN_SUFFIX_EN}
              min={0}
              max={1000000}
              thousand
              presets={JEONSE_PRESETS}
            />
            <NumberField
              className="mb-4"
              label="New Deposit (보증금)"
              hint={wonFromMan(deposit)}
              value={deposit}
              onChange={setDeposit}
              unit={MAN_SUFFIX_EN}
              min={0}
              max={1000000}
              thousand
              presets={DEPOSIT_PRESETS}
            />
          </>
        ) : (
          <>
            <NumberField
              className="mb-4"
              label="Monthly Rent"
              hint={`${wonFromMan(wolse)} / month`}
              value={wolse}
              onChange={setWolse}
              unit={MAN_SUFFIX_EN_MONTHLY}
              min={0}
              max={100000}
              presets={WOLSE_PRESETS}
            />
            <NumberField
              className="mb-4"
              label="Current Deposit"
              hint={wonFromMan(wolseDeposit)}
              value={wolseDeposit}
              onChange={setWolseDeposit}
              unit={MAN_SUFFIX_EN}
              min={0}
              max={1000000}
              thousand
              presets={DEPOSIT_PRESETS}
            />
          </>
        )}

        <NumberField
          label="Conversion Rate"
          hint={`${rate}%`}
          value={rate}
          onChange={setRate}
          unit="%"
          decimals={1}
          min={0}
          max={10}
          presets={RATE_PRESETS}
          slider={{ min: 1, max: 10, step: 0.1, minLabel: '1%', maxLabel: '10%' }}
          note="Legal cap: Bank of Korea base rate + 2%p (capped at 10% per year)."
        />
      </Card>

      <Card className="!p-6">
        <div className="text-center">
          {mode === 'toWolse' ? (
            <>
              <div className="mb-1 text-xs font-bold text-[var(--sub)]">Equivalent Monthly Rent</div>
              <div className="text-[38px] font-extrabold tracking-tight text-[var(--primary-dark)] tabular-nums">{won(monthlyRent)}</div>
              <div className="mt-1 text-sm text-[var(--sub)]">with a {wonFromMan(deposit)} deposit</div>
              <RealityLine amount={monthlyRent} label="Monthly rent" labelEn="Monthly rent" />
            </>
          ) : (
            <>
              <div className="mb-1 text-xs font-bold text-[var(--sub)]">Equivalent Jeonse</div>
              <div className="text-[38px] font-extrabold tracking-tight text-[var(--primary-dark)] tabular-nums">{won(jeonseEquiv * 10000)}</div>
              <div className="mt-1 text-sm text-[var(--sub)]">{wonFromMan(Math.round(jeonseEquiv))}</div>
            </>
          )}
        </div>
        <ResultShare title="Jeonse vs Wolse Calculator" summary={summary} />
      </Card>

      <EnNextSteps
        from="/en/rent"
        params={{ depositWon: effectiveDepositWon, monthlyRentWon: effectiveMonthlyRentWon, jeonse, deposit, rate, wolse, wolseDeposit }}
      />

      <Card>
        <h2 className="mb-3 text-base font-extrabold">📖 Understanding Korean Rentals</h2>
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-[#4E5968]">
          <p><b>Jeonse (전세)</b>: You pay a large deposit (typically ₩50M–300M+) and NO monthly rent. The landlord invests your deposit and earns returns. When your lease ends, you get the full deposit back. Risk: if the landlord can&apos;t repay, recovery can be difficult.</p>
          <p><b>Wolse (월세)</b>: Smaller deposit + monthly rent, similar to Western rentals. More common for foreigners and short-term stays.</p>
          <p><b>Banjeonse (반전세)</b>: A hybrid — moderate deposit with reduced monthly rent.</p>
          <p><b>Tip for foreigners:</b> Always register your lease at the local 주민센터 (community center) for legal protection. This gives you priority claim on the deposit if anything goes wrong.</p>
        </div>
      </Card>
    </>
  );
}

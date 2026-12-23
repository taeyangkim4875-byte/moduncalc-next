'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import ResultShare from '@/components/ResultShare';
import EnNextSteps from '@/components/EnNextSteps';
import RealityLine from '@/components/RealityLine';
import { MAN_SUFFIX_EN, won, wonFromMan } from '@/utils/krwEn';
import { getEnParam, getEnStr, useEnParams, useEnCalcSync } from '@/utils/enCalc';

const SALARY_PRESETS = [
  { label: '₩2.5M', value: 250 },
  { label: '₩3M', value: 300 },
  { label: '₩4M', value: 400 },
  { label: '₩6M', value: 600 },
];

export default function SeveranceCalcEn() {
  const [startDate, setStartDate] = useState('2023-01-01');
  const [endDate, setEndDate] = useState('2026-07-12');
  const [monthlySalary, setMonthlySalary] = useState(300); // 만원

  useEnParams(p => {
    const s = getEnStr(p, 'startDate'); if (s && /^\d{4}-\d{2}-\d{2}$/.test(s)) setStartDate(s);
    const e = getEnStr(p, 'endDate'); if (e && /^\d{4}-\d{2}-\d{2}$/.test(e)) setEndDate(e);
    const m = getEnParam(p, 'monthlySalary', 0, 100000); if (m !== undefined) setMonthlySalary(m);
  });

  const start = new Date(startDate);
  const end = new Date(endDate);
  /* A cleared or malformed date field gives NaN — show an empty state instead of "NaN원". */
  const rangeValid = Number.isFinite(start.getTime()) && Number.isFinite(end.getTime());
  const diffMs = rangeValid ? end.getTime() - start.getTime() : 0;
  const totalDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const years = totalDays / 365;

  const dailyWage = ((monthlySalary || 0) * 10000) / 30;
  const severance = rangeValid ? dailyWage * 30 * years : 0;
  const eligible = rangeValid && totalDays >= 365;

  const summary = `${startDate} → ${endDate} · ${wonFromMan(monthlySalary)}/mo → severance ${won(severance)}`;
  useEnCalcSync('/en/severance', { startDate, endDate, monthlySalary }, eligible ? `Severance ${won(severance)}` : 'Not eligible (under 1 year)');

  const shiftStart = (yrs: number) => {
    const e = new Date(endDate);
    if (Number.isNaN(e.getTime())) return;
    const d = new Date(e);
    d.setFullYear(d.getFullYear() - yrs);
    d.setDate(d.getDate() + 1);
    setStartDate(d.toISOString().slice(0, 10));
  };

  return (
    <>
      <Card>
        <SectionTitle num="1">Employment Details</SectionTitle>
        <div className="mb-3">
          <label htmlFor="sev-start" className="mb-2 block text-sm font-bold text-[var(--ink)]">Start Date</label>
          <input id="sev-start" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full rounded-xl border-[1.5px] border-[var(--line)] px-3.5 py-3 text-base font-bold text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
        </div>
        <div className="mb-2">
          <label htmlFor="sev-end" className="mb-2 block text-sm font-bold text-[var(--ink)]">End Date (or expected)</label>
          <input id="sev-end" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full rounded-xl border-[1.5px] border-[var(--line)] px-3.5 py-3 text-base font-bold text-[var(--ink)] outline-none focus:border-[var(--primary)]" />
        </div>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {[1, 2, 3, 5].map(y => (
            <button
              key={y}
              type="button"
              onClick={() => shiftStart(y)}
              className="min-h-[40px] cursor-pointer rounded-xl border-[1.5px] border-[var(--line)] bg-white px-2.5 text-[12px] font-bold text-[var(--sub)] transition-all hover:border-[var(--primary)] hover:text-[var(--primary-dark)]"
            >
              {y} {y === 1 ? 'year' : 'years'} before end
            </button>
          ))}
        </div>
        <NumberField
          className="mb-0"
          label="Monthly Salary (last 3 months avg)"
          hint={wonFromMan(monthlySalary)}
          value={monthlySalary}
          onChange={setMonthlySalary}
          unit={MAN_SUFFIX_EN}
          min={0}
          max={100000}
          presets={SALARY_PRESETS}
        />
      </Card>

      <Card className="!p-6">
        <div className="text-center">
          {!rangeValid ? (
            <>
              <div className="mb-2 text-2xl">📅</div>
              <div className="text-sm font-bold text-[var(--sub)]">Enter both dates</div>
              <div className="mt-1 text-xs text-[var(--sub)]">Pick a start and end date to see your severance pay.</div>
            </>
          ) : !eligible ? (
            <>
              <div className="mb-2 text-2xl">⚠️</div>
              <div className="text-sm font-bold text-amber-700">Not yet eligible</div>
              <div className="mt-1 text-xs text-[var(--sub)]">You need at least 1 year ({365 - totalDays} more days) of continuous service</div>
            </>
          ) : (
            <>
              <div className="mb-1 text-xs font-bold text-[var(--sub)]">Estimated Severance Pay</div>
              <div className="text-[38px] font-extrabold tracking-tight text-[var(--primary-dark)] tabular-nums">{won(severance)}</div>
              <div className="mt-1 text-sm text-[var(--sub)]">{totalDays} days ({years.toFixed(1)} years) of service</div>
              <RealityLine amount={severance} label="Severance pay" labelEn="Severance pay" />
            </>
          )}
        </div>
        <ResultShare title="Korea Severance Pay Calculator" summary={summary} />
      </Card>

      <EnNextSteps from="/en/severance" params={{ monthlySalary }} />

      {eligible && (
        <Card>
          <SectionTitle num="2">Breakdown</SectionTitle>
          <div className="flex flex-col gap-2.5 text-[13.5px]">
            <div className="flex justify-between gap-3"><span className="font-semibold text-[var(--sub)]">Service period</span><span className="font-bold">{totalDays} days ({years.toFixed(2)} years)</span></div>
            <div className="flex justify-between gap-3"><span className="font-semibold text-[var(--sub)]">Daily wage (monthly ÷ 30)</span><span className="font-bold tabular-nums">{won(dailyWage)}</span></div>
            <div className="flex justify-between gap-3"><span className="font-semibold text-[var(--sub)]">Formula</span><span className="font-bold">Daily × 30 × years</span></div>
            <div className="flex justify-between gap-3 border-t border-[var(--line)] pt-2.5"><span className="font-bold">Severance Pay</span><span className="font-extrabold text-[var(--primary-dark)] tabular-nums">{won(severance)}</span></div>
          </div>
        </Card>
      )}

      <Card>
        <h2 className="mb-3 text-base font-extrabold">📖 Severance Pay in Korea</h2>
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-[#4E5968]">
          <p>Under Korean labor law, <b>all employees</b> (including foreigners) who have worked for 1+ years are entitled to severance pay (퇴직금). This is a legal right, not a benefit.</p>
          <p><b>Calculation:</b> 30 days of average wage × number of years worked. Average wage is based on your last 3 months of total compensation (including regular bonuses).</p>
          <p><b>Important for foreigners:</b> Severance pay is separate from your final paycheck. Your employer must pay it within 14 days of your last day. If they refuse, you can file a complaint with the Labor Board (고용노동부).</p>
          <p><b>Tax:</b> Severance pay is subject to retirement income tax, which is calculated separately from regular income tax and is usually lower.</p>
        </div>
      </Card>
    </>
  );
}

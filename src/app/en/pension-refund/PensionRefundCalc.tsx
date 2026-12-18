'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import ResultShare from '@/components/ResultShare';
import EnNextSteps from '@/components/EnNextSteps';
import { NP_RATE, NP_CAP } from '@/utils/tax';
import { MAN_SUFFIX_EN_MONTHLY, won, wonFromMan } from '@/utils/krwEn';
import { getEnParam, getEnStr, useEnParams, useEnCalcSync } from '@/utils/enCalc';

// Countries with pension treaties (cannot get lump-sum refund)
const TREATY_COUNTRIES = [
  'USA', 'Canada', 'Germany', 'France', 'Japan', 'Australia',
  'Czech Republic', 'Hungary', 'Belgium', 'Poland', 'Slovakia',
  'Switzerland', 'Austria', 'Bulgaria', 'Romania', 'Denmark',
  'India', 'Luxembourg', 'Netherlands', 'Brazil', 'Mongolia',
  'Turkey', 'Croatia', 'Finland', 'Sweden', 'Spain', 'UK',
  'Ireland', 'Peru', 'Uruguay', 'Slovenia', 'Portugal', 'Greece',
  'Philippines', 'Israel', 'Chile', 'Italy',
];

const COUNTRY_PRESETS = ['Vietnam', 'China', 'Philippines', 'Indonesia', 'Thailand', 'USA', 'Japan'];

const INTEREST_RATE = 0.02; // approximate annual interest on contributions

const SALARY_PRESETS = [
  { label: '₩2.5M', value: 250 },
  { label: '₩3M', value: 300 },
  { label: '₩4M', value: 400 },
  { label: '₩6M', value: 600 },
];
const MONTH_PRESETS = [
  { label: '1 yr', value: 12 },
  { label: '2 yrs', value: 24 },
  { label: '3 yrs', value: 36 },
  { label: '5 yrs', value: 60 },
];

export default function PensionRefundCalc() {
  const [monthlySalary, setMonthlySalary] = useState(300);
  const [months, setMonths] = useState(24);
  const [country, setCountry] = useState('');

  useEnParams(p => {
    const s = getEnParam(p, 'monthlySalary', 0, 100000); if (s !== undefined) setMonthlySalary(s);
    const m = getEnParam(p, 'months', 0, 600); if (m !== undefined) setMonths(Math.round(m));
    const c = getEnStr(p, 'country'); if (c !== undefined) setCountry(c);
  });

  const monthlyBase = Math.min((monthlySalary || 0) * 10000, NP_CAP);
  const monthlyContribution = monthlyBase * NP_RATE;
  const totalContributions = monthlyContribution * (months || 0);

  // Simple interest approximation (average contribution time = months/2)
  const avgYears = months / 24; // average holding period
  const interest = totalContributions * INTEREST_RATE * avgYears;
  const refundAmount = totalContributions + interest;

  const isTreaty = TREATY_COUNTRIES.some(c => c.toLowerCase() === country.trim().toLowerCase());

  const summary = `${wonFromMan(monthlySalary)}/mo · ${months} months${country.trim() ? ` · ${country.trim()}` : ''} → refund ${won(refundAmount)}`;
  useEnCalcSync('/en/pension-refund', { monthlySalary, months, country }, `Refund ${won(refundAmount)}`);

  return (
    <>
      <Card>
        <SectionTitle num="1">Your Details</SectionTitle>
        <NumberField
          className="mb-4"
          label="Monthly Salary"
          hint={`${wonFromMan(monthlySalary)} / mo`}
          value={monthlySalary}
          onChange={setMonthlySalary}
          unit={MAN_SUFFIX_EN_MONTHLY}
          min={0}
          max={100000}
          presets={SALARY_PRESETS}
          note={`Contributions are capped at a standard monthly income of ${won(NP_CAP)} (July 2026 – June 2027).`}
        />
        <NumberField
          className="mb-4"
          label="Months Worked in Korea"
          hint={`${(months / 12).toFixed(1)} years`}
          value={months}
          onChange={setMonths}
          unit="months"
          min={0}
          max={600}
          presets={MONTH_PRESETS}
        />
        <div className="mb-2">
          <label htmlFor="pension-country" className="mb-2 block text-sm font-bold text-[var(--ink)]">
            Your Nationality <span className="ml-1 text-xs font-medium text-[var(--sub)]">(optional — checks treaty status)</span>
          </label>
          <input
            id="pension-country"
            type="text"
            value={country}
            onChange={e => setCountry(e.target.value)}
            placeholder="e.g. USA, Vietnam, China"
            className="w-full rounded-xl border-[1.5px] border-[var(--line)] px-3.5 py-3 text-base font-bold text-[var(--ink)] outline-none transition-colors placeholder:font-medium placeholder:text-[var(--sub)] focus:border-[var(--primary)]"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {COUNTRY_PRESETS.map(c => (
              <button
                key={c}
                type="button"
                onClick={() => setCountry(c)}
                aria-pressed={country.trim().toLowerCase() === c.toLowerCase()}
                className={`min-h-[40px] cursor-pointer rounded-xl border-[1.5px] px-2.5 text-[12px] font-bold transition-all ${
                  country.trim().toLowerCase() === c.toLowerCase()
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                    : 'border-[var(--line)] bg-white text-[var(--sub)] hover:border-[var(--primary)] hover:text-[var(--primary-dark)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {isTreaty && (
        <Card className="!border-amber-300 !bg-amber-50">
          <div className="text-center">
            <div className="mb-2 text-2xl">⚠️</div>
            <div className="mb-1 text-sm font-bold text-amber-800">{country.trim()} has a pension treaty with Korea</div>
            <div className="text-xs text-amber-700">You may NOT be eligible for a lump-sum refund. Your pension credits may be transferred to your home country instead. Contact NPS (1355) for your specific situation.</div>
          </div>
        </Card>
      )}

      <Card className="!p-6">
        <div className="text-center">
          <div className="mb-1 text-xs font-bold text-[var(--sub)]">Estimated Refund</div>
          <div className="text-[38px] font-extrabold tracking-tight text-[var(--primary-dark)] tabular-nums">{won(refundAmount)}</div>
          <div className="mt-1 text-sm text-[var(--sub)]">({months} months of contributions + interest)</div>
        </div>
        <ResultShare title="Korea Pension Refund Calculator" summary={summary} />
      </Card>

      <EnNextSteps from="/en/pension-refund" params={{ monthlySalary, months }} />

      <Card>
        <SectionTitle num="2">Breakdown</SectionTitle>
        <div className="flex flex-col gap-2.5 text-[13.5px]">
          <div className="flex justify-between gap-3"><span className="font-semibold text-[var(--sub)]">Monthly contribution</span><span className="font-bold tabular-nums">{won(monthlyContribution)}</span></div>
          <div className="flex justify-between gap-3"><span className="font-semibold text-[var(--sub)]">Months worked</span><span className="font-bold">{months} months</span></div>
          <div className="flex justify-between gap-3"><span className="font-semibold text-[var(--sub)]">Total contributions</span><span className="font-bold tabular-nums">{won(totalContributions)}</span></div>
          <div className="flex justify-between gap-3"><span className="font-semibold text-[var(--sub)]">Interest (approx.)</span><span className="font-bold tabular-nums">{won(interest)}</span></div>
          <div className="flex justify-between gap-3 border-t border-[var(--line)] pt-2.5"><span className="font-bold">Refund Amount</span><span className="font-extrabold text-[var(--primary-dark)] tabular-nums">{won(refundAmount)}</span></div>
        </div>
      </Card>

      <Card>
        <SectionTitle num="3">How to Apply</SectionTitle>
        <div className="flex flex-col gap-2 text-[13px] text-[#4E5968]">
          <div className="rounded-xl bg-[var(--bg)] p-3"><b>1.</b> Leave Korea (you must have departed)</div>
          <div className="rounded-xl bg-[var(--bg)] p-3"><b>2.</b> Apply within 3 years of departure</div>
          <div className="rounded-xl bg-[var(--bg)] p-3"><b>3.</b> Submit: passport copy, Korean bank account (or overseas account), alien registration card copy</div>
          <div className="rounded-xl bg-[var(--bg)] p-3"><b>4.</b> Apply online at NPS website or via Korean embassy</div>
          <div className="rounded-xl bg-[var(--bg)] p-3"><b>5.</b> Refund is processed in 2–4 weeks</div>
        </div>
      </Card>

      <Card>
        <h2 className="mb-3 text-base font-extrabold">📖 About National Pension Refund</h2>
        <p className="mb-3 text-sm leading-relaxed text-[#4E5968]">Foreign workers in Korea pay into the National Pension System (NPS) at a rate of <b>4.75%</b> of their monthly salary (2026 rate). When you leave Korea permanently, you can request a lump-sum refund of your employee contributions plus accrued interest.</p>
        <p className="mb-3 text-sm leading-relaxed text-[#4E5968]"><b>Important:</b> Only YOUR contributions (employee portion) are refunded. The employer&apos;s matching 4.75% stays in the NPS fund and is not refunded.</p>
        <p className="text-sm leading-relaxed text-[#4E5968]">The monthly contribution cap is based on a maximum standard monthly income of ₩6,590,000 (applies July 2026 – June 2027). If your salary exceeds this, pension contributions are calculated based on the cap.</p>
      </Card>

      <footer className="mt-2 px-1.5 pt-4 text-[11.5px] leading-relaxed text-[var(--sub)]">
        <div className="rounded-xl border border-[var(--line)] bg-[#FBFCFD] p-3.5 text-[11px] text-[#8B95A1]">
          Estimates only. Actual refund depends on NPS records. Contact NPS at 1355 for exact amounts.
        </div>
      </footer>
    </>
  );
}

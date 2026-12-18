'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultShare from '@/components/ResultShare';
import RealityLine from '@/components/RealityLine';
import EnNextSteps from '@/components/EnNextSteps';
import { netPay } from '@/utils/tax';
import { MAN_SUFFIX_EN, won, wonFromMan } from '@/utils/krwEn';
import { getEnParam, getEnBool, useEnParams, useEnCalcSync } from '@/utils/enCalc';

const SALARY_PRESETS = [
  { label: '₩40M', value: 4000 },
  { label: '₩50M', value: 5000 },
  { label: '₩60M', value: 6000 },
  { label: '₩80M', value: 8000 },
  { label: '₩100M', value: 10000 },
];

export default function SalaryCalcEn() {
  const [salary, setSalary] = useState(5000);
  const [dependents, setDependents] = useState(1);
  const [nontax, setNontax] = useState(false);

  useEnParams(p => {
    const s = getEnParam(p, 'salary', 0, 100000);
    if (s !== undefined) setSalary(s);
    const d = getEnParam(p, 'dependents', 1, 10);
    if (d !== undefined) setDependents(Math.round(d));
    const n = getEnBool(p, 'nontax');
    if (n !== undefined) setNontax(n);
  });

  const result = netPay(salary || 0, dependents, nontax);
  const summary = `Salary ${wonFromMan(salary)}/yr · ${dependents} ${dependents === 1 ? 'person' : 'people'} → ${won(result.netMonth)}/mo`;

  useEnCalcSync('/en/salary', { salary, dependents, nontax }, `Monthly net ${won(result.netMonth)}`);

  return (
    <>
      <Card>
        <SectionTitle num="1">Your Info</SectionTitle>
        <NumberField
          className="mb-4"
          label="Annual Gross Salary"
          hint={wonFromMan(salary)}
          value={salary}
          onChange={setSalary}
          unit={MAN_SUFFIX_EN}
          min={0}
          max={100000}
          thousand
          presets={SALARY_PRESETS}
          slider={{ min: 2000, max: 30000, step: 100, minLabel: '₩20M', maxLabel: '₩300M' }}
        />

        <OptionChips<number>
          className="mb-4"
          label="Dependents (including yourself)"
          value={dependents}
          onChange={setDependents}
          options={[1, 2, 3, 4, 5, 6].map(n => ({ value: n, label: `${n} ${n === 1 ? 'person' : 'people'}` }))}
        />

        <button
          type="button"
          role="switch"
          aria-checked={nontax}
          onClick={() => setNontax(v => !v)}
          className={`flex w-full items-center justify-between gap-3 rounded-xl border-[1.5px] p-3.5 text-left transition-colors cursor-pointer ${
            nontax ? 'border-[var(--primary)] bg-[var(--primary-weak)]' : 'border-[var(--line)] bg-white'
          }`}
        >
          <span>
            <span className="block text-sm font-bold text-[var(--ink)]">Non-taxable meal allowance</span>
            <span className="mt-0.5 block text-xs font-medium text-[var(--sub)]">Up to ₩200,000 / month excluded from tax & insurance</span>
          </span>
          <span
            aria-hidden="true"
            className={`relative h-7 w-12 flex-none rounded-full transition-colors ${nontax ? 'bg-[var(--primary)]' : 'bg-[#D1D6DB]'}`}
          >
            <span
              className={`absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-sm transition-transform ${
                nontax ? 'translate-x-5' : ''
              }`}
            />
          </span>
        </button>
      </Card>

      <Card className="!p-6">
        <div className="text-center">
          <div className="mb-1 text-xs font-bold text-[var(--sub)]">Monthly Net Pay</div>
          <div className="text-[38px] font-extrabold tracking-tight text-[var(--primary-dark)] tabular-nums">{won(result.netMonth)}</div>
          <div className="mt-1 text-sm text-[var(--sub)]">Annual: {won(result.netYear)}</div>
        </div>
        <RealityLine amount={result.netMonth} label="Monthly net pay" labelEn="Monthly net pay" />
        <ResultShare title="Korea Salary Calculator" summary={summary} />
      </Card>

      <EnNextSteps from="/en/salary" params={{ salary, dependents, nontax }} />

      <Card>
        <SectionTitle num="2">Monthly Deductions</SectionTitle>
        <div className="flex flex-col gap-2.5 text-[13.5px]">
          {[
            ['National Pension', result.np / 12],
            ['Health + Long-term Care', result.hi / 12],
            ['Employment Insurance', result.ei / 12],
            ['Income Tax', result.incomeTax / 12],
            ['Local Tax', result.localTax / 12],
          ].map(([label, amount]) => (
            <div key={label as string} className="flex items-center justify-between gap-3">
              <span className="font-semibold text-[var(--sub)]">{label as string}</span>
              <span className="font-bold tabular-nums">{won(amount as number)}</span>
            </div>
          ))}
          <div className="flex items-center justify-between border-t border-[var(--line)] pt-2.5">
            <span className="font-bold">Total Deductions</span>
            <span className="font-extrabold text-[var(--primary-dark)] tabular-nums">{won(result.deductMonth)}</span>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="mb-3 text-base font-extrabold">📖 Understanding Korean Salary Deductions</h2>
        <p className="mb-3 text-sm leading-relaxed text-[#4E5968]">In Korea, your employer deducts social insurance premiums and income tax from your monthly paycheck before you receive it. The four social insurance programs (4대보험) are: National Pension, Health Insurance, Long-term Care Insurance, and Employment Insurance.</p>
        <p className="text-sm leading-relaxed text-[#4E5968]">Income tax follows an 8-bracket progressive system (6%–45%), with an additional 10% local income tax. Various deductions and credits can significantly reduce your tax burden, especially for those with dependents.</p>
      </Card>

      <footer className="mt-2 px-1.5 pt-4 text-[11.5px] leading-relaxed text-[var(--sub)]">
        <div className="rounded-xl border border-[var(--line)] bg-[#FBFCFD] p-3.5 text-[11px] text-[#8B95A1]">
          Based on 2026 rates: NP 4.75%, HI 3.595%, LTC 13.14% of HI, EI 0.9%. Estimates only.
        </div>
      </footer>
    </>
  );
}

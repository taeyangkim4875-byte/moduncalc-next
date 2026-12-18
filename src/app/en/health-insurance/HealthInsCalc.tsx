'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultShare from '@/components/ResultShare';
import EnNextSteps from '@/components/EnNextSteps';
import RealityLine from '@/components/RealityLine';
import { HI_RATE, LTC_RATE } from '@/utils/tax';

import { MAN_SUFFIX_EN_MONTHLY, won, wonFromMan } from '@/utils/krwEn';
import { getEnParam, getEnStr, useEnParams, useEnCalcSync } from '@/utils/enCalc';

const SALARY_PRESETS = [
  { label: '₩2.5M', value: 250 },
  { label: '₩3M', value: 300 },
  { label: '₩4M', value: 400 },
  { label: '₩5M', value: 500 },
  { label: '₩6.59M', value: 659 },
];

export default function HealthInsCalc() {
  const [type, setType] = useState<'employee' | 'self'>('employee');
  const [salary, setSalary] = useState(300); // 만원/월

  useEnParams(p => {
    const t = getEnStr(p, 'type'); if (t === 'employee' || t === 'self') setType(t);
    const s = getEnParam(p, 'salary', 0, 100000); if (s !== undefined) setSalary(s);
  });

  // Employee: 50% split with employer
  const empHI = (salary || 0) * 10000 * HI_RATE;
  const empLTC = empHI * LTC_RATE;
  const empTotal = empHI + empLTC;

  // Self-employed foreigner: full amount (no employer share), with minimum floor
  const selfHI = (salary || 0) * 10000 * HI_RATE * 2; // pay both halves
  const selfLTC = selfHI * LTC_RATE;
  const selfMin = 142810; // 2026 minimum for self-employed foreigners (approx)
  const selfTotal = Math.max(selfHI + selfLTC, selfMin);

  const premium = type === 'employee' ? empTotal : selfTotal;

  useEnCalcSync('/en/health-insurance', { type, salary }, `NHI premium ${won(premium)}/mo`);
  const summary = `${type === 'employee' ? 'Employee' : 'Self-employed'} · ${wonFromMan(salary)}/mo → ${won(premium)}/month`;

  return (
    <>
      <Card>
        <OptionChips<'employee' | 'self'>
          className="mb-4"
          columns={2}
          value={type}
          onChange={setType}
          options={[
            { value: 'employee', label: 'Employee' },
            { value: 'self', label: 'Self-employed / Other' },
          ]}
        />

        <SectionTitle num="1">Monthly Income</SectionTitle>
        <NumberField
          className="mb-0"
          label="Monthly Income"
          hint={`${wonFromMan(salary)} / mo`}
          value={salary}
          onChange={setSalary}
          unit={MAN_SUFFIX_EN_MONTHLY}
          min={0}
          max={100000}
          presets={SALARY_PRESETS}
          note={type === 'self' ? 'Self-employed foreigners have a minimum monthly premium of ~₩142,810.' : undefined}
        />
      </Card>

      <Card className="!p-6">
        <div className="text-center">
          <div className="mb-1 text-xs font-bold text-[var(--sub)]">Your Monthly Premium</div>
          <div className="text-[38px] font-extrabold tracking-tight text-[var(--primary-dark)] tabular-nums">{won(premium)}</div>
          <div className="mt-1 text-sm text-[var(--sub)]">
            {type === 'employee' ? 'Your share (employer pays the same)' : 'Total (you pay full amount)'}
          </div>
          <RealityLine amount={premium} label="Monthly premium" labelEn="Monthly premium" />
        </div>
        <ResultShare title="Korea Health Insurance Calculator" summary={summary} />
      </Card>

      <EnNextSteps from="/en/health-insurance" params={{ salary, type }} />

      <Card>
        <SectionTitle num="2">Breakdown</SectionTitle>
        <div className="flex flex-col gap-2.5 text-[13.5px]">
          {type === 'employee' ? (
            <>
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">Health Insurance ({(HI_RATE * 100).toFixed(3)}%)</span><span className="font-bold">{won(empHI)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">Long-term Care ({(LTC_RATE * 100).toFixed(2)}% of HI)</span><span className="font-bold">{won(empLTC)}</span></div>
              <div className="flex justify-between border-t border-[var(--line)] pt-2.5"><span className="font-bold">Your Share</span><span className="font-extrabold text-[var(--primary-dark)]">{won(empTotal)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">Employer also pays</span><span className="font-bold">{won(empTotal)}</span></div>
            </>
          ) : (
            <>
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">Health Insurance (full)</span><span className="font-bold">{won(selfHI)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">Long-term Care</span><span className="font-bold">{won(selfHI * LTC_RATE)}</span></div>
              {selfHI + selfHI * LTC_RATE < selfMin && (
                <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">Minimum floor applied</span><span className="font-bold text-amber-600">↑ {won(selfMin)}</span></div>
              )}
              <div className="flex justify-between border-t border-[var(--line)] pt-2.5"><span className="font-bold">Total</span><span className="font-extrabold text-[var(--primary-dark)]">{won(selfTotal)}</span></div>
            </>
          )}
        </div>
      </Card>

      <Card>
        <SectionTitle num="3">What NHI Covers</SectionTitle>
        <div className="flex flex-col gap-2 text-[13px]">
          {[
            ['Outpatient (clinic/hospital)', '30% copay', 'You pay 30%, NHI covers 70%'],
            ['Inpatient (hospitalization)', '20% copay', 'You pay 20%, NHI covers 80%'],
            ['Pharmacy (prescriptions)', '30% copay', 'With doctor\'s prescription'],
            ['Dental (basic)', 'Partially covered', 'Scaling 1x/year free, fillings covered'],
            ['Health checkup', 'Free', 'General checkup every 1-2 years'],
            ['MRI / CT scan', '30-60% copay', 'When medically necessary'],
          ].map(([item, copay, note]) => (
            <div key={item as string} className="bg-[var(--bg)] rounded-xl p-3">
              <div className="flex justify-between items-center mb-0.5">
                <span className="font-bold text-sm">{item}</span>
                <span className="text-xs font-bold text-[var(--primary-dark)]">{copay}</span>
              </div>
              <div className="text-[11px] text-[var(--sub)]">{note}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">📖 Health Insurance for Foreigners</h2>
        <div className="text-sm text-[#4E5968] leading-relaxed flex flex-col gap-2">
          <p><b>Employees:</b> Automatically enrolled through your employer. Premium is {(HI_RATE * 100).toFixed(3)}% of monthly salary, split 50/50 with your employer. Long-term care insurance ({(LTC_RATE * 100).toFixed(2)}% of HI premium) is added on top.</p>
          <p><b>Self-employed / Visa holders:</b> You pay the full premium yourself (both employee and employer portions). A minimum monthly premium applies regardless of income.</p>
          <p><b>Tip:</b> Keep your NHI card with you. Show it at any hospital or clinic for the insured rate. Without it, you&apos;ll pay the full uninsured price (2-3x more).</p>
        </div>
      </Card>
    </>
  );
}

'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultShare from '@/components/ResultShare';
import RealityLine from '@/components/RealityLine';
import { won } from '@/utils/krwEn';
import { getEnParam, getEnStr, useEnParams, useEnCalcSync } from '@/utils/enCalc';

type Season = 'regular' | 'summer' | 'winter';

function calcBill(kwh: number, season: Season) {
  // Tier boundaries differ by season
  const tiers = season === 'summer'
    ? [300, 450]  // Summer: wider bands
    : [200, 400]; // Regular & Winter

  const rates = [120.0, 214.6, 307.3];

  // Base fee depends on total usage (uses regular boundaries for base fee)
  const baseFee = kwh <= 200 ? 910 : kwh <= 400 ? 1600 : 7300;

  // Calculate tiered energy charge
  const tierUsage = [0, 0, 0];
  const tierCost = [0, 0, 0];
  let remaining = kwh;

  // Tier 1
  const t1 = Math.min(remaining, tiers[0]);
  tierUsage[0] = t1;
  tierCost[0] = t1 * rates[0];
  remaining -= t1;

  // Tier 2
  const t2 = Math.min(remaining, tiers[1] - tiers[0]);
  tierUsage[1] = t2;
  tierCost[1] = t2 * rates[1];
  remaining -= t2;

  // Tier 3
  tierUsage[2] = remaining;
  tierCost[2] = remaining * rates[2];

  const energyCharge = tierCost[0] + tierCost[1] + tierCost[2];
  const subtotal = baseFee + energyCharge;
  const vat = Math.floor(subtotal * 0.1);
  const fund = Math.floor(subtotal * 0.037);
  const total = subtotal + vat + fund;

  return { baseFee, tierUsage, tierCost, rates, tiers, energyCharge, subtotal, vat, fund, total };
}

const KWH_PRESETS = [
  { label: '100', value: 100 },
  { label: '200', value: 200 },
  { label: '300', value: 300 },
  { label: '400', value: 400 },
  { label: '500', value: 500 },
  { label: '700', value: 700 },
];

const SEASON_LABEL: Record<Season, string> = { regular: 'Regular', summer: 'Summer (Jul–Aug)', winter: 'Winter' };

export default function ElectricCalcEn() {
  const [kwh, setKwh] = useState(300);
  const [season, setSeason] = useState<Season>('regular');

  useEnParams(p => {
    const k = getEnParam(p, 'kwh', 0, 5000); if (k !== undefined) setKwh(k);
    const s = getEnStr(p, 'season');
    if (s === 'regular' || s === 'summer' || s === 'winter') setSeason(s);
  });

  const result = calcBill(kwh, season);
  const maxBar = Math.max(...result.tierCost, 1);

  useEnCalcSync('/en/electricity', { kwh, season }, `Electricity ${won(result.total)} (${SEASON_LABEL[season]})`);

  const summary = `${kwh} kWh · ${SEASON_LABEL[season]} → ${won(result.total)}/month`;

  return (
    <>
      <Card>
        <SectionTitle num="1">Monthly Usage</SectionTitle>
        <NumberField
          className="mb-0"
          label="Electricity Usage"
          hint={`${kwh.toLocaleString('en-US')} kWh`}
          value={kwh}
          onChange={setKwh}
          unit="kWh"
          min={0}
          max={5000}
          presets={KWH_PRESETS}
          slider={{ min: 50, max: 1000, step: 10, minLabel: '50 kWh', maxLabel: '1,000 kWh' }}
        />
      </Card>

      <Card>
        <SectionTitle num="2">Season</SectionTitle>
        <OptionChips<Season>
          columns={3}
          value={season}
          onChange={setSeason}
          options={[
            { value: 'regular', label: 'Regular' },
            { value: 'summer', label: 'Summer' },
            { value: 'winter', label: 'Winter' },
          ]}
        />
        <p className="m-0 mt-2 text-[11px] leading-relaxed text-[var(--sub)]">
          Summer (Jul–Aug) widens the tier boundaries to 300 / 450 kWh. Regular and winter use 200 / 400 kWh.
        </p>
      </Card>

      <Card className="!p-6">
        <div className="mb-4 text-center">
          <div className="text-[10px] font-bold uppercase text-[var(--sub)]">Estimated Monthly Bill</div>
          <div className="text-[38px] font-extrabold tracking-tight text-[var(--primary-dark)] tabular-nums">
            {won(result.total)}
          </div>
        </div>

        <div className="mb-4 flex flex-col gap-2">
          {['Tier 1', 'Tier 2', 'Tier 3'].map((label, i) => (
            <div key={i}>
              <div className="mb-0.5 flex justify-between gap-2 text-xs">
                <span className="text-[var(--sub)]">{label} ({i === 0 ? `0-${result.tiers[0]}` : i === 1 ? `${result.tiers[0] + 1}-${result.tiers[1]}` : `${result.tiers[1] + 1}+`} kWh) @ {result.rates[i]}/kWh</span>
                <span className="font-bold">{result.tierUsage[i]} kWh</span>
              </div>
              <div className="h-5 w-full overflow-hidden rounded-lg bg-[var(--bg)]">
                <div
                  className="flex h-full items-center justify-end rounded-lg pr-2 text-[10px] font-bold text-white"
                  style={{
                    width: `${Math.max((result.tierCost[i] / maxBar) * 100, 0)}%`,
                    backgroundColor: i === 0 ? '#3b82f6' : i === 1 ? '#f59e0b' : '#ef4444',
                    minWidth: result.tierCost[i] > 0 ? '40px' : '0',
                  }}
                >
                  {result.tierCost[i] > 0 ? `${Math.round(result.tierCost[i]).toLocaleString()}` : ''}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-1.5 border-t border-[var(--line)] pt-3 text-sm">
          <div className="flex justify-between gap-3"><span className="text-[var(--sub)]">Base Fee (기본요금)</span><span className="font-bold tabular-nums">{result.baseFee.toLocaleString()} won</span></div>
          <div className="flex justify-between gap-3"><span className="text-[var(--sub)]">Energy Charge (전력량요금)</span><span className="font-bold tabular-nums">{Math.round(result.energyCharge).toLocaleString()} won</span></div>
          <div className="flex justify-between gap-3"><span className="text-[var(--sub)]">VAT 10% (부가세)</span><span className="font-bold tabular-nums">{result.vat.toLocaleString()} won</span></div>
          <div className="flex justify-between gap-3"><span className="text-[var(--sub)]">Industry Fund 3.7% (전력산업기반기금)</span><span className="font-bold tabular-nums">{result.fund.toLocaleString()} won</span></div>
          <div className="mt-1 flex justify-between gap-3 border-t border-[var(--line)] pt-2"><span className="font-extrabold">Total (합계)</span><span className="font-extrabold text-[var(--primary-dark)] tabular-nums">{result.total.toLocaleString()} won</span></div>
        </div>
        <RealityLine amount={result.total} label="Monthly bill" labelEn="Monthly bill" />
        <ResultShare title="Korea Electricity Bill Calculator" summary={summary} />
      </Card>

      <Card>
        <h2 className="mb-3 text-base font-extrabold">Understanding Korean Electricity Bills</h2>
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-[#4E5968]">
          <p><b>Why summer bills spike:</b> Korea uses a progressive tier system (누진제) where the per-kWh rate increases dramatically with usage. A typical household uses 200-300 kWh normally, but air conditioning can push usage to 500+ kWh, hitting the expensive third tier at 307.3/kWh. The base fee also jumps from 1,600 to 7,300 above 400 kWh.</p>
          <p><b>AC power consumption tips:</b> A standard wall-mounted AC uses 800-1,200W. Running it 8 hours/day for a month adds ~200-300 kWh. Use inverter (인버터) models which are 30-50% more efficient. Set temperature to 26-28C and use a fan alongside your AC.</p>
          <p><b>How to read your bill:</b> Your bill arrives monthly from KEPCO (한국전력). Key items: 기본요금 (base fee), 전력량요금 (energy charge per tier), 부가가치세 (VAT), 전력산업기반기금 (industry fund). Most apartments include electricity in the management fee (관리비).</p>
          <p><b>한전 (KEPCO) app:</b> Download the KEPCO app to check real-time usage, pay bills, and see your consumption history. You can also set up auto-pay (자동이체). The app is available in Korean only but is straightforward to navigate.</p>
        </div>
      </Card>
    </>
  );
}

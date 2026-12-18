'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultShare from '@/components/ResultShare';
import EnNextSteps from '@/components/EnNextSteps';
import { getEnParam, useEnParams, useEnCalcSync } from '@/utils/enCalc';

const tippingByCountry = [
  { country: 'South Korea', flag: '🇰🇷', tip: '0%', note: 'Not expected' },
  { country: 'Japan', flag: '🇯🇵', tip: '0%', note: 'Can be offensive' },
  { country: 'China', flag: '🇨🇳', tip: '0%', note: 'Not customary' },
  { country: 'USA', flag: '🇺🇸', tip: '15-20%', note: 'Expected' },
  { country: 'Canada', flag: '🇨🇦', tip: '15-20%', note: 'Expected' },
  { country: 'UK', flag: '🇬🇧', tip: '10-15%', note: 'Appreciated' },
  { country: 'France', flag: '🇫🇷', tip: '5-10%', note: 'Service included' },
  { country: 'Germany', flag: '🇩🇪', tip: '5-10%', note: 'Round up' },
  { country: 'Australia', flag: '🇦🇺', tip: '0-10%', note: 'Not expected' },
  { country: 'Thailand', flag: '🇹🇭', tip: '10%', note: 'Appreciated' },
];

export default function TipCalc() {
  const [bill, setBill] = useState(50000);
  const [tipPercent, setTipPercent] = useState(0);
  const [people, setPeople] = useState(1);

  useEnParams(p => {
    const a = getEnParam(p, 'bill', 0, 1e9); if (a !== undefined) setBill(a);
    const b = getEnParam(p, 'tipPercent', 0, 100); if (b !== undefined) setTipPercent(b);
    const c = getEnParam(p, 'people', 1, 100); if (c !== undefined) setPeople(c);
  });

  const billVal = bill || 0;
  const peopleVal = people || 1;
  const tipAmount = Math.round(billVal * (tipPercent / 100));
  const total = billVal + tipAmount;
  const perPerson = Math.round(total / peopleVal);
  // Korean cash has no 1-won coin: the smallest coin is ₩10, so cash totals round to 10.
  const cashTotal = Math.round(total / 10) * 10;
  const usStyleTotal = billVal + Math.round(billVal * 0.2);

  const tipOptions = [0, 5, 10, 15, 20];

  useEnCalcSync('/en/tip-calculator', { bill, tipPercent, people }, `Tip ${tipAmount.toLocaleString()} · total ${total.toLocaleString()} KRW`);
  const summary = `Bill ${billVal.toLocaleString()} + ${tipPercent}% tip · ${peopleVal} ${peopleVal === 1 ? 'person' : 'people'} → ${perPerson.toLocaleString()} KRW each`;

  return (
    <>
      <Card className="!p-5 !bg-[var(--primary)] !text-white">
        <div className="text-center">
          <div className="text-lg font-extrabold mb-1">Korea = No Tipping Required</div>
          <p className="text-sm opacity-90">Tipping is NOT part of Korean culture. Service charges are included in prices. You do not need to tip at restaurants, cafes, taxis, or hotels in Korea.</p>
        </div>
      </Card>

      <Card>
        <SectionTitle num="1">Tip Calculator</SectionTitle>
        <p className="text-xs text-[var(--sub)] mb-3">While tipping is not needed in Korea, use this calculator when traveling to countries where tipping is expected.</p>
        <NumberField
          className="mb-4"
          label="Bill Amount (KRW)"
          value={bill}
          onChange={setBill}
          unit="₩"
          thousand
          min={0}
          max={1e9}
          presets={[{ label: '₩30,000', value: 30000 }, { label: '₩50,000', value: 50000 }, { label: '₩100,000', value: 100000 }]}
        />
        <OptionChips<number>
          className="mb-4"
          label="Tip Percentage"
          columns={5}
          value={tipPercent}
          onChange={setTipPercent}
          options={tipOptions.map(p => ({ value: p, label: `${p}%` }))}
        />
        <NumberField
          label="Number of People"
          value={people}
          onChange={setPeople}
          unit="people"
          min={1}
          max={50}
          presets={[{ label: '1', value: 1 }, { label: '2', value: 2 }, { label: '4', value: 4 }]}
        />
      </Card>

      <Card className="!p-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-[var(--bg)] rounded-xl p-4 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold uppercase">Tip</div>
            <div className="text-[24px] font-extrabold text-[var(--primary-dark)]">{tipAmount.toLocaleString()}</div>
            <div className="text-xs text-[var(--sub)]">KRW</div>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-4 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold uppercase">Total</div>
            <div className="text-[24px] font-extrabold text-[var(--primary-dark)]">{total.toLocaleString()}</div>
            <div className="text-xs text-[var(--sub)]">KRW</div>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-4 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold uppercase">Per Person</div>
            <div className="text-[20px] font-extrabold text-[var(--primary-dark)] sm:text-[24px]">{perPerson.toLocaleString()}</div>
            <div className="text-xs text-[var(--sub)]">KRW</div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-1.5 rounded-xl bg-[#FFF9EC] p-3 text-xs sm:grid-cols-2">
          <div className="font-semibold text-[#8A5300]">
            🇰🇷 In Korea: <span className="font-extrabold">₩{billVal.toLocaleString()}</span> — tip ₩0
          </div>
          <div className="font-semibold text-[var(--sub)]">
            🇺🇸 With a 20% US tip: <span className="font-extrabold text-[var(--ink)]">₩{usStyleTotal.toLocaleString()}</span> (+₩{(usStyleTotal - billVal).toLocaleString()})
          </div>
          <div className="text-[11px] font-medium text-[var(--sub)] sm:col-span-2">
            Paying cash? Korean won has no 1-won coin — the smallest is ₩10, so cash totals round to <span className="font-bold text-[var(--ink)]">₩{cashTotal.toLocaleString()}</span>. Card payments can be exact.
          </div>
        </div>
        <ResultShare title="Tip Calculator" summary={summary} />
      </Card>

      <EnNextSteps from="/en/tip-calculator" params={{ bill, tipPercent, people }} />

      <Card className="!bg-[#FFF9EC] !border !border-[#FFE0A3]">
        <h2 className="mb-3 text-base font-extrabold text-[var(--ink)]">🇰🇷 How paying works in Korea</h2>
        <div className="flex flex-col gap-2.5 text-sm leading-relaxed text-[#4E5968]">
          <p className="m-0"><b className="text-[var(--ink)]">Tipping: 0%.</b> Service is built into the price at restaurants, cafes, taxis and hotels. Leaving extra money on the table can confuse staff — they may run after you to give it back.</p>
          <p className="m-0"><b className="text-[var(--ink)]">Splitting the bill: 더치페이 (or N빵).</b> When friends eat together, one person pays and everyone sends their share on the spot by KakaoPay or Toss. It is completely normal — nobody waits for the next round to even out.</p>
          <p className="m-0"><b className="text-[var(--ink)]">At the counter (계산대):</b> say <b>카드</b> (card) or <b>현금</b> (cash) — most places take card, and the receipt is offered by default. Some upscale or hotel restaurants add a 10% service charge automatically; it will be printed on the bill, so you do not tip on top.</p>
          <p className="m-0"><b className="text-[var(--ink)]">Cash rounding:</b> the smallest Korean coin is ₩10 (there is no ₩1 coin), so cash payments are rounded to the nearest ₩10. In supermarkets, plastic bags cost about ₩100–500 extra.</p>
        </div>
      </Card>

      <Card>
        <SectionTitle num="2">Tipping Customs by Country</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[10px] text-[var(--sub)] uppercase">
                <th className="pb-2">Country</th>
                <th className="pb-2 text-center">Tip</th>
                <th className="pb-2 text-right">Note</th>
              </tr>
            </thead>
            <tbody>
              {tippingByCountry.map((c, i) => (
                <tr key={i} className="border-t border-[var(--line)]">
                  <td className="py-2 text-xs font-bold">{c.flag} {c.country}</td>
                  <td className="py-2 text-xs text-center">{c.tip}</td>
                  <td className="py-2 text-xs text-right text-[var(--sub)]">{c.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">Guide: Tipping Culture in Korea</h2>
        <div className="text-sm text-[#4E5968] leading-relaxed flex flex-col gap-3">
          <p><b>Why Koreans don&apos;t tip</b>: In Korea, good service is considered part of the job, not something that requires extra payment. Prices at restaurants, cafes, and hotels already include service. Attempting to tip can sometimes cause confusion or even embarrassment.</p>
          <p><b>When tipping IS appreciated</b>: While never expected, a small tip may be appreciated in a few situations: exceptional service at high-end international hotels, private tour guides, or golf caddies (typically 20,000-50,000 KRW). Even then, it is a bonus, not an obligation.</p>
          <p><b>Delivery drivers (배달)</b>: Delivery apps like Baemin and Coupang Eats do not have a tipping feature. Delivery drivers do not expect tips. However, some apps have recently introduced optional &quot;delivery appreciation&quot; features.</p>
          <p><b>Taxis</b>: Never tip taxi drivers in Korea. Simply pay the metered fare. You can pay by T-money card, credit card, or cash. Rounding up to the nearest 1,000 KRW is common for convenience but is not considered a tip.</p>
          <p><b>Hair salons and spas</b>: No tipping at Korean hair salons (미용실), jjimjilbangs (찜질방), or spas. The listed price is what you pay. Some upscale salons may add a service charge to the bill automatically.</p>
          <p><b>Restaurants (식당)</b>: No tip needed at any type of restaurant in Korea, from street food stalls to fine dining. Some high-end restaurants in tourist areas catering to foreigners may add a 10% service charge, but this is rare and already included in the bill.</p>
        </div>
      </Card>
    </>
  );
}

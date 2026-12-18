'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultShare from '@/components/ResultShare';
import EnNextSteps from '@/components/EnNextSteps';
import { getEnParam, getEnBool, useEnParams, useEnCalcSync } from '@/utils/enCalc';

const commonRoutes = [
  { from: 'Seoul Station', to: 'Gangnam', km: 13, line: 'Line 4 + Line 2' },
  { from: 'Hongdae', to: 'Myeongdong', km: 7, line: 'Line 2 + Line 4' },
  { from: 'Incheon Airport', to: 'Seoul Station', km: 58, line: 'AREX' },
  { from: 'Itaewon', to: 'Dongdaemun', km: 6, line: 'Line 6 + Line 4' },
  { from: 'Gangnam', to: 'Jamsil', km: 7, line: 'Line 2' },
  { from: 'Hongdae', to: 'Gangnam', km: 16, line: 'Line 2' },
  { from: 'Seoul Station', to: 'Yongsan', km: 2, line: 'Line 1' },
  { from: 'Sinchon', to: 'Yeouido', km: 8, line: 'Line 2 + Line 5' },
];

function calcFare(distKm: number, isTmoney: boolean): number {
  const baseFare = isTmoney ? 1250 : 1350;
  if (distKm <= 10) return baseFare;
  let extra = 0;
  if (distKm <= 50) {
    extra = Math.ceil((distKm - 10) / 5) * 100;
  } else {
    extra = Math.ceil((50 - 10) / 5) * 100;
    extra += Math.ceil((distKm - 50) / 8) * 100;
  }
  return baseFare + extra;
}

const DIST_PRESETS = [
  { label: '7 km', value: 7 },
  { label: '10 km', value: 10 },
  { label: '16 km', value: 16 },
  { label: '30 km', value: 30 },
  { label: '58 km', value: 58 },
];

export default function SubwayCalc() {
  const [distance, setDistance] = useState(10);
  const [isTmoney, setIsTmoney] = useState(true);
  const [rides, setRides] = useState(40);

  useEnParams(p => {
    const d = getEnParam(p, 'distance', 0, 200); if (d !== undefined) setDistance(d);
    const t = getEnBool(p, 'isTmoney'); if (t !== undefined) setIsTmoney(t);
    const r = getEnParam(p, 'rides', 0, 300); if (r !== undefined) setRides(Math.round(r));
  });

  const dist = distance || 0;
  const fare = calcFare(dist, isTmoney);
  const travelMin = Math.round(dist * 2.5);
  const approxStations = Math.max(1, Math.round(dist / 1.5));

  const ridesVal = Math.max(0, rides || 0);
  const tmoneyFare = calcFare(dist, true);
  const singleFare = calcFare(dist, false);
  const monthlyTmoney = ridesVal * tmoneyFare;
  const monthlySingle = ridesVal * singleFare;
  const monthlySavings = monthlySingle - monthlyTmoney;

  useEnCalcSync('/en/subway', { distance, isTmoney, rides }, `Subway fare ${fare.toLocaleString()} KRW (${dist} km)`);
  const summary = `${dist} km · ${isTmoney ? 'T-money' : 'Single ticket'} → ${fare.toLocaleString()} KRW · ~${travelMin} min`;

  return (
    <>
      <Card>
        <SectionTitle num="1">Distance &amp; Card Type</SectionTitle>
        <NumberField
          className="mb-4"
          label="Distance"
          hint={`~${travelMin} min · ~${approxStations} stations`}
          value={distance}
          onChange={setDistance}
          unit="km"
          min={0}
          max={200}
          presets={DIST_PRESETS}
        />
        <OptionChips<string>
          label="Card Type"
          columns={2}
          value={isTmoney ? 'tmoney' : 'single'}
          onChange={v => setIsTmoney(v === 'tmoney')}
          options={[
            { value: 'tmoney', label: 'T-money Card' },
            { value: 'single', label: 'Single Ticket' },
          ]}
        />
      </Card>

      <Card className="!p-6">
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-xl bg-[var(--bg)] p-3 text-center">
            <div className="text-[10px] font-bold uppercase text-[var(--sub)]">Fare</div>
            <div className="text-[24px] font-extrabold text-[var(--primary-dark)] tabular-nums sm:text-[28px]">{fare.toLocaleString()}</div>
            <div className="text-xs text-[var(--sub)]">KRW</div>
          </div>
          <div className="rounded-xl bg-[var(--bg)] p-3 text-center">
            <div className="text-[10px] font-bold uppercase text-[var(--sub)]">Travel Time</div>
            <div className="text-[24px] font-extrabold text-[var(--primary-dark)] tabular-nums sm:text-[28px]">~{travelMin}</div>
            <div className="text-xs text-[var(--sub)]">minutes</div>
          </div>
          <div className="rounded-xl bg-[var(--bg)] p-3 text-center">
            <div className="text-[10px] font-bold uppercase text-[var(--sub)]">Stations</div>
            <div className="text-[24px] font-extrabold text-[var(--primary-dark)] tabular-nums sm:text-[28px]">~{approxStations}</div>
            <div className="text-xs text-[var(--sub)]">approx.</div>
          </div>
        </div>
        {!isTmoney && (
          <p className="mt-3 text-center text-xs text-[var(--sub)]">Single ticket includes a refundable deposit of 500 KRW.</p>
        )}
        <ResultShare title="Seoul Subway Fare Calculator" summary={summary} />
      </Card>

      <Card>
        <SectionTitle num="2">Common Routes &amp; Fares</SectionTitle>
        <div className="mb-2 flex flex-wrap gap-1.5">
          {commonRoutes.slice(0, 5).map(r => (
            <button
              key={`${r.from}-${r.to}`}
              type="button"
              onClick={() => setDistance(r.km)}
              className="min-h-[40px] cursor-pointer rounded-xl border-[1.5px] border-[var(--line)] bg-white px-2.5 text-[11.5px] font-bold text-[var(--sub)] transition-all hover:border-[var(--primary)] hover:text-[var(--primary-dark)]"
            >
              {r.from} → {r.to}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[10px] uppercase text-[var(--sub)]">
                <th className="pb-2">Route</th>
                <th className="pb-2 text-center">km</th>
                <th className="pb-2 text-right">T-money</th>
              </tr>
            </thead>
            <tbody>
              {commonRoutes.map((r, i) => (
                <tr key={i} className="border-t border-[var(--line)]">
                  <td className="py-2 text-xs font-bold">{r.from} &rarr; {r.to}</td>
                  <td className="py-2 text-center text-xs text-[var(--sub)]">{r.km}</td>
                  <td className="py-2 text-right text-xs font-bold tabular-nums">{calcFare(r.km, true).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <SectionTitle num="3">Monthly Commute Planner</SectionTitle>
        <div className="mb-3 grid grid-cols-3 gap-1.5 rounded-xl bg-[var(--primary-weak)] p-2 text-center text-[10.5px] font-bold leading-snug text-[var(--primary-dark)]">
          <div>1 · Tap on<br /><span className="font-semibold text-[#4E5968]">T-money card</span></div>
          <div>2 · Transfer<br /><span className="font-semibold text-[#4E5968]">free within 30 min</span></div>
          <div>3 · Tap off<br /><span className="font-semibold text-[#4E5968]">up to 4 transfers</span></div>
        </div>
        <NumberField
          className="mb-4"
          label="One-way rides per month"
          hint="commuting both ways · 20 workdays = 40 rides"
          value={rides}
          onChange={setRides}
          unit="rides"
          min={0}
          max={300}
          presets={[{ label: '20', value: 20 }, { label: '40', value: 40 }, { label: '60', value: 60 }, { label: '80', value: 80 }]}
        />
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-[var(--bg)] p-3 text-center">
            <div className="text-[10px] font-bold uppercase text-[var(--sub)]">T-money / mo</div>
            <div className="text-[19px] font-extrabold tabular-nums text-[var(--primary-dark)]">{monthlyTmoney.toLocaleString()}</div>
            <div className="text-[10px] text-[var(--sub)]">KRW</div>
          </div>
          <div className="rounded-xl bg-[var(--bg)] p-3 text-center">
            <div className="text-[10px] font-bold uppercase text-[var(--sub)]">Single / mo</div>
            <div className="text-[19px] font-extrabold tabular-nums text-[var(--primary-dark)]">{monthlySingle.toLocaleString()}</div>
            <div className="text-[10px] text-[var(--sub)]">KRW</div>
          </div>
          <div className="rounded-xl bg-[var(--green-weak)] p-3 text-center">
            <div className="text-[10px] font-bold uppercase text-[#00945A]">You save</div>
            <div className="text-[19px] font-extrabold tabular-nums text-[#00945A]">{monthlySavings.toLocaleString()}</div>
            <div className="text-[10px] text-[var(--sub)]">KRW / mo</div>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[#4E5968]">
          T-money is 100 KRW cheaper per ride, and your transfers between subway and bus are free when you tap within 30 minutes (up to 4 transfers on one fare). At {ridesVal} rides a month that is <b>{monthlySavings.toLocaleString()} KRW a month</b>, or <b>{(monthlySavings * 12).toLocaleString()} KRW a year</b>, compared with single tickets.
        </p>
      </Card>

      <Card>
        <h2 className="mb-3 text-base font-extrabold">Guide: Using Seoul Metro</h2>
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-[#4E5968]">
          <p><b>T-money Card (티머니)</b>: A rechargeable transit card available at every convenience store (GS25, CU, 7-Eleven) for 2,500 KRW. It saves 100 KRW per ride compared to single tickets and works on buses too. You can refund the remaining balance at convenience stores when leaving Korea.</p>
          <p><b>Free transfers</b>: When you tap your T-money card, transfers between subway and bus are free within 30 minutes of tapping off. You can transfer up to 4 times on a single fare. This makes T-money essential for cost-effective travel.</p>
          <p><b>Last train times</b>: Most lines run from approximately 5:30 AM to midnight. Last trains typically depart terminal stations around 11:00-11:30 PM. On Friday and Saturday nights, some lines extend service by about 1 hour. Always check the Kakao Metro or Naver Map app for exact times.</p>
          <p><b>Useful apps</b>: Kakao Metro (subway-only navigation), Naver Map (comprehensive transit + walking), KakaoMap (similar to Naver Map). All three work well in English. Google Maps has limited transit data in Korea, so use Naver Map or KakaoMap instead.</p>
          <p><b>Fare structure</b>: The base fare (1,250 KRW with T-money) covers the first 10 km. After that, 100 KRW is added for every 5 km up to 50 km, and 100 KRW for every 8 km beyond 50 km. Children (6-12) and teens (13-18) get discounted fares.</p>
          <p><b>Tips for tourists</b>: Consider the Seoul Metro 1-day pass (5,000 KRW) or multi-day passes if you plan heavy subway use. The Discover Seoul Pass also includes unlimited transit. During rush hours (7:30-9:00 AM, 6:00-7:30 PM), trains are very crowded - plan accordingly.</p>
        </div>
      </Card>

      <EnNextSteps from="/en/subway" params={{ distance, isTmoney, rides }} />
    </>
  );
}

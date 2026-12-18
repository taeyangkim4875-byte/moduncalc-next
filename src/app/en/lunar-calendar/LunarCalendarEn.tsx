'use client';

import { useState, useMemo } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultShare from '@/components/ResultShare';
import EnNextSteps from '@/components/EnNextSteps';
import { useEnCalcSync } from '@/utils/enCalc';

interface Holiday {
  name: string;
  korean: string;
  solarDate: string;
  /** 연휴 시작·끝 (공휴일 범위) */
  startDate: string;
  endDate: string;
  lunarDate: string;
  description: string;
  /** 설·추석처럼 가족이 모이는 명절 */
  customs?: string;
  daysOff: number;
  category: 'lunar' | 'national';
  substitute: boolean;
}

/**
 * 2026년 공휴일 (PublicHolidayCalc 의 HOLIDAYS_2026 과 같은 날짜 범위).
 * 설날은 2/17(화)이 본날이고 연휴는 2/16~18, 추석은 9/25(금)이 본날이고 연휴는 9/24~26.
 */
const holidays2026: Holiday[] = [
  { name: "New Year's Day", korean: '신정', solarDate: '2026-01-01', startDate: '2026-01-01', endDate: '2026-01-01', lunarDate: '-', description: 'Solar New Year. Koreans celebrate Seollal (lunar new year) more, but January 1 is still a public holiday.', daysOff: 1, category: 'national', substitute: false },
  { name: 'Seollal (Korean New Year)', korean: '설날', solarDate: '2026-02-17', startDate: '2026-02-16', endDate: '2026-02-18', lunarDate: '1/1', description: 'Korean Lunar New Year and the biggest family gathering of the year. The three-day break runs Feb 16–18, 2026.', customs: 'Families perform ancestral rites (차례) at home, bow to elders (세배) and receive blessing money (세뱃돈), then eat tteokguk (rice-cake soup) — the saying goes that eating a bowl makes you one year older. Children wear hanbok and play yutnori.', daysOff: 3, category: 'lunar', substitute: true },
  { name: 'Independence Movement Day', korean: '삼일절', solarDate: '2026-03-01', startDate: '2026-03-01', endDate: '2026-03-01', lunarDate: '-', description: 'Commemorates the March 1, 1919 independence movement against Japanese colonial rule. You will see the Korean flag (태극기) on buildings across the country.', daysOff: 1, category: 'national', substitute: true },
  { name: "Children's Day", korean: '어린이날', solarDate: '2026-05-05', startDate: '2026-05-05', endDate: '2026-05-05', lunarDate: '-', description: "A day for children's happiness. Theme parks, zoos and playgrounds are packed — book tickets in advance if you go anywhere.", daysOff: 1, category: 'national', substitute: true },
  { name: "Buddha's Birthday", korean: '부처님 오신 날', solarDate: '2026-05-24', startDate: '2026-05-24', endDate: '2026-05-24', lunarDate: '4/8', description: 'Celebrates the birth of Buddha. Temples are covered in colorful lotus lanterns, and Jogyesa in Seoul is spectacular during the lantern festival.', daysOff: 1, category: 'lunar', substitute: true },
  { name: 'Memorial Day', korean: '현충일', solarDate: '2026-06-06', startDate: '2026-06-06', endDate: '2026-06-06', lunarDate: '-', description: 'Honors those who died in military service. A siren sounds at 10:00 AM for a minute of silence nationwide — you may see people bow their heads on the street.', daysOff: 1, category: 'national', substitute: false },
  { name: 'Liberation Day', korean: '광복절', solarDate: '2026-08-15', startDate: '2026-08-15', endDate: '2026-08-15', lunarDate: '-', description: "Celebrates Korea's liberation from Japanese colonial rule in 1945. National flags appear on buildings and some palaces and museums offer free admission.", daysOff: 1, category: 'national', substitute: true },
  { name: 'Chuseok', korean: '추석', solarDate: '2026-09-25', startDate: '2026-09-24', endDate: '2026-09-26', lunarDate: '8/15', description: 'Korean harvest thanksgiving and the other big family holiday of the year. The three-day break runs Sep 24–26, 2026.', customs: 'Families travel to their hometowns, hold ancestral rites (차례) and visit ancestral graves (성묘). They share songpyeon (half-moon rice cakes) and seasonal fruit — holiday traffic can turn a 3-hour drive into 8+ hours, and KTX tickets sell out weeks ahead.', daysOff: 3, category: 'lunar', substitute: true },
  { name: 'National Foundation Day', korean: '개천절', solarDate: '2026-10-03', startDate: '2026-10-03', endDate: '2026-10-03', lunarDate: '-', description: 'Celebrates the legendary founding of Gojoseon, the first Korean kingdom, in 2333 BC.', daysOff: 1, category: 'national', substitute: true },
  { name: 'Hangeul Day', korean: '한글날', solarDate: '2026-10-09', startDate: '2026-10-09', endDate: '2026-10-09', lunarDate: '-', description: 'Celebrates the creation of the Korean alphabet by King Sejong the Great in 1443. A great day to start learning to read Hangeul.', daysOff: 1, category: 'national', substitute: true },
  { name: 'Christmas', korean: '크리스마스', solarDate: '2026-12-25', startDate: '2026-12-25', endDate: '2026-12-25', lunarDate: '-', description: "A public holiday in Korea. More of a couples' date and shopping holiday than a family gathering day.", daysOff: 1, category: 'national', substitute: false },
];

const lunarMonths2026 = [
  { lunar: '1/1', solar: 'Feb 17', label: '1st Month (정월)' },
  { lunar: '2/1', solar: 'Mar 19', label: '2nd Month' },
  { lunar: '3/1', solar: 'Apr 17', label: '3rd Month' },
  { lunar: '4/1', solar: 'May 17', label: '4th Month' },
  { lunar: '5/1', solar: 'Jun 15', label: '5th Month' },
  { lunar: '6/1', solar: 'Jul 15', label: '6th Month' },
  { lunar: '7/1', solar: 'Aug 13', label: '7th Month' },
  { lunar: '8/1', solar: 'Sep 12', label: '8th Month' },
  { lunar: '9/1', solar: 'Oct 11', label: '9th Month' },
  { lunar: '10/1', solar: 'Nov 10', label: '10th Month' },
  { lunar: '11/1', solar: 'Dec 9', label: '11th Month' },
  { lunar: '12/1', solar: 'Jan 8 (2027)', label: '12th Month' },
];

type Filter = 'all' | 'lunar' | 'national';
type Side = 'before' | 'after';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parseLocal(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function fmt(d: Date): string {
  return `${MONTH_NAMES[d.getMonth()]} ${d.getDate()} (${DAY_NAMES[d.getDay()]})`;
}

/** 공휴일 앞/뒤로 연차를 붙였을 때의 연휴 기간과 총 일수. 주말은 자동으로 낀다. */
function extendBreak(startIso: string, endIso: string, leaveDays: number, side: Side) {
  const from = parseLocal(startIso);
  const to = parseLocal(endIso);
  let remaining = Math.max(0, Math.round(leaveDays));
  if (remaining > 0) {
    if (side === 'before') {
      const d = new Date(from);
      while (remaining > 0) {
        d.setDate(d.getDate() - 1);
        from.setTime(d.getTime());
        if (d.getDay() !== 0 && d.getDay() !== 6) remaining -= 1;
      }
    } else {
      const d = new Date(to);
      while (remaining > 0) {
        d.setDate(d.getDate() + 1);
        to.setTime(d.getTime());
        if (d.getDay() !== 0 && d.getDay() !== 6) remaining -= 1;
      }
    }
  }
  const totalDays = Math.round((to.getTime() - from.getTime()) / 86_400_000) + 1;
  return { from, to, totalDays };
}

export default function LunarCalendarEn() {
  const [selectedHoliday, setSelectedHoliday] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [bridgeIdx, setBridgeIdx] = useState<number | null>(null);
  const [leaveDays, setLeaveDays] = useState(2);
  const [side, setSide] = useState<Side>('after');

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const getDday = (dateStr: string) => {
    const target = parseLocal(dateStr);
    const diff = Math.round((target.getTime() - today.getTime()) / 86_400_000);
    if (diff === 0) return 'Today!';
    if (diff > 0) return `D-${diff}`;
    return `D+${Math.abs(diff)}`;
  };

  const nextHolidayIdx = useMemo(() => {
    const idx = holidays2026.findIndex(h => parseLocal(h.endDate) >= today);
    return idx === -1 ? holidays2026.length - 1 : idx;
  }, [today]);

  const nextHoliday = holidays2026[nextHolidayIdx];

  const visibleHolidays = useMemo(() => {
    return holidays2026
      .map((h, i) => ({ h, i }))
      .filter(({ h }) => filter === 'all' || h.category === filter);
  }, [filter]);

  const picked = selectedHoliday !== null ? holidays2026[selectedHoliday] : null;

  const activeBridgeIdx = bridgeIdx ?? nextHolidayIdx;
  const bridgeHoliday = holidays2026[activeBridgeIdx];
  const bridge = extendBreak(bridgeHoliday.startDate, bridgeHoliday.endDate, leaveDays, side);

  const summary = picked
    ? `${picked.name} (${picked.korean}) · ${picked.solarDate} · ${picked.daysOff} day${picked.daysOff > 1 ? 's' : ''} off`
    : `Next holiday: ${nextHoliday.name} on ${nextHoliday.solarDate}`;
  useEnCalcSync('/en/lunar-calendar', { holiday: picked?.name ?? nextHoliday.name }, summary);

  return (
    <>
      <Card className="!p-6">
        <div className="text-center">
          <div className="text-[10px] text-[var(--sub)] font-bold uppercase mb-1">Next Holiday</div>
          <div className="text-lg font-extrabold text-[var(--primary-dark)]">{nextHoliday.name}</div>
          <div className="text-[36px] font-extrabold text-[var(--primary)]">{getDday(nextHoliday.solarDate)}</div>
          <div className="text-sm text-[var(--sub)]">{parseLocal(nextHoliday.solarDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', weekday: 'long' })}</div>
        </div>
        <ResultShare title="Korean Lunar Calendar 2026" summary={summary} />
      </Card>

      <Card>
        <SectionTitle num="1">2026 Korean Holidays</SectionTitle>
        <OptionChips<Filter>
          className="mb-4"
          columns={3}
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: `All (${holidays2026.length})` },
            { value: 'lunar', label: 'Lunar customs' },
            { value: 'national', label: 'National days' },
          ]}
        />
        <div className="flex flex-col gap-2">
          {visibleHolidays.map(({ h, i }) => {
            const isPast = parseLocal(h.endDate) < today;
            const isOpen = selectedHoliday === i;
            return (
              <button
                key={h.name}
                type="button"
                onClick={() => setSelectedHoliday(isOpen ? null : i)}
                aria-expanded={isOpen}
                className={`w-full text-left p-3 rounded-xl border-[1.5px] transition-colors cursor-pointer ${isOpen ? 'border-[var(--primary)] bg-[var(--primary-weak)]' : 'border-[var(--line)] bg-white'} ${isPast ? 'opacity-50' : ''}`}
              >
                <div className="flex justify-between items-center gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-bold">{h.name}</div>
                    <div className="text-xs text-[var(--sub)]">{h.korean} {h.lunarDate !== '-' && `(Lunar ${h.lunarDate})`} · {h.daysOff} day{h.daysOff > 1 ? 's' : ''} off</div>
                  </div>
                  <div className="text-right flex-none">
                    <div className="text-xs font-bold text-[var(--primary)]">{getDday(h.solarDate)}</div>
                    <div className="text-[10px] text-[var(--sub)]">{parseLocal(h.solarDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                  </div>
                </div>
                {isOpen && (
                  <div className="mt-2 pt-2 border-t border-[var(--line)] text-xs text-[#4E5968] leading-relaxed">
                    <p className="m-0">{h.description}</p>
                    {h.customs && (
                      <p className="mt-2 mb-0 rounded-lg bg-white p-2.5 text-[#4E5968]">
                        <span className="font-extrabold text-[#8A5300]">🇰🇷 How Koreans celebrate: </span>
                        {h.customs}
                      </p>
                    )}
                    <p className="mt-1.5 mb-0 font-bold">
                      Days off: {h.daysOff} day{h.daysOff > 1 ? 's' : ''}
                      {h.startDate !== h.endDate && ` (${fmt(parseLocal(h.startDate))} – ${fmt(parseLocal(h.endDate))})`}
                    </p>
                    {h.substitute && (
                      <p className="mt-1 mb-0 text-[11px] text-[var(--primary-dark)]">
                        If it falls on a weekend, a substitute holiday (대체공휴일) is observed on the next weekday.
                      </p>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Bridging-day planner */}
      <Card>
        <SectionTitle num="2">Bridging Day Planner (징검다리 휴가)</SectionTitle>
        <p className="mb-3 text-xs leading-relaxed text-[var(--sub)]">
          Koreans call a day off squeezed between a holiday and the weekend a &quot;stepping-stone vacation&quot; (징검다리 휴가). Pick a 2026 holiday and how many annual-leave days you can attach — weekends join in for free.
        </p>
        <div className="mb-3 flex flex-wrap gap-1.5">
          {holidays2026.map((h, i) => (
            <button
              key={h.name}
              type="button"
              onClick={() => setBridgeIdx(i)}
              aria-pressed={activeBridgeIdx === i}
              className={`min-h-[40px] cursor-pointer rounded-xl border-[1.5px] px-2.5 text-[11.5px] font-bold transition-colors ${
                activeBridgeIdx === i
                  ? 'border-[var(--primary)] bg-[var(--primary-weak)] text-[var(--primary-dark)]'
                  : 'border-[var(--line)] bg-white text-[var(--sub)] hover:border-[var(--primary)]'
              }`}
            >
              {h.name.split(' (')[0]}
            </button>
          ))}
        </div>
        <div className="mb-4 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
          <NumberField
            label="Annual leave days to attach"
            value={leaveDays}
            onChange={setLeaveDays}
            unit="days"
            min={0}
            max={5}
            presets={[{ label: '0', value: 0 }, { label: '1', value: 1 }, { label: '2', value: 2 }, { label: '3', value: 3 }]}
          />
          <OptionChips<Side>
            label="Attach leave…"
            columns={2}
            value={side}
            onChange={setSide}
            options={[
              { value: 'before', label: 'Before' },
              { value: 'after', label: 'After' },
            ]}
          />
        </div>
        <div className="rounded-xl bg-[var(--primary-weak)] p-4 text-center">
          <div className="text-[11px] font-bold uppercase tracking-wide text-[var(--primary-dark)]">{bridgeHoliday.name} + {leaveDays} leave day{leaveDays === 1 ? '' : 's'}</div>
          <div className="mt-1 text-2xl font-extrabold text-[var(--primary-dark)]">{bridge.totalDays} days off</div>
          <div className="mt-1 text-xs font-semibold text-[#4E5968]">
            {fmt(bridge.from)} – {fmt(bridge.to)}
          </div>
          <div className="mt-1 text-[11px] text-[var(--sub)]">
            Holiday range: {fmt(parseLocal(bridgeHoliday.startDate))} – {fmt(parseLocal(bridgeHoliday.endDate))}
          </div>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-[var(--sub)]">
          Based on the 2026 holiday ranges above; weekends inside the span are included automatically. Substitute holidays can shift individual dates — check the official announcement before booking flights.
        </p>
      </Card>

      <Card>
        <SectionTitle num="3">Lunar Month Start Dates (2026)</SectionTitle>
        <div className="text-sm">
          <div className="grid grid-cols-3 gap-1 text-xs font-bold text-[var(--sub)] mb-2 px-1">
            <span>Lunar Month</span>
            <span className="text-center">Solar Date</span>
            <span className="text-right">Lunar 1st</span>
          </div>
          {lunarMonths2026.map((m, i) => (
            <div key={i} className="grid grid-cols-3 gap-1 py-1.5 px-1 border-b border-[var(--line)] last:border-b-0 text-xs">
              <span className="font-bold">{m.label}</span>
              <span className="text-center text-[var(--sub)]">{m.solar}</span>
              <span className="text-right text-[var(--sub)]">{m.lunar}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">📅 Why Korea Uses the Lunar Calendar</h2>
        <div className="text-sm text-[#4E5968] leading-relaxed flex flex-col gap-3">
          <p><b>Historical background:</b> Korea used the lunisolar calendar (음력, eumnyeok) for over 2,000 years. The Gregorian calendar (양력, yangnyeok) was officially adopted in 1896, but traditional customs remain tied to lunar dates. Many older Koreans still celebrate their birthday on the lunar calendar date.</p>
          <p><b>How the lunar calendar works:</b> The lunar calendar follows moon phases. Each month begins on a new moon and lasts about 29.5 days. To keep seasons aligned, a leap month (윤달) is added roughly every 3 years. This is why Seollal and Chuseok fall on different Gregorian dates each year.</p>
          <p><b>Holidays you need to know:</b> Seollal (설날) and Chuseok (추석) are the two biggest holidays. Each is a 3-day break. Expect extreme traffic, sold-out trains and flights, and many businesses to be closed. Book travel weeks in advance if you plan to go anywhere during these periods.</p>
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">🎁 What Foreigners Should Know</h2>
        <div className="text-sm text-[#4E5968] leading-relaxed flex flex-col gap-3">
          <p><b>Traffic (교통 대란):</b> During Seollal and Chuseok, millions of Koreans travel to their hometowns. A normally 3-hour drive from Seoul to Busan can take 8-12 hours. KTX (고속열차) tickets sell out weeks in advance. Airports and bus terminals are extremely crowded.</p>
          <p><b>Businesses closed:</b> Most restaurants, shops, and small businesses close during Seollal and Chuseok. Large chain stores and convenience stores (편의점) usually stay open. Tourist areas in Seoul may have reduced hours. Hospitals and clinics also close for the holiday.</p>
          <p><b>Gift-giving culture (선물 문화):</b> Koreans exchange gifts before major holidays. Popular gifts include fruit sets (과일 세트), Korean beef (한우), spam gift sets (스팸 선물세트), and health supplements (건강식품). If invited to a Korean family gathering, bring a gift. Department stores have dedicated holiday gift sections.</p>
          <p><b>Lunar birthdays:</b> If your Korean friend celebrates their birthday on the lunar calendar (음력 생일), the date changes every year on the Gregorian calendar. Ask which date they celebrate to avoid confusion. Most younger Koreans use the solar calendar for birthdays.</p>
        </div>
      </Card>

      <EnNextSteps from="/en/lunar-calendar" />
    </>
  );
}

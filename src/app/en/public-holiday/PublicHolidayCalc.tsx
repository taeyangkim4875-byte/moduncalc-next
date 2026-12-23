'use client';

import { useState, useMemo } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import OptionChips from '@/components/OptionChips';
import ResultShare from '@/components/ResultShare';
import EnNextSteps from '@/components/EnNextSteps';
import { getEnStr, useEnParams, useEnCalcSync } from '@/utils/enCalc';
import { useClientToday } from '@/hooks/useClientToday';

/** Fixed date for the server prerender and the first hydration render (see useClientToday). */
const SSR_REF = new Date(2026, 0, 1);

interface Holiday {
  name: string;
  nameKr: string;
  dates: string;
  startDate: Date;
  endDate: Date;
  description: string;
  /** 🇰🇷 이날 한국에서는 실제로 이런 일이 벌어진다 */
  customs: string;
  whatsOpen: string;
  substitute: boolean;
}

const HOLIDAYS_2026: Holiday[] = [
  { name: "New Year's Day", nameKr: '신정', dates: 'January 1 (Thu)', startDate: new Date(2026, 0, 1), endDate: new Date(2026, 0, 1), description: "Western New Year. Most Koreans celebrate Seollal (Lunar New Year) more, but Jan 1 is still a public holiday.", customs: "Families often drive to the east coast (Gangneung, Jeongdongjin) to watch the first sunrise of the year — a much-loved New Year ritual.", whatsOpen: "Most shops and restaurants are open. Some government offices closed.", substitute: false },
  { name: 'Seollal (Lunar New Year)', nameKr: '설날', dates: 'February 16-18 (Mon-Wed)', startDate: new Date(2026, 1, 16), endDate: new Date(2026, 1, 18), description: "Korea's biggest holiday along with Chuseok. Families gather, eat tteokguk (떡국), perform ancestral rites (세배), and children receive money (세뱃돈).", customs: "Families hold ancestral rites (차례), bow to elders (세배) for blessing money (세뱃돈), and eat a bowl of tteokguk — the saying goes it makes you one year older. Many wear hanbok and play yutnori.", whatsOpen: "Many restaurants, shops, and markets CLOSED for 3 days. Tourist areas and convenience stores usually open. Public transit runs on reduced schedule.", substitute: true },
  { name: 'Independence Movement Day', nameKr: '삼일절', dates: 'March 1 (Sun)', startDate: new Date(2026, 2, 1), endDate: new Date(2026, 2, 1), description: "Commemorates the March 1, 1919 independence movement against Japanese colonial rule. National flags (태극기) displayed everywhere.", customs: "Korean flags (태극기) go up on buildings and a commemorative ceremony is held at Independence Hall in Cheonan.", whatsOpen: "Most businesses open. Government offices and banks closed. Special ceremonies at historical sites.", substitute: true },
  { name: "Children's Day", nameKr: '어린이날', dates: 'May 5 (Tue)', startDate: new Date(2026, 4, 5), endDate: new Date(2026, 4, 5), description: "A day dedicated to children's happiness and welfare. Parks, zoos, and amusement parks are extremely crowded. Many parents take the day off.", customs: "Parents take the day off and children get gifts and a day out — theme parks hit capacity by mid-morning, so book tickets ahead.", whatsOpen: "Tourist attractions very crowded. Most businesses open. Theme parks at maximum capacity — book in advance.", substitute: true },
  { name: "Buddha's Birthday", nameKr: '부처님 오신 날 (석가탄신일)', dates: 'May 24 (Sun)', startDate: new Date(2026, 4, 24), endDate: new Date(2026, 4, 24), description: "Celebration of Buddha's birth. Beautiful lantern festivals (연등회) at temples across Korea. Jogyesa Temple in Seoul is spectacular.", customs: "Temples and streets fill with colorful lotus lanterns, and the Yeondeunghoe lantern parade winds through central Seoul.", whatsOpen: "Most businesses open. Temples hold special events. Lantern parade in Seoul (usually the weekend before).", substitute: true },
  { name: 'Memorial Day', nameKr: '현충일', dates: 'June 6 (Sat)', startDate: new Date(2026, 5, 6), endDate: new Date(2026, 5, 6), description: "Honors those who died in service to the nation. A siren sounds at 10:00 AM for one minute of silence nationwide.", customs: "A siren sounds at 10:00 AM and the country observes a minute of silence; flags fly at half-mast and many people visit the National Cemetery.", whatsOpen: "Government offices and banks closed. Most shops and restaurants open. National Cemetery holds ceremony.", substitute: false },
  { name: 'Liberation Day', nameKr: '광복절', dates: 'August 15 (Sat)', startDate: new Date(2026, 7, 15), endDate: new Date(2026, 7, 15), description: "Celebrates Korea's liberation from Japanese colonial rule in 1945. National flags displayed. Patriotic events and ceremonies held nationwide.", customs: "National flags (태극기) are raised on buildings, and many museums and palaces waive admission for the day.", whatsOpen: "Government offices closed. Most businesses open. Some free admission to national museums and palaces.", substitute: false },
  { name: 'National Foundation Day', nameKr: '개천절', dates: 'October 3 (Sat)', startDate: new Date(2026, 9, 3), endDate: new Date(2026, 9, 3), description: "Commemorates the legendary founding of Gojoseon (고조선), the first Korean kingdom, by Dangun in 2333 BC.", customs: "A ceremony is held at the Chamseongdan altar on Ganghwado island, and flags go up on buildings across the country.", whatsOpen: "Government offices closed. Most businesses open. Ceremony held at Chamseongdan altar on Ganghwado island.", substitute: false },
  { name: 'Chuseok (Korean Thanksgiving)', nameKr: '추석', dates: 'September 24-26 (Thu-Sat)', startDate: new Date(2026, 8, 24), endDate: new Date(2026, 8, 26), description: "Harvest festival and major family holiday. Families gather, visit ancestral graves (성묘), eat songpyeon (송편) rice cakes, and share food.", customs: "Families travel to their hometowns, hold ancestral rites (차례) and visit graves (성묘), then share songpyeon (half-moon rice cakes) and seasonal fruit.", whatsOpen: "Many restaurants, shops, and markets CLOSED for 3 days. Highways extremely congested. Tourist areas and convenience stores usually open.", substitute: true },
  { name: 'Hangeul Day', nameKr: '한글날', dates: 'October 9 (Fri)', startDate: new Date(2026, 9, 9), endDate: new Date(2026, 9, 9), description: "Celebrates the creation of the Korean alphabet (한글) by King Sejong the Great in 1443. Cultural events and exhibitions throughout the country.", customs: "Cultural events celebrate King Sejong's alphabet — museums and Hangeul-themed sites run special programs, and it is a popular day to start learning to read Hangeul.", whatsOpen: "Government offices closed. Most businesses open. Special events at the National Hangeul Museum and Gwanghwamun Square.", substitute: false },
  { name: 'Christmas', nameKr: '크리스마스', dates: 'December 25 (Fri)', startDate: new Date(2026, 11, 25), endDate: new Date(2026, 11, 25), description: "Celebrated widely in Korea despite being a minority Christian country. More of a couples' holiday (like Valentine's Day) than a family gathering.", customs: "Couples and friends crowd cafés, shopping streets and light displays — in Korea Christmas feels closer to Valentine's Day than a family dinner.", whatsOpen: "Most businesses and restaurants open. Shopping areas very busy. Couples crowd cafes and restaurants.", substitute: false },
];

type Filter = 'all' | 'upcoming' | 'long';

export default function PublicHolidayCalc() {
  const [filter, setFilter] = useState<Filter>('all');

  useEnParams(p => {
    const f = getEnStr(p, 'filter');
    if (f === 'all' || f === 'upcoming' || f === 'long') setFilter(f);
  });

  /* 'today' decides which holiday is "next" and the D-day text. Reading the real date
     during render bakes the build day into the static HTML and mismatches visitors
     on any later day (hydration error #418), so it is hydrated after mount. */
  const clientToday = useClientToday();
  const today = useMemo(() => clientToday ?? SSR_REF, [clientToday]);

  const nextHoliday = useMemo(() => {
    return HOLIDAYS_2026.find(h => h.endDate >= today) || HOLIDAYS_2026[HOLIDAYS_2026.length - 1];
  }, [today]);

  const daysUntilNext = useMemo(() => {
    if (!nextHoliday) return 0;
    const diff = nextHoliday.startDate.getTime() - today.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, [nextHoliday, today]);

  const displayHolidays = useMemo(() => {
    if (filter === 'upcoming') return HOLIDAYS_2026.filter(h => h.endDate >= today);
    if (filter === 'long') {
      return HOLIDAYS_2026.filter(h => Math.round((h.endDate.getTime() - h.startDate.getTime()) / 86_400_000) + 1 >= 3);
    }
    return HOLIDAYS_2026;
  }, [filter, today]);

  const isPast = (h: Holiday) => h.endDate < today;
  const isCurrent = (h: Holiday) => h.startDate <= today && h.endDate >= today;

  const summary = nextHoliday ? `Next Korean public holiday: ${nextHoliday.name} (${nextHoliday.dates}) · D-${daysUntilNext}` : '2026 Korean public holidays';
  useEnCalcSync('/en/public-holiday', { filter }, nextHoliday ? `Next holiday ${nextHoliday.name} D-${daysUntilNext}` : '');

  return (
    <>
      {nextHoliday && (
        <Card>
          <div className="text-center py-2">
            <div className="text-xs font-bold text-[var(--primary)] mb-1">Next Holiday</div>
            <div className="text-xl font-extrabold mb-1">{nextHoliday.name}</div>
            <div className="text-sm text-[#4E5968] mb-2">{nextHoliday.nameKr} · {nextHoliday.dates}</div>
            {daysUntilNext === 0 ? (
              <div className="inline-block px-3 py-1.5 bg-[var(--primary)] text-white text-sm font-bold rounded-full">Today!</div>
            ) : (
              <div className="inline-block rounded-full bg-[var(--primary-weak)] px-3 py-1.5 text-sm font-bold text-[var(--primary)]">D-{daysUntilNext}</div>
            )}
          </div>
          <ResultShare title="Korean Public Holidays 2026" summary={summary} />
        </Card>
      )}

      <Card>
        <SectionTitle num="📅">2026 Korean Public Holidays</SectionTitle>
        <OptionChips<Filter>
          className="mb-4"
          columns={3}
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: `All (${HOLIDAYS_2026.length})` },
            { value: 'upcoming', label: 'Upcoming' },
            { value: 'long', label: '3+ day breaks' },
          ]}
        />

        <div className="space-y-2">
          {displayHolidays.map((h, i) => (
            <details key={h.name} className={`p-3 rounded-xl border-[1.5px] ${isCurrent(h) ? 'border-[var(--primary)] bg-[var(--primary-weak)]' : isPast(h) ? 'border-[var(--line)] opacity-60' : 'border-[var(--line)]'}`}>
              <summary className="cursor-pointer list-none flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-sm font-bold">{h.name}</span>
                  <span className="text-xs text-[#8B95A1] ml-2">({h.nameKr})</span>
                </div>
                <span className="text-xs font-bold text-[var(--primary)] flex-none">{h.dates.split(' (')[0]}</span>
              </summary>
              <div className="mt-2 pt-2 border-t border-[var(--line)]">
                <p className="text-sm text-[#4E5968] leading-relaxed mb-2">{h.description}</p>
                <p className="mb-2 rounded-lg bg-[#FFF9EC] p-2.5 text-xs leading-relaxed text-[#4E5968]">
                  <span className="font-extrabold text-[#8A5300]">🇰🇷 In real life: </span>
                  {h.customs}
                </p>
                <div className="p-2 bg-white rounded-lg">
                  <span className="text-xs font-bold text-[#4E5968]">What&apos;s open/closed: </span>
                  <span className="text-xs text-[#4E5968]">{h.whatsOpen}</span>
                </div>
                {h.substitute && (
                  <p className="text-[10px] text-[var(--primary)] font-bold mt-1.5">* Substitute holiday (대체공휴일) applies if this falls on a weekend.</p>
                )}
              </div>
            </details>
          ))}
          {displayHolidays.length === 0 && (
            <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-center text-xs text-[var(--sub)]">
              No 3-day breaks left in 2026 — try another filter.
            </div>
          )}
        </div>
      </Card>

      <Card className="!bg-[#FFF9EC] !border !border-[#FFE0A3]">
        <h2 className="text-base font-extrabold mb-3">🇰🇷 Red Days (빨간날) &amp; Substitute Holidays</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          On Korean calendars public holidays are printed in red, so people simply call a day off a <b>빨간날</b> (&quot;red day&quot;). Since 2023, a substitute-holiday rule (대체공휴일) has moved most holidays that fall on a Saturday or Sunday to the next weekday — so a weekend holiday often still means a Monday off.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          The two big ones are <b>Seollal</b> (Lunar New Year) and <b>Chuseok</b> (harvest festival), each a three-day break when families gather, hold ancestral rites (차례), and travel across the country. Most shops and clinics close; convenience stores and tourist areas usually stay open.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          <b>For workers:</b> Public holidays are guaranteed paid days off under the Labor Standards Act (근로기준법). If you must work on a holiday, your employer should pay 150% of your regular wage (holiday premium pay / 휴일 근로수당). This applies to companies with 5 or more employees.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">Vacation Planning Tips</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <b>Golden weeks:</b> Look for holidays near weekends to maximize time off. In 2026, Seollal (Feb 16–18, Mon–Wed) plus two annual-leave days (Feb 19–20) gives nine days off from Feb 14. Around Chuseok (Sep 24–26, Thu–Sat), taking Sep 21–23 off stretches the break to nine days from Sep 19.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <b>Travel warnings:</b> During Seollal and Chuseok, highways are extremely congested (sometimes 6-8 hours for normally 3-hour trips). KTX and bus tickets sell out weeks in advance. Flights within Asia also spike in price. Book early or stay in the cities — Seoul becomes pleasantly empty during these holidays.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          <b>Annual leave (연차):</b> Under Korean labor law, employees receive 15 days of paid annual leave after 1 year of employment (11 days for the first year, earned monthly). Many companies also offer additional leave around Seollal and Chuseok. Some companies close entirely during these periods.
        </p>
      </Card>

      <EnNextSteps from="/en/public-holiday" />
    </>
  );
}

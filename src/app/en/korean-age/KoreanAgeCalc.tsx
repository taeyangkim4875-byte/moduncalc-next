'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import ResultShare from '@/components/ResultShare';
import { getEnParam, useEnParams, useEnCalcSync } from '@/utils/enCalc';

export default function KoreanAgeCalc() {
  const today = new Date();
  const [year, setYear] = useState(1995);
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [day, setDay] = useState(today.getDate());

  useEnParams(p => {
    const y = getEnParam(p, 'year', 1900, 2100); if (y !== undefined) setYear(Math.round(y));
    const m = getEnParam(p, 'month', 1, 12); if (m !== undefined) setMonth(Math.round(m));
    const d = getEnParam(p, 'day', 1, 31); if (d !== undefined) setDay(Math.round(d));
  });

  const birth = new Date(year, month - 1, day);
  const hadBirthday = today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());

  const internationalAge = today.getFullYear() - year - (hadBirthday ? 0 : 1);
  const koreanAge = today.getFullYear() - year + 1;
  const yearAge = today.getFullYear() - year; // 연 나이 (만 나이 without month check)

  const zodiacAnimals = ['Monkey', 'Rooster', 'Dog', 'Pig', 'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat'];
  const zodiacEmojis = ['🐵', '🐔', '🐶', '🐷', '🐭', '🐮', '🐯', '🐰', '🐲', '🐍', '🐴', '🐐'];
  const zodiacIndex = year % 12;
  const zodiac = zodiacAnimals[zodiacIndex];
  const zodiacEmoji = zodiacEmojis[zodiacIndex];

  const summary = `Born ${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')} → international age ${internationalAge} · Korean age ${koreanAge} · ${zodiac}`;
  useEnCalcSync('/en/korean-age', { year, month, day }, `International ${internationalAge} · Korean age ${koreanAge}`);

  return (
    <>
      <Card>
        <SectionTitle num="🎂">Your Birthday</SectionTitle>
        <NumberField
          className="mb-4"
          label="Birth Year"
          value={year}
          onChange={setYear}
          unit="year"
          min={1900}
          max={2100}
          presets={[{ label: '1985', value: 1985 }, { label: '1990', value: 1990 }, { label: '1995', value: 1995 }, { label: '2000', value: 2000 }, { label: '2010', value: 2010 }]}
        />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="ka-month" className="mb-2 block text-sm font-bold text-[var(--ink)]">Month</label>
            <select id="ka-month" value={month} onChange={e => setMonth(+e.target.value)} className="w-full rounded-xl border-[1.5px] border-[var(--line)] bg-white px-2 py-3 text-base font-bold text-[var(--ink)] outline-none focus:border-[var(--primary)]">
              {Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
            </select>
          </div>
          <NumberField label="Day" value={day} onChange={setDay} unit="" min={1} max={31} presets={[{ label: '1', value: 1 }, { label: '15', value: 15 }]} />
        </div>
      </Card>

      <Card className="!p-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[var(--bg)] rounded-xl p-4 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold uppercase">International Age</div>
            <div className="text-[36px] font-extrabold text-[var(--primary-dark)]">{internationalAge}</div>
            <div className="text-xs text-[var(--sub)]">Legal standard</div>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-4 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold uppercase">Korean Age</div>
            <div className="text-[36px] font-extrabold text-[var(--primary-dark)]">{koreanAge}</div>
            <div className="text-xs text-[var(--sub)]">Traditional (세는 나이)</div>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-4 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold uppercase">Year Age</div>
            <div className="text-[36px] font-extrabold text-[var(--primary-dark)]">{yearAge}</div>
            <div className="text-xs text-[var(--sub)]">연 나이</div>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-4 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold uppercase">Chinese Zodiac</div>
            <div className="text-[36px]">{zodiacEmoji}</div>
            <div className="text-xs text-[var(--sub)]">{zodiac}</div>
          </div>
        </div>
        <ResultShare title="Korean Age Calculator" summary={summary} />
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">📖 Korean Age System Explained</h2>
        <div className="text-sm text-[#4E5968] leading-relaxed flex flex-col gap-3">
          <p><b>International age</b> (만 나이): Your actual age based on your birthday. This is now the official legal standard in Korea since June 2023.</p>
          <p><b>Korean age</b> (세는 나이): You start at 1 when born, and gain a year every January 1st. This means you can be 1–2 years &quot;older&quot; than your international age. Still commonly used in casual Korean conversation.</p>
          <p><b>Year age</b> (연 나이): Simply current year minus birth year. Used in some contexts like school enrollment.</p>
          <p><b>Why it matters for foreigners:</b> When Koreans ask your age, they might expect Korean age. If someone says they&apos;re &quot;30&quot; in Korean age, they could be 28 or 29 internationally. Knowing the difference helps avoid confusion.</p>
        </div>
      </Card>
    </>
  );
}

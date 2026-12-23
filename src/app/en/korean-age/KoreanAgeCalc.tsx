'use client';

import { useEffect, useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultShare from '@/components/ResultShare';
import EnNextSteps from '@/components/EnNextSteps';
import { getEnParam, useEnParams, useEnCalcSync } from '@/utils/enCalc';
import { getParams } from '@/utils/params';
import { useClientToday } from '@/hooks/useClientToday';

/** Fixed date for the server prerender and the first hydration render (see useClientToday). */
const SSR_REF = new Date(2026, 0, 1);

/** 연도 % 12 순서. 2026 → Horse, 1995 → Pig. */
const ZODIAC = [
  { animal: 'Monkey', korean: '원숭이', emoji: '🐵', trait: 'clever, curious and quick-witted' },
  { animal: 'Rooster', korean: '닭', emoji: '🐔', trait: 'confident, punctual and hard-working' },
  { animal: 'Dog', korean: '개', emoji: '🐶', trait: 'loyal, honest and protective' },
  { animal: 'Pig', korean: '돼지', emoji: '🐷', trait: 'generous, warm-hearted and lucky' },
  { animal: 'Rat', korean: '쥐', emoji: '🐭', trait: 'smart, resourceful and charming' },
  { animal: 'Ox', korean: '소', emoji: '🐮', trait: 'dependable, patient and strong' },
  { animal: 'Tiger', korean: '호랑이', emoji: '🐯', trait: 'brave, bold and energetic' },
  { animal: 'Rabbit', korean: '토끼', emoji: '🐰', trait: 'kind, gentle and diplomatic' },
  { animal: 'Dragon', korean: '용', emoji: '🐲', trait: 'ambitious, confident and charismatic' },
  { animal: 'Snake', korean: '뱀', emoji: '🐍', trait: 'wise, calm and mysterious' },
  { animal: 'Horse', korean: '말', emoji: '🐴', trait: 'active, free-spirited and popular' },
  { animal: 'Goat', korean: '양', emoji: '🐐', trait: 'creative, gentle and caring' },
];

/** 어떤 해와 같은 띠인 연도 5개 (±24년). */
function sameZodiacYears(year: number): number[] {
  return [-24, -12, 0, 12, 24]
    .map(d => year + d)
    .filter(y => y >= 1900 && y <= 2100);
}

export default function KoreanAgeCalc() {
  /* Ages and the birthday countdown depend on today. Reading the real date during
     render bakes the build day into the static HTML and mismatches visitors on a
     later day (hydration error #418), so today is read after mount. */
  const clientToday = useClientToday();
  const today = clientToday ?? SSR_REF;
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const [year, setYear] = useState(1995);
  const [month, setMonth] = useState(1);
  const [day, setDay] = useState(1);
  const [speaker, setSpeaker] = useState<'male' | 'female'>('male');
  const [zodiacPick, setZodiacPick] = useState<number | null>(null);

  useEnParams(p => {
    const y = getEnParam(p, 'year', 1900, 2100); if (y !== undefined) setYear(Math.round(y));
    const m = getEnParam(p, 'month', 1, 12); if (m !== undefined) setMonth(Math.round(m));
    const d = getEnParam(p, 'day', 1, 31); if (d !== undefined) setDay(Math.round(d));
  });

  /* Default the birthday to today once mounted — unless the shared link set it. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!clientToday) return;
    const p = getParams();
    if (p.month === undefined) setMonth(clientToday.getMonth() + 1);
    if (p.day === undefined) setDay(clientToday.getDate());
  }, [clientToday]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const birth = new Date(year, month - 1, day);
  const hadBirthday = today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());

  const internationalAge = today.getFullYear() - year - (hadBirthday ? 0 : 1);
  const koreanAge = today.getFullYear() - year + 1;
  const yearAge = today.getFullYear() - year; // 연 나이 (만 나이 without month check)

  // Next birthday countdown
  let nextBirthday = new Date(today.getFullYear(), month - 1, day);
  if (nextBirthday < todayStart) nextBirthday = new Date(today.getFullYear() + 1, month - 1, day);
  const daysToBirthday = Math.round((nextBirthday.getTime() - todayStart.getTime()) / 86_400_000);

  const zodiacIndex = ((year % 12) + 12) % 12;
  const zodiac = ZODIAC[zodiacIndex];
  const shownIndex = zodiacPick ?? zodiacIndex;
  const shown = ZODIAC[shownIndex];
  const shownYear = year + (((shownIndex - zodiacIndex) % 12) + 12) % 12;
  const shownYears = sameZodiacYears(shownYear);

  // Korean honorifics depend on the speaker's gender and the other person's age
  const terms = speaker === 'male'
    ? [
        { who: 'Older man', kr: '형', roman: 'hyung', note: 'Older brother / older male friend' },
        { who: 'Older woman', kr: '누나', roman: 'noona', note: 'Older sister / older female friend' },
        { who: 'Younger person', kr: '동생', roman: 'dongsaeng', note: 'Younger sibling / friend' },
        { who: 'Same age', kr: '친구', roman: 'chingu', note: 'Same-age friend — you are 동갑' },
      ]
    : [
        { who: 'Older man', kr: '오빠', roman: 'oppa', note: 'Older brother / older male friend' },
        { who: 'Older woman', kr: '언니', roman: 'eonni', note: 'Older sister / older female friend' },
        { who: 'Younger person', kr: '동생', roman: 'dongsaeng', note: 'Younger sibling / friend' },
        { who: 'Same age', kr: '친구', roman: 'chingu', note: 'Same-age friend — you are 동갑' },
      ];

  const earlyYear = month <= 2;

  const summary = `Born ${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')} → international age ${internationalAge} · Korean age ${koreanAge} · ${zodiac.animal} (${zodiac.korean})`;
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
            <div className="text-xs text-[var(--sub)]">Legal standard (만 나이)</div>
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
          <div className="bg-[var(--primary-weak)] rounded-xl p-4 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold uppercase">Zodiac (띠)</div>
            <div className="text-[36px] leading-tight">{zodiac.emoji}</div>
            <div className="text-xs font-bold text-[var(--primary-dark)]">{zodiac.animal} · {zodiac.korean}</div>
          </div>
        </div>

        {/* Zodiac details */}
        <div className="mt-3 rounded-xl border border-[var(--line)] bg-white p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm font-extrabold text-[var(--ink)]">
              {year} is the Year of the {zodiac.animal} ({zodiac.korean}띠)
            </div>
            <div className="flex-none text-2xl" aria-hidden="true">{zodiac.emoji}</div>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#4E5968]">
            In Korean tradition, people born in this year carry the {zodiac.korean}띠 ({zodiac.animal}) sign and are often described as {zodiac.trait}.
          </p>
          <div className="mt-2 text-[11px] font-bold text-[var(--sub)]">
            Same zodiac (12-year cycle): <span className="text-[var(--ink)]">{sameZodiacYears(year).join(' · ')}</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] font-semibold text-[var(--sub)]">
            <span>🎉 Next birthday: <span className="font-extrabold text-[var(--primary-dark)]">{daysToBirthday === 0 ? 'Today!' : `in ${daysToBirthday} day${daysToBirthday === 1 ? '' : 's'}`}</span></span>
            {earlyYear && <span>⏩ Early-year birthday (Jan–Feb): in Korean school years you were classmates with the previous year&apos;s March–December births.</span>}
          </div>
        </div>

        <ResultShare title="Korean Age Calculator" summary={summary} />
      </Card>

      <EnNextSteps from="/en/korean-age" params={{ year, month, day }} />

      {/* 12 zodiac cycle — tap to explore */}
      <Card>
        <SectionTitle num="🐯">The 12 Zodiac Animals (십이지)</SectionTitle>
        <p className="mb-3 text-xs leading-relaxed text-[var(--sub)]">
          Every year gets one of twelve animals in a fixed 12-year cycle. Tap any animal to see its years and meaning — your own is highlighted.
        </p>
        <div className="grid grid-cols-4 gap-1.5 min-[400px]:grid-cols-6">
          {ZODIAC.map((z, i) => {
            const isYou = i === zodiacIndex;
            const isShown = i === shownIndex;
            return (
              <button
                key={z.animal}
                type="button"
                onClick={() => setZodiacPick(i)}
                aria-pressed={isShown}
                className={`flex min-h-[54px] min-w-0 flex-col items-center justify-center rounded-xl border-[1.5px] px-1 py-1.5 transition-all cursor-pointer ${
                  isShown
                    ? 'border-[var(--primary)] bg-[var(--primary-weak)]'
                    : 'border-[var(--line)] bg-white hover:border-[var(--primary)]'
                }`}
              >
                <span className="text-xl leading-none" aria-hidden="true">{z.emoji}</span>
                <span className="mt-0.5 text-[10.5px] font-bold leading-tight text-[var(--ink)]">{z.animal}</span>
                {isYou && <span className="text-[9px] font-extrabold text-[var(--primary)]">YOU</span>}
              </button>
            );
          })}
        </div>
        <div className="mt-3 rounded-xl bg-[var(--bg)] p-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-sm font-extrabold text-[var(--ink)]">
              {shown.emoji} {shown.animal} · {shown.korean}띠
            </div>
            {zodiacPick !== null && zodiacPick !== zodiacIndex && (
              <button
                type="button"
                onClick={() => setZodiacPick(null)}
                className="cursor-pointer border-0 bg-transparent text-[11px] font-bold text-[var(--primary)]"
              >
                Back to yours
              </button>
            )}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#4E5968]">
            Traditionally described as {shown.trait}.
          </p>
          <p className="mt-1.5 text-[11.5px] font-semibold text-[var(--sub)]">
            Years: <span className="text-[var(--ink)]">{shownYears.join(' · ')}</span>
          </p>
        </div>
      </Card>

      {/* Korean honorifics */}
      <Card>
        <SectionTitle num="🗣️">What Koreans Will Call You</SectionTitle>
        <p className="mb-3 text-xs leading-relaxed text-[var(--sub)]">
          Korean honorifics (호칭) depend on your gender and the other person&apos;s age — that is why Koreans often ask your age soon after meeting. Pick the speaker to see the four words you will actually use.
        </p>
        <OptionChips<'male' | 'female'>
          className="mb-3"
          columns={2}
          label="If you are…"
          value={speaker}
          onChange={setSpeaker}
          options={[
            { value: 'male', label: 'A man (형 · 누나)' },
            { value: 'female', label: 'A woman (오빠 · 언니)' },
          ]}
        />
        <div className="grid grid-cols-2 gap-2">
          {terms.map(t => (
            <div key={t.who} className="rounded-xl border border-[var(--line)] bg-white p-3">
              <div className="text-[10px] font-bold uppercase tracking-wide text-[var(--sub)]">{t.who}</div>
              <div className="mt-0.5 text-lg font-extrabold text-[var(--primary-dark)]">
                {t.kr} <span className="text-xs font-bold text-[var(--sub)]">({t.roman})</span>
              </div>
              <div className="mt-0.5 text-[11px] leading-snug text-[#4E5968]">{t.note}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[#4E5968]">
          <b>동갑 (dong-gap)</b> means you share the same birth year — anyone born in {year} is your 동갑, even if your birthdays are months apart. Birth year also decides whether you speak 반말 (casual) or 존댓말 (polite) with someone.
        </p>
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

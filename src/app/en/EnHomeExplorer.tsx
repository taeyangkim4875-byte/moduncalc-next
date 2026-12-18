'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { getEnCalcs } from '@/data/calculators';

/**
 * /en 홈 인터랙티브 탐색기.
 *
 * 단순 링크 목록 대신 외국인·주재원이 자주 쓰는 것부터 바로 열 수 있게 한다.
 * - 상황별 여정: "Just Arrived / Working in Korea / Leaving Korea / Visiting & Culture"
 *   를 고르면 그 상황에 맞는 도구 4~5개와 문화 가이드를 순서대로 보여 준다.
 * - 한국 문화 스포트라이트: Korean Age(+Zodiac), Phrases, Tipping, Lunar Calendar,
 *   Public Holidays, Subway & Transport 로 바로 들어간다.
 * - Quick start: 대표 계산기를 미리 채운 입력값(쿼리)으로 바로 연다.
 * - 검색: 이름을 몰라도 키워드로 찾는다.
 * - 목적별 탭: 급여·세금 / 주거 / 생활 / 비자 / 문화·일상 / 건강·도구.
 */

type TabKey = 'all' | 'money' | 'housing' | 'living' | 'visa' | 'culture' | 'health';

const TABS: { key: TabKey; label: string; cats: string[] }[] = [
  { key: 'all', label: 'All', cats: [] },
  { key: 'money', label: 'Money & Tax', cats: ['Tax', 'Salary', 'Pension', 'Insurance', 'Finance'] },
  { key: 'housing', label: 'Housing', cats: ['Housing'] },
  { key: 'living', label: 'Living', cats: ['Living', 'Transport', 'Shopping'] },
  { key: 'visa', label: 'Visa', cats: ['Visa'] },
  { key: 'culture', label: 'Culture & Daily', cats: ['Culture', 'Daily'] },
  { key: 'health', label: 'Health & Tools', cats: ['Health', 'Tools'] },
];

type JourneyKey = 'arrived' | 'working' | 'leaving' | 'culture';

interface JourneyStep {
  href: string;
  label: string;
  reason: string;
}

interface Journey {
  key: JourneyKey;
  emoji: string;
  label: string;
  blurb: string;
  steps: JourneyStep[];
  guides: { href: string; label: string }[];
}

const JOURNEYS: Journey[] = [
  {
    key: 'arrived',
    emoji: '🛬',
    label: 'Just Arrived',
    blurb: 'Your first weeks in Korea: know your visa, budget your month, and get around.',
    steps: [
      { href: '/en/visa-check', label: 'Visa Checker', reason: 'Confirm what your visa lets you do — work, stay, re-enter.' },
      { href: '/en/cost-of-living', label: 'Cost of Living', reason: 'Budget rent, food and transport for a typical month.' },
      { href: '/en/subway', label: 'Subway & Transport', reason: 'T-money fares, free transfers and the 30-minute rule.' },
      { href: '/en/korean-phrases', label: 'Korean Phrases', reason: '50 copy-ready phrases for shops, taxis and clinics.' },
      { href: '/en/emergency', label: 'Emergency Numbers', reason: 'Save 112, 119 and 1345 in your phone now.' },
    ],
    guides: [
      { href: '/en/guide/first-90-days', label: 'First 90 Days in Korea' },
      { href: '/en/guide/arc-guide', label: 'Getting Your ARC' },
      { href: '/en/guide/banking-guide', label: 'Opening a Bank Account' },
    ],
  },
  {
    key: 'working',
    emoji: '💼',
    label: 'Working in Korea',
    blurb: 'From your first payslip to the pension you can claim when you leave.',
    steps: [
      { href: '/en/salary', label: 'Salary Calculator', reason: 'See what actually lands in your account each month.' },
      { href: '/en/tax-comparison', label: '19% Flat vs Progressive Tax', reason: 'Check whether the flat tax saves you money.' },
      { href: '/en/health-insurance', label: 'Health Insurance', reason: 'Know your share of the mandatory NHI premium.' },
      { href: '/en/severance', label: 'Severance Pay', reason: 'What you are owed after one year of service.' },
      { href: '/en/pension-refund', label: 'Pension Refund', reason: 'The national pension you can claim later.' },
    ],
    guides: [
      { href: '/en/guide/salary-guide', label: 'Understanding Your Payslip' },
      { href: '/en/guide/tax-guide', label: 'Korea Income Tax Guide' },
      { href: '/en/guide/working-rights', label: 'Foreign Worker Rights' },
    ],
  },
  {
    key: 'leaving',
    emoji: '🛫',
    label: 'Leaving Korea',
    blurb: 'The money and paperwork to sort out before your last day.',
    steps: [
      { href: '/en/pension-refund', label: 'Pension Refund', reason: 'Claim your national pension lump sum before you go.' },
      { href: '/en/severance', label: 'Severance Pay', reason: 'Confirm your final payout and the 14-day deadline.' },
      { href: '/en/tax-calendar', label: 'Tax Calendar', reason: 'Know the filing deadlines that still apply to you.' },
      { href: '/en/exchange-tip', label: 'Exchange Tips', reason: 'Send your savings home at a better rate.' },
    ],
    guides: [
      { href: '/en/guide/leaving-korea-checklist', label: 'Leaving Korea Checklist' },
      { href: '/en/guide/tax-refund-leaving', label: 'Tax Refund When Leaving' },
      { href: '/en/guide/pension-refund-countries', label: 'Pension Refund by Nationality' },
    ],
  },
  {
    key: 'culture',
    emoji: '🇰🇷',
    label: 'Visiting & Culture',
    blurb: 'Why Korea works this way — ages, holidays, tipping and daily etiquette.',
    steps: [
      { href: '/en/korean-age', label: 'Korean Age (+ Zodiac)', reason: 'Your age, 띠 animal, and what to call people.' },
      { href: '/en/korean-phrases', label: 'Korean Phrases', reason: 'Say it with -요 and you are almost always safe.' },
      { href: '/en/tip-calculator', label: 'Tipping Guide', reason: 'Why 0% is the right tip at every Korean table.' },
      { href: '/en/lunar-calendar', label: 'Lunar Calendar', reason: 'Seollal, Chuseok and the lunar dates behind them.' },
      { href: '/en/public-holiday', label: 'Public Holidays', reason: 'Red days, substitute holidays and what stays open.' },
    ],
    guides: [
      { href: '/en/guide/korean-age-guide', label: 'The Korean Age System' },
      { href: '/en/guide/korean-food-guide', label: 'Korean Food Guide' },
      { href: '/en/guide/learning-korean', label: 'Learning Korean' },
    ],
  },
];

const CULTURE_CARDS: { href: string; emoji: string; title: string; blurb: string }[] = [
  { href: '/en/korean-age', emoji: '🎂', title: 'Korean Age (+ Zodiac!)', blurb: '만 나이, 세는 나이 and your 띠 animal — plus what to call people.' },
  { href: '/en/korean-phrases', emoji: '🗣️', title: '50 Essential Phrases', blurb: 'Copy-ready Korean and romanization for every situation.' },
  { href: '/en/tip-calculator', emoji: '💵', title: 'Tipping in Korea', blurb: 'Why the answer is 0% — and how bill-splitting really works.' },
  { href: '/en/lunar-calendar', emoji: '🌙', title: 'Lunar Calendar 2026', blurb: 'Seollal, Chuseok and the lunar dates behind them.' },
  { href: '/en/public-holiday', emoji: '🎌', title: 'Public Holidays', blurb: 'Red days, substitute holidays and what stays open.' },
  { href: '/en/subway', emoji: '🚇', title: 'Subway & Transport', blurb: 'T-money fares, free transfers and getting around.' },
];

const CULTURE_GUIDES: { href: string; label: string }[] = [
  { href: '/en/guide/korean-age-guide', label: 'Korean age' },
  { href: '/en/guide/learning-korean', label: 'Learning Korean' },
  { href: '/en/guide/korean-food-guide', label: 'Korean food' },
  { href: '/en/guide/nightlife-guide', label: 'Nightlife & 노래방' },
  { href: '/en/guide/dating-culture', label: 'Dating culture' },
  { href: '/en/guide/transportation-guide', label: 'Subway & KTX' },
];

const QUICK_STARTS: { href: string; icon: string; label: string; hint: string }[] = [
  { href: '/en/salary?salary=5000&dependents=1&nontax=false', icon: '💰', label: 'Salary ₩50M', hint: 'Net pay in 1 tap' },
  { href: '/en/tax-comparison?salary=6000&dependents=1&nontax=false', icon: '⚖️', label: 'Flat vs Progressive', hint: 'Which tax saves more' },
  { href: '/en/pension-refund?monthlySalary=300&months=24', icon: '👵', label: 'Pension refund', hint: '2 yrs at ₩3M/mo' },
  { href: '/en/rent?mode=toWolse&jeonse=30000&deposit=1000&rate=4.5', icon: '🏠', label: 'Jeonse → Wolse', hint: '₩300M deposit' },
  { href: '/en/electricity?kwh=300&season=regular', icon: '⚡', label: 'Electricity bill', hint: '300 kWh' },
  { href: '/en/subway?distance=10&isTmoney=true', icon: '🚇', label: 'Subway fare', hint: '10 km with T-money' },
  { href: '/en/severance?startDate=2023-01-01&endDate=2026-07-12&monthlySalary=300', icon: '💼', label: 'Severance pay', hint: '3.5 yrs at ₩3M/mo' },
  { href: '/en/korean-age?year=1995&month=5&day=18', icon: '🎂', label: 'Korean age', hint: 'Born 1995' },
];

export default function EnHomeExplorer() {
  const calcs = getEnCalcs();
  const [tab, setTab] = useState<TabKey>('all');
  const [query, setQuery] = useState('');
  const [journey, setJourney] = useState<JourneyKey>('arrived');

  const activeTab = TABS.find(t => t.key === tab) ?? TABS[0];
  const activeJourney = JOURNEYS.find(j => j.key === journey) ?? JOURNEYS[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return calcs.filter(c => {
      const inTab = tab === 'all' || activeTab.cats.includes(c.category);
      if (!inTab) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.keywords.some(k => k.toLowerCase().includes(q))
      );
    });
  }, [calcs, tab, activeTab, query]);

  return (
    <div className="flex flex-col gap-5">
      {/* Choose your situation */}
      <section aria-label="Choose your situation in Korea">
        <div className="mb-2 flex items-center justify-between gap-2 px-1">
          <h2 className="m-0 text-sm font-extrabold text-[var(--ink)]">🧭 Choose your situation in Korea</h2>
          <span className="text-[10.5px] font-bold text-[var(--sub)]">4 guided paths</span>
        </div>
        <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Situations">
          {JOURNEYS.map(j => {
            const selected = j.key === journey;
            return (
              <button
                key={j.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setJourney(j.key)}
                className={`flex min-h-[56px] min-w-0 cursor-pointer items-center gap-2 rounded-2xl border-[1.5px] px-3 py-2.5 text-left transition-colors ${
                  selected
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-white shadow-sm'
                    : 'border-[var(--line)] bg-white text-[var(--ink)] hover:border-[var(--primary)]'
                }`}
              >
                <span className="text-lg leading-none" aria-hidden="true">{j.emoji}</span>
                <span className="min-w-0 text-[12.5px] font-extrabold leading-tight">{j.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-2 rounded-2xl border-[1.5px] border-[var(--primary)] bg-white p-4" role="tabpanel" aria-label={activeJourney.label}>
          <p className="m-0 mb-3 text-xs font-semibold leading-relaxed text-[var(--sub)]">{activeJourney.blurb}</p>
          <ol className="m-0 flex list-none flex-col gap-1.5 p-0">
            {activeJourney.steps.map((s, i) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="group flex items-center gap-2.5 rounded-xl bg-[var(--bg)] px-3 py-2.5 no-underline transition-colors hover:bg-[var(--primary-weak)]"
                >
                  <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-[var(--primary)] text-[11px] font-extrabold text-white" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-extrabold text-[var(--ink)] group-hover:text-[var(--primary-dark)]">{s.label}</span>
                    <span className="block text-[11px] font-medium leading-snug text-[var(--sub)]">{s.reason}</span>
                  </span>
                  <span className="flex-none text-sm text-[var(--sub)] group-hover:text-[var(--primary)]" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-3 border-t border-[var(--line)] pt-3">
            <div className="mb-1.5 text-[10.5px] font-extrabold uppercase tracking-wide text-[var(--sub)]">Read next</div>
            <div className="flex flex-wrap gap-1.5">
              {activeJourney.guides.map(g => (
                <Link
                  key={g.href}
                  href={g.href}
                  className="inline-flex min-h-[36px] items-center rounded-xl border border-[var(--line)] bg-white px-2.5 text-[11.5px] font-bold text-[var(--primary-dark)] no-underline transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-weak)]"
                >
                  📖 {g.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Explore Korean Culture */}
      <section aria-label="Explore Korean Culture">
        <div className="mb-2 flex items-center justify-between gap-2 px-1">
          <h2 className="m-0 text-sm font-extrabold text-[#B26A00]">🇰🇷 Explore Korean Culture</h2>
          <span className="text-[10.5px] font-bold text-[var(--sub)]">Why Korea works this way</span>
        </div>
        <div className="rounded-2xl border border-[#FFE0A3] bg-[#FFF9EC] p-3">
          <div className="grid grid-cols-2 gap-2">
            {CULTURE_CARDS.map(c => (
              <Link
                key={c.href}
                href={c.href}
                className="group flex min-w-0 flex-col gap-1 rounded-xl border border-[#F3D08A] bg-white p-3 no-underline transition-all hover:border-[#B26A00] hover:shadow-sm"
              >
                <span className="text-lg leading-none" aria-hidden="true">{c.emoji}</span>
                <span className="text-[13px] font-extrabold leading-tight text-[var(--ink)] group-hover:text-[#8A5300]">{c.title}</span>
                <span className="text-[11px] font-medium leading-snug text-[var(--sub)]">{c.blurb}</span>
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[10.5px] font-extrabold uppercase tracking-wide text-[#B26A00]">Culture guides</span>
            {CULTURE_GUIDES.map(g => (
              <Link
                key={g.href}
                href={g.href}
                className="inline-flex min-h-[34px] items-center rounded-lg bg-white px-2.5 text-[11.5px] font-bold text-[#8A5300] no-underline ring-1 ring-[#F3D08A] transition-colors hover:ring-[#B26A00]"
              >
                {g.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick start */}
      <section aria-label="Quick start">
        <div className="mb-2 flex items-center justify-between gap-2 px-1">
          <h2 className="m-0 text-xs font-extrabold text-[var(--primary)]">⚡ Quick start</h2>
          <span className="text-[10.5px] font-bold text-[var(--sub)]">Pre-filled · opens with result</span>
        </div>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {QUICK_STARTS.map(q => (
            <Link
              key={q.href}
              href={q.href}
              className="flex w-[148px] flex-none flex-col gap-0.5 rounded-2xl border-[1.5px] border-[var(--line)] bg-white p-3 no-underline transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-weak)]"
            >
              <span className="text-lg leading-none" aria-hidden="true">{q.icon}</span>
              <span className="text-[13px] font-extrabold text-[var(--ink)]">{q.label}</span>
              <span className="text-[11px] font-medium text-[var(--sub)]">{q.hint}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Search + tabs */}
      <section aria-label="Find a tool">
        <div className="relative mb-2.5">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-[var(--sub)]">🔍</span>
          <input
            type="search"
            enterKeyHint="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search 46 Korea tools (e.g. tax, rent, visa)"
            aria-label="Search tools"
            className="w-full min-w-0 rounded-2xl border-[1.5px] border-[var(--line)] bg-white py-3 pl-10 pr-3.5 text-sm font-semibold text-[var(--ink)] outline-none transition-colors placeholder:font-medium placeholder:text-[var(--sub)] focus:border-[var(--primary)]"
          />
        </div>

        <div className="mb-2.5 flex flex-wrap gap-1.5" role="tablist" aria-label="Categories">
          {TABS.map(t => {
            const selected = t.key === tab;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTab(t.key)}
                className={`min-h-[40px] min-w-0 cursor-pointer rounded-xl border-[1.5px] px-2.5 text-[12px] font-extrabold transition-colors ${
                  selected
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                    : 'border-[var(--line)] bg-white text-[var(--sub)] hover:border-[var(--primary)] hover:text-[var(--primary-dark)]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="mb-1 flex items-center justify-between px-1">
          <span className="text-[11px] font-bold text-[var(--sub)]">
            {activeTab.label} · {filtered.length} {filtered.length === 1 ? 'tool' : 'tools'}
          </span>
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="cursor-pointer border-0 bg-transparent text-[11px] font-bold text-[var(--primary)]"
            >
              Clear search
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[var(--line)] bg-white p-6 text-center text-sm text-[var(--sub)]">
            No tools match “{query}”. Try “tax”, “rent”, or “visa”.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-1.5 min-[380px]:grid-cols-2" role="tabpanel" aria-label={activeTab.label}>
            {filtered.map(c => (
              <Link
                key={c.href}
                href={c.href}
                className="flex min-w-0 items-center gap-2.5 rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 no-underline text-[var(--ink)] transition-all hover:border-[var(--primary)] hover:shadow-sm"
              >
                <span className="flex-none text-[17px]" aria-hidden="true">{c.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-bold">{c.title}</span>
                  <span className="block truncate text-[11px] font-medium text-[var(--sub)]">{c.desc}</span>
                </span>
                <span className="flex-none text-xs text-[var(--sub)]" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

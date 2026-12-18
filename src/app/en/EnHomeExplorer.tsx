'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { getEnCalcs } from '@/data/calculators';

/**
 * /en 홈 인터랙티브 탐색기.
 *
 * 단순 링크 목록 대신 외국인·주재원이 자주 쓰는 것부터 바로 열 수 있게 한다.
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

  const activeTab = TABS.find(t => t.key === tab) ?? TABS[0];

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

'use client';

/**
 * 홈 계산기 탐색 — 목적별 탭 필터.
 *
 * 검색창은 "이름을 아는 사람"만 쓸 수 있다. 무엇을 눌러야 할지 모르는 방문자는
 * 85종 목록 앞에서 멈추므로, 하려는 일(급여·세금 / 대출·부동산 / 저축·투자 /
 * 건강·일상)로 먼저 좁히게 한다. 탭은 페이지 이동 없이 그 자리에서 걸러진다.
 * '전체'는 처음에 18개만 보여 주고, 더 원하면 펼친다 — 첫 화면이 링크 벽이 되지 않게.
 */

import { useState } from 'react';
import Link from 'next/link';
import { getKoCalcs } from '@/data/calculators';
import { EXPLORER_TABS, type ExplorerKey } from '@/data/homeSections';

const CALCS = getKoCalcs();
const PREVIEW = 18;

export default function HomeQuickExplorer() {
  const [tab, setTab] = useState<ExplorerKey>('all');
  const [expanded, setExpanded] = useState(false);

  const active = EXPLORER_TABS.find(t => t.key === tab) ?? EXPLORER_TABS[0];
  const list = tab === 'all' ? CALCS : CALCS.filter(c => active.categories.includes(c.category));
  const visible = tab === 'all' && !expanded ? list.slice(0, PREVIEW) : list;

  return (
    <section className="mb-5" aria-label="목적별 계산기 찾기">
      <div className="mb-2 flex items-center justify-between gap-2 px-1">
        <div className="text-xs font-bold text-[var(--primary)]">🔎 목적별로 찾기</div>
        <div className="text-[10.5px] font-bold text-[var(--sub)]">
          {tab === 'all' ? '계산기 이름을 몰라도' : `${list.length}개`}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1" role="tablist" aria-label="계산기 목적">
        {EXPLORER_TABS.map(t => {
          const selected = t.key === tab;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setTab(t.key);
                setExpanded(false);
              }}
              className={`min-w-0 cursor-pointer rounded-xl border-[1.5px] px-1 py-2 text-[11.5px] font-extrabold transition-colors ${
                selected
                  ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                  : 'border-[var(--line)] bg-white text-[var(--sub)] hover:border-[var(--primary)] hover:text-[var(--primary-dark)]'
              }`}
            >
              <span className="block truncate">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1.5 min-[400px]:grid-cols-3" role="tabpanel" aria-label={active.label}>
        {visible.map(c => (
          <Link
            key={c.href}
            href={c.href}
            className="flex min-w-0 items-center gap-1.5 rounded-xl border border-[var(--line)] bg-white px-2.5 py-2 no-underline transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-weak)]"
          >
            <span className="flex-none text-[13px]" aria-hidden>{c.icon}</span>
            <span className="min-w-0 truncate text-[12px] font-bold text-[var(--ink)]">{c.title}</span>
          </Link>
        ))}
      </div>

      {tab === 'all' && list.length > PREVIEW && (
        <button
          type="button"
          onClick={() => setExpanded(v => !v)}
          className="mt-2 min-h-[40px] w-full cursor-pointer rounded-xl border-[1.5px] border-[var(--line)] bg-white text-[12px] font-bold text-[var(--sub)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-dark)]"
        >
          {expanded ? '접기' : '전체 목록 모두 보기'}
        </button>
      )}
    </section>
  );
}

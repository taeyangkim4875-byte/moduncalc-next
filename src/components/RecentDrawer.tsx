'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HISTORY_EVENT, RECENT_MAX, getHistory, historyHref, type HistoryEntry } from '@/utils/calcHistory';
import { getCalc } from '@/data/calculators';
import { isEnPath } from '@/utils/locale';
import { trackRecentDrawer } from '@/utils/analytics';

function timeAgo(iso: string, isEn: boolean): string {
  const then = new Date(iso);
  const diff = Date.now() - then.getTime();
  if (!isEn) {
    if (!Number.isFinite(diff) || diff < 0) return '방금';
    const minutes = Math.floor(diff / 60_000);
    if (minutes < 1) return '방금';
    if (minutes < 60) return `${minutes}분 전`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}시간 전`;
    const days = Math.floor(hours / 24);
    if (days === 1) return '어제';
    if (days < 7) return `${days}일 전`;
    return `${then.getMonth() + 1}/${then.getDate()}`;
  }
  if (!Number.isFinite(diff) || diff < 0) return 'just now';
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'yesterday';
  if (days < 7) return `${days}d ago`;
  return `${then.getMonth() + 1}/${then.getDate()}`;
}

/**
 * 최근 계산 서랍.
 *
 * 값을 하나 넣어 볼 때마다 기록이 쌓이는데, 다시 그 계산기로 돌아가려면 메뉴를 거쳐야 했다.
 * 이 서랍은 이 브라우저에 남은 최근 10건을 어디서든 한 번에 꺼내 준다.
 * 저장은 기존 계산 기록(localStorage) 그대로라 서버로 보내는 값은 없다.
 *
 * 영문 페이지에서도 같은 서랍을 영문 라벨로 보여 준다. 기록의 calcId 가
 * /en/... 경로라서 누르면 그 영문 계산기가 입력값 그대로 다시 열린다.
 */
export default function RecentDrawer() {
  const pathname = usePathname();
  const isEn = isEnPath(pathname);
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [open, setOpen] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const load = () => setEntries(getHistory().slice(0, RECENT_MAX));
    load();
    window.addEventListener(HISTORY_EVENT, load);
    return () => window.removeEventListener(HISTORY_EVENT, load);
  }, []);

  // 다른 페이지로 넘어가면 서랍은 닫아 둔다.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (pathname === '/history' || pathname === '/en/history' || entries.length === 0) return null;

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => { setOpen(true); trackRecentDrawer('open', entries.length); }}
          className="fixed bottom-[86px] left-4 lg:left-[calc(var(--sb-w)+24px)] z-40 flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white py-2 pl-3 pr-3.5 text-[12px] font-bold text-[var(--ink)] shadow-[0_4px_16px_rgba(0,0,0,.10)] cursor-pointer transition-all hover:border-[var(--primary)] hover:text-[var(--primary)] active:scale-95"
          aria-label={isEn ? `Open recent calculations (${entries.length})` : `최근 계산 ${entries.length}건 열기`}
        >
          <span aria-hidden="true">🕘</span>
          {isEn ? 'Recent' : '최근 계산'}
          <span className="ml-0.5 rounded-full bg-[var(--primary-weak)] px-1.5 text-[10.5px] font-extrabold text-[var(--primary)]">
            {entries.length}
          </span>
        </button>
      )}

      {open && (
        <>
          <div
            className="fixed inset-0 z-[70] bg-black/35"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-label={isEn ? 'Recent calculations' : '최근 계산'}
            className="fixed inset-x-0 bottom-0 z-[80] mx-auto w-full max-w-[560px] rounded-t-[20px] bg-white px-5 pb-[calc(14px+env(safe-area-inset-bottom))] pt-4 shadow-[0_-8px_30px_rgba(0,0,0,.14)]"
          >
            <div className="mb-1 flex items-center justify-between">
              <h2 className="m-0 text-base font-extrabold text-[var(--ink)]">
                {isEn ? 'Recent calculations' : '최근 계산'}
              </h2>
              <div className="flex items-center gap-3">
                {!isEn && (
                  <Link
                    href="/history"
                    className="text-[12px] font-bold text-[var(--primary)] no-underline hover:underline"
                    onClick={() => setOpen(false)}
                  >
                    전체 기록 →
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={isEn ? 'Close' : '닫기'}
                  className="h-7 w-7 cursor-pointer rounded-lg border-0 bg-[var(--bg)] text-[15px] leading-none text-[var(--sub)]"
                >
                  ✕
                </button>
              </div>
            </div>
            <p className="m-0 mb-2 px-0.5 text-[11.5px] leading-relaxed text-[var(--sub)]">
              {isEn
                ? 'Stored only in this browser. Tap an entry to reopen it with the same inputs.'
                : '이 브라우저에만 저장돼요. 누르면 그때 입력값 그대로 다시 열립니다.'}
            </p>

            <ul className="m-0 max-h-[52vh] list-none overflow-y-auto p-0">
              {entries.map((entry, i) => {
                const meta = getCalc(entry.calcId);
                return (
                  <li key={`${entry.timestamp}-${i}`} className="border-b border-[var(--line)] last:border-b-0">
                    <Link
                      href={historyHref(entry)}
                      onClick={() => { setOpen(false); trackRecentDrawer('reopen', i + 1); }}
                      className="flex items-center gap-3 py-3 no-underline"
                    >
                      <span className="flex-none text-lg" aria-hidden="true">{meta?.icon ?? '📊'}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-bold text-[var(--ink)]">
                          {meta?.title ?? entry.calcId}
                        </span>
                        <span className="block truncate text-[12.5px] font-extrabold text-[var(--primary-dark)]">
                          {entry.primaryOutput}
                        </span>
                      </span>
                      <span className="flex-none text-[11px] text-[var(--sub)]">{timeAgo(entry.timestamp, isEn)}</span>
                      <span className="flex-none text-[11px] font-bold text-[var(--primary)]">
                        {isEn ? 'Open →' : '열기 →'}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </>
      )}
    </>
  );
}

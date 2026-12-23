'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  getProfileValues,
  deleteProfileKey,
  clearProfile,
  isStale,
  PROFILE_FIELDS,
  PROFILE_EVENT,
  type ProfileEntry,
} from '@/utils/profile';
import { isEnPath } from '@/utils/locale';

/** 영문 페이지용 프로필 항목 이름·단위 */
const PROFILE_FIELDS_EN: Record<string, { label: string; unit: string }> = {
  age: { label: 'Age', unit: 'yrs' },
  salary: { label: 'Annual salary', unit: '× ₩10K' },
  income: { label: 'Monthly income', unit: '× ₩10K' },
  wage: { label: 'Monthly wage', unit: '× ₩10K' },
  height: { label: 'Height', unit: 'cm' },
  weight: { label: 'Weight', unit: 'kg' },
  price: { label: 'Purchase price', unit: '× ₩10K' },
  amount: { label: 'Loan amount', unit: '× ₩10K' },
  jeonse: { label: 'Jeonse deposit', unit: '× ₩10K' },
  deposit: { label: 'Deposit', unit: '× ₩10K' },
  dependents: { label: 'Dependents', unit: 'persons' },
  years: { label: 'Contribution years', unit: 'yrs' },
  rate: { label: 'Interest rate', unit: '%' },
  term: { label: 'Loan term', unit: 'yrs' },
};

export default function ProfilePanel() {
  const isEn = isEnPath(usePathname());
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<Record<string, ProfileEntry>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  /* 저장된 항목 수 배지가 첫 화면부터 맞도록 마운트 때 바로 읽는다.
     예전에는 패널을 열어야만(open) entries 를 읽어서, 열기 전까지 배지가 0으로 보였다.
     다른 계산기가 조건을 저장·삭제하면 PROFILE_EVENT 로 다시 읽는다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const refresh = () => setEntries(getProfileValues());
    refresh();
    window.addEventListener(PROFILE_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(PROFILE_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const count = mounted ? Object.keys(entries).length : 0;

  function handleDelete(key: string) {
    deleteProfileKey(key);
    setEntries(getProfileValues());
  }

  function handleClearAll() {
    clearProfile();
    setEntries({});
  }

  if (!mounted) return null;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label={
          count > 0
            ? isEn
              ? `My info (${count} saved)`
              : `내 정보 (저장 ${count}개)`
            : isEn
              ? 'My info'
              : '내 정보'
        }
        className="flex min-h-[48px] flex-none items-center gap-1.5 rounded-xl border-[1.5px] border-[var(--line)] bg-white px-2.5 text-[13px] font-bold text-[var(--ink)] transition-colors hover:border-[var(--primary)] cursor-pointer sm:px-3"
      >
        <span aria-hidden="true">👤</span>
        {/* 320px 에서 검색창이 최소 150px 는 남도록 좁은 화면에서는 글자를 숨긴다 */}
        <span className="hidden min-[360px]:inline">{isEn ? 'My info' : '내 정보'}</span>
        {count > 0 && (
          <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-extrabold text-white">
            {count}
          </span>
        )}
      </button>

      {open && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <div className="relative bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-[480px] max-h-[80vh] overflow-y-auto shadow-xl">
            <div className="sticky top-0 bg-white px-5 pt-5 pb-3 border-b border-[var(--line)] flex items-center justify-between z-10">
              <h2 className="text-lg font-extrabold">👤 {isEn ? 'My info' : '내 정보'}</h2>
              <button
                onClick={() => setOpen(false)}
                aria-label={isEn ? 'Close' : '닫기'}
                className="text-[var(--sub)] text-lg bg-transparent border-0 cursor-pointer hover:text-[var(--ink)]"
              >✕</button>
            </div>

            <div className="px-5 py-4">
              {Object.keys(entries).length === 0 ? (
                <div className="text-center py-8 text-sm text-[var(--sub)]">
                  {isEn ? (
                    <>Nothing saved yet.<br />Values are saved automatically as you use calculators.</>
                  ) : (
                    <>저장된 정보가 없어요.<br />계산기를 사용하면 자동으로 저장됩니다.</>
                  )}
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {Object.entries(entries).map(([key, entry]) => {
                    const meta = isEn ? PROFILE_FIELDS_EN[key] : PROFILE_FIELDS[key];
                    if (!meta) return null;
                    const stale = isStale(entry);
                    const date = new Date(entry.updatedAt);
                    const dateStr = `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;

                    return (
                      <div
                        key={key}
                        className={`flex items-center justify-between p-3 rounded-xl border ${
                          stale ? 'border-[#F0C040] bg-[#FFFDF0]' : 'border-[var(--line)] bg-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[var(--ink)]">
                            {meta.label}
                            {stale && (
                              <span className="ml-1.5 text-[10px] font-extrabold text-[#C08800] bg-[#FFF3CC] px-1.5 py-0.5 rounded">
                                {isEn ? 'Old value' : '오래된 값'}
                              </span>
                            )}
                          </div>
                          <div className="text-[13px] text-[var(--sub)] mt-0.5">
                            {typeof entry.value === 'number'
                              ? entry.value.toLocaleString(isEn ? 'en-US' : 'ko-KR')
                              : entry.value}
                            {meta.unit} · {dateStr}
                          </div>
                        </div>
                        <button
                          onClick={() => handleDelete(key)}
                          className="text-[var(--sub)] text-xs bg-transparent border-0 cursor-pointer hover:text-[#E8344E] px-2 py-1"
                        >
                          {isEn ? 'Delete' : '삭제'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {Object.keys(entries).length > 0 && (
              <div className="px-5 pb-5 flex gap-2">
                <button
                  onClick={handleClearAll}
                  className="flex-1 py-3 rounded-xl text-sm font-bold border-[1.5px] border-[#E8344E] text-[#E8344E] bg-white cursor-pointer hover:bg-[#FFF0F0]"
                >
                  {isEn ? 'Clear all' : '전체 초기화'}
                </button>
              </div>
            )}

            <div className="px-5 pb-5">
              <div className="text-[11px] text-[var(--sub)] leading-relaxed bg-[#F8F9FA] rounded-xl p-3">
                {isEn
                  ? 'Values are stored only in this device’s browser and are never sent to a server. Clearing browser data deletes them.'
                  : '입력값은 이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다. 브라우저 데이터를 삭제하면 함께 삭제됩니다.'}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

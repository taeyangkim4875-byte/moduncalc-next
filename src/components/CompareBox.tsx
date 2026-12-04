'use client';

import { useEffect, useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import {
  COMPARE_MAX,
  addCompareItem,
  clearCompare,
  getCompareItems,
  removeCompareItem,
  subscribeCompare,
  type CompareDraft,
  type CompareItem,
} from '@/utils/compare';
import { trackCompareAdd, trackCompareRemove } from '@/utils/analytics';

export type { CompareDraft } from '@/utils/compare';

/**
 * 계산 비교함 — 조건만 바꿔 세 번까지 담아 나란히 본다.
 *
 * 저장은 localStorage 에만 하고 서버로 보내지 않는다(로그인 불필요).
 * 담는 값은 호출한 계산기가 이미 계산해 둔 결과 문자열이라, 화면 위 결과 카드와
 * 항상 같은 숫자다.
 */

interface CompareBoxProps {
  /** 계산기 식별자 (예: "loan") — 계산기별로 칸을 나눈다 */
  calcId: string;
  /** 담을 수 있는 시나리오들 (현재 결과, 슬라이더로 바꾼 결과 …) */
  drafts: CompareDraft[];
  title?: string;
}

export default function CompareBox({ calcId, drafts, title = '계산 비교함' }: CompareBoxProps) {
  const [items, setItems] = useState<CompareItem[]>([]);
  const [message, setMessage] = useState<{ tone: 'ok' | 'warn'; text: string } | null>(null);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setItems(getCompareItems(calcId));
    return subscribeCompare(() => setItems(getCompareItems(calcId)));
  }, [calcId]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function handleAdd(draft: CompareDraft) {
    const { status, items: next } = addCompareItem(calcId, {
      title: draft.title,
      sub: draft.sub,
      rows: draft.rows,
    });
    setItems(next);
    if (status === 'added') {
      trackCompareAdd(calcId, next.length);
      setMessage({ tone: 'ok', text: `비교함에 담았어요 (${next.length}/${COMPARE_MAX})` });
    } else if (status === 'duplicate') {
      setMessage({ tone: 'warn', text: '이미 담긴 조건이에요. 값을 바꾼 뒤 다시 담아 주세요.' });
    } else {
      setMessage({ tone: 'warn', text: `비교함이 가득 찼어요 (${COMPARE_MAX}개). 하나를 지운 뒤 담아 주세요.` });
    }
  }

  function handleRemove(id: string) {
    setItems(removeCompareItem(calcId, id));
    trackCompareRemove(calcId);
    setMessage(null);
  }

  function handleClear() {
    setItems(clearCompare(calcId));
    trackCompareRemove(calcId);
    setMessage(null);
  }

  const full = items.length >= COMPARE_MAX;
  const labels = items[0]?.rows.map(r => r.label) ?? [];

  return (
    <Card>
      <SectionTitle num="⚖">{title}</SectionTitle>
      <p className="text-[12.5px] text-[var(--sub)] leading-relaxed m-0 mb-3">
        조건을 바꿔 가며 최대 {COMPARE_MAX}개까지 담아 나란히 비교할 수 있어요.
        로그인 없이 이 브라우저에만 저장되고, 서버로 보내지 않습니다.
      </p>

      <div className="flex flex-wrap gap-2 mb-2.5">
        {drafts.map(draft => (
          <button
            key={draft.key}
            type="button"
            onClick={() => handleAdd(draft)}
            className={`inline-flex items-center gap-1.5 py-2.5 px-3.5 rounded-xl text-[13px] font-extrabold border-[1.5px] cursor-pointer transition-colors ${
              full
                ? 'bg-[#F2F4F6] border-[#E5E8EB] text-[#B0B8C1]'
                : 'bg-[var(--primary)] border-[var(--primary)] text-white hover:bg-[var(--primary-dark)]'
            }`}
          >
            <span aria-hidden="true">＋</span>
            {full ? '비교함이 가득 참' : draft.label}
          </button>
        ))}
        <span className="self-center text-[11.5px] font-bold text-[var(--sub)] ml-auto">
          {items.length}/{COMPARE_MAX}
        </span>
      </div>

      {message && (
        <div
          className={`text-[12px] font-bold rounded-xl px-3 py-2 mb-3 ${
            message.tone === 'ok'
              ? 'bg-[var(--green-weak)] text-[var(--green)]'
              : 'bg-[#FFF4E5] text-[#B86E00]'
          }`}
        >
          {message.text}
        </div>
      )}

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--bg)] p-4 text-center text-[12.5px] text-[var(--sub)] leading-relaxed">
          아직 담은 조건이 없어요.
          <br />
          위 버튼으로 담으면 여기에 나란히 놓고 비교할 수 있어요.
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[12px]">
              <thead>
                <tr>
                  <th className="text-left p-2 font-bold text-[var(--sub)] border-b border-[var(--line)] min-w-[74px]">
                    항목
                  </th>
                  {items.map(item => (
                    <th
                      key={item.id}
                      className="text-left p-2 border-b border-[var(--line)] min-w-[104px] align-top"
                    >
                      <div className="flex items-start justify-between gap-1">
                        <div className="min-w-0">
                          <div className="font-extrabold text-[var(--ink)] leading-snug break-keep">
                            {item.title}
                          </div>
                          {item.sub && (
                            <div className="text-[11px] font-semibold text-[var(--sub)] mt-0.5">
                              {item.sub}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemove(item.id)}
                          aria-label={`${item.title} 비교함에서 지우기`}
                          className="flex-none w-5 h-5 grid place-items-center rounded-md text-[var(--sub)] hover:bg-[#FDECEE] hover:text-[#E8344E] cursor-pointer text-[13px] leading-none"
                        >
                          ✕
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {labels.map(label => (
                  <tr key={label} className="border-b border-[var(--line)] last:border-b-0">
                    <td className="p-2 text-[var(--sub)] font-semibold align-top">{label}</td>
                    {items.map(item => (
                      <td
                        key={item.id}
                        className="p-2 font-bold text-[var(--ink)] align-top tabular-nums"
                      >
                        {item.rows.find(r => r.label === label)?.value ?? '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between mt-2.5">
            <span className="text-[11px] text-[var(--sub)]">
              {full ? '가득 찼어요. 다른 조건을 담으려면 하나를 지워 주세요.' : `${COMPARE_MAX - items.length}개 더 담을 수 있어요.`}
            </span>
            <button
              type="button"
              onClick={handleClear}
              className="text-[11.5px] font-bold text-[var(--sub)] underline underline-offset-2 cursor-pointer"
            >
              전부 지우기
            </button>
          </div>
        </>
      )}
    </Card>
  );
}

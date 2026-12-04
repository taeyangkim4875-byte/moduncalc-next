'use client';

import type { ReactNode } from 'react';
import Card, { SectionTitle } from './Card';

/**
 * A vs B 시뮬레이터의 공통 껍데기.
 *
 * 계산은 각 계산기(같은 순수 함수)가 하고, 이 컴포넌트는 슬라이더·두 값·차이만
 * 보여 준다. 숫자를 여기서 만들지 않으므로 결과 카드와 어긋날 수 없다.
 */

export interface SimMetric {
  label: string;
  /** 기준(A) 값 — 이미 포맷된 문자열 */
  base: string;
  /** 바꾼(B) 값 */
  alt: string;
  /** 차이 배지 (예: "+52,000원") */
  diff?: string;
  /** 좋아졌는지 나빠졌는지 */
  tone?: 'pos' | 'neg' | 'muted';
}

interface CompareSimulatorProps {
  title?: string;
  desc?: string;
  /** 슬라이더·프리셋 버튼 */
  controls: ReactNode;
  baseLabel: string;
  baseValue: string;
  baseSub?: string;
  altLabel: string;
  altValue: string;
  altSub?: string;
  metrics: SimMetric[];
  /** 막대 길이 비교용 (같은 단위) */
  bars?: { base: number; alt: number; label?: string };
  note?: string;
  onReset?: () => void;
}

function toneClass(tone: SimMetric['tone']): string {
  if (tone === 'pos') return 'text-[var(--green)] bg-[var(--green-weak)]';
  if (tone === 'neg') return 'text-[#E8344E] bg-[#FDECEE]';
  return 'text-[var(--sub)] bg-[#F2F4F6]';
}

export default function CompareSimulator({
  title = 'A vs B 시뮬레이터',
  desc,
  controls,
  baseLabel,
  baseValue,
  baseSub,
  altLabel,
  altValue,
  altSub,
  metrics,
  bars,
  note,
  onReset,
}: CompareSimulatorProps) {
  const barMax = bars ? Math.max(Math.abs(bars.base), Math.abs(bars.alt), 1) : 1;

  return (
    <Card>
      <SectionTitle num="✦">{title}</SectionTitle>
      {desc && (
        <p className="text-[12.5px] text-[var(--sub)] leading-relaxed m-0 mb-3.5">{desc}</p>
      )}

      <div className="mb-1">{controls}</div>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="text-[11.5px] font-bold text-[var(--sub)] underline underline-offset-2 mb-3 cursor-pointer"
        >
          슬라이더 초기화
        </button>
      )}

      <div className="grid grid-cols-2 gap-2.5 mb-4">
        <div className="rounded-xl border border-[var(--line)] bg-[#F7F8FA] p-3">
          <div className="text-[11px] font-extrabold text-[var(--sub)] mb-1 truncate">{baseLabel}</div>
          <div className="text-[17px] font-extrabold tracking-tight text-[#4E5968] leading-snug break-keep">
            {baseValue}
          </div>
          {baseSub && <div className="text-[11px] text-[var(--sub)] mt-0.5">{baseSub}</div>}
        </div>
        <div className="rounded-xl border-[1.5px] border-[var(--primary)] bg-[var(--primary-weak)] p-3">
          <div className="text-[11px] font-extrabold text-[var(--primary-dark)] mb-1 truncate">{altLabel}</div>
          <div className="text-[17px] font-extrabold tracking-tight text-[var(--primary-dark)] leading-snug break-keep">
            {altValue}
          </div>
          {altSub && <div className="text-[11px] text-[var(--primary-dark)] mt-0.5">{altSub}</div>}
        </div>
      </div>

      {bars && (
        <div className="mb-4">
          {bars.label && (
            <div className="text-[11px] font-bold text-[var(--sub)] mb-1.5">{bars.label}</div>
          )}
          <div className="h-3 rounded-full bg-[#F2F4F6] overflow-hidden mb-1.5">
            <div
              className="h-full rounded-full bg-[#B0B8C1] transition-all"
              style={{ width: `${Math.min(100, (Math.abs(bars.base) / barMax) * 100)}%` }}
            />
          </div>
          <div className="h-3 rounded-full bg-[#F2F4F6] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--primary)] transition-all"
              style={{ width: `${Math.min(100, (Math.abs(bars.alt) / barMax) * 100)}%` }}
            />
          </div>
        </div>
      )}

      <div className="border-t border-[var(--line)]">
        {metrics.map(m => (
          <div
            key={m.label}
            className="flex items-center justify-between gap-2 py-2.5 border-b border-[var(--line)] last:border-b-0"
          >
            <span className="text-[12.5px] text-[var(--sub)] font-semibold flex-none">{m.label}</span>
            <div className="flex items-center gap-1.5 text-[12.5px] min-w-0 justify-end flex-wrap">
              <span className="text-[var(--sub)]">{m.base}</span>
              <span className="text-[var(--sub)]" aria-hidden="true">→</span>
              <span className="font-extrabold text-[var(--ink)]">{m.alt}</span>
              {m.diff && (
                <span className={`text-[11px] font-extrabold px-1.5 py-0.5 rounded ${toneClass(m.tone)}`}>
                  {m.diff}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {note && (
        <p className="text-[11px] text-[#8B95A1] leading-relaxed m-0 mt-3">{note}</p>
      )}
    </Card>
  );
}

'use client';

import { useCallback, useState } from 'react';
import { usePathname } from 'next/navigation';
import { trackShareClick } from '@/utils/analytics';
import { isEnPath } from '@/utils/locale';

interface ResultShareProps {
  /** 계산기 이름 — GA 이벤트와 요약 앞머리에 쓴다 */
  title: string;
  /** 입력값과 결과를 한 줄로 — "연봉 3,600만원 · 부양가족 1인 → 월 2,894,000원" */
  summary: string;
  className?: string;
}

/** 공유용 주소 — 지금 주소에서 추적 파라미터만 걷어낸다. */
function shareUrl(): string {
  const url = new URL(window.location.href);
  for (const key of Array.from(url.searchParams.keys())) {
    if (key.startsWith('utm_') || key === 'fbclid' || key === 'gclid') {
      url.searchParams.delete(key);
    }
  }
  url.hash = '';
  return url.toString();
}

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
  }
}

/**
 * 결과 카드 바로 아래에 붙는 복사 두 개.
 * - 결과 링크: 지금 입력값이 담긴 주소만 복사 (열면 같은 결과가 다시 나온다)
 * - 한 줄 요약: 입력값과 결과, 주소를 한 줄로 복사 (카톡에 붙여넣으면 그대로 읽힌다)
 *
 * /en 페이지에서는 같은 버튼을 영문 라벨로 보여 준다.
 */
export default function ResultShare({ title, summary, className = '' }: ResultShareProps) {
  const isEn = isEnPath(usePathname());
  const [copied, setCopied] = useState<'link' | 'summary' | null>(null);

  const markCopied = useCallback((kind: 'link' | 'summary') => {
    setCopied(kind);
    setTimeout(() => setCopied(current => (current === kind ? null : current)), 2000);
  }, []);

  const copyLink = useCallback(async () => {
    await copyText(shareUrl());
    markCopied('link');
    trackShareClick('copy_result_link', title);
  }, [markCopied, title]);

  const copySummary = useCallback(async () => {
    await copyText(`${summary} · ${shareUrl()}`);
    markCopied('summary');
    trackShareClick('copy_summary', title);
  }, [markCopied, summary, title]);

  const buttonBase =
    'flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-2 rounded-xl border-[1.5px] bg-white text-[13px] font-bold cursor-pointer transition-all active:scale-[.97]';

  return (
    <div className={`mt-3 ${className}`}>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={copyLink}
          className={`${buttonBase} ${
            copied === 'link'
              ? 'border-[var(--primary)] text-[var(--primary)] bg-[var(--primary-weak)]'
              : 'border-[var(--line)] text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)]'
          }`}
        >
          {copied === 'link' ? (isEn ? '✓ Copied' : '✓ 복사했어요') : isEn ? '🔗 Copy result link' : '🔗 결과 링크 복사'}
        </button>
        <button
          type="button"
          onClick={copySummary}
          className={`${buttonBase} ${
            copied === 'summary'
              ? 'border-[var(--primary)] text-[var(--primary)] bg-[var(--primary-weak)]'
              : 'border-[var(--line)] text-[var(--ink)] hover:border-[var(--primary)] hover:text-[var(--primary)]'
          }`}
        >
          {copied === 'summary' ? (isEn ? '✓ Copied' : '✓ 복사했어요') : isEn ? '📋 Copy one-line summary' : '📋 한 줄 요약 복사'}
        </button>
      </div>
      <p className="m-0 mt-1.5 px-1 text-[11px] leading-relaxed text-[var(--sub)]">
        {isEn
          ? 'Paste it into a chat — the link reopens with your exact inputs.'
          : '카톡에 붙여넣으면 입력값까지 그대로 전달돼요.'}
      </p>
      <span aria-live="polite" className="sr-only">
        {copied ? (isEn ? 'Copied to clipboard.' : '클립보드에 복사했습니다.') : ''}
      </span>
    </div>
  );
}

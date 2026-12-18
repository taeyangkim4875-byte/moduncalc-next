'use client';

import { usePathname } from 'next/navigation';
import { realityComparison, realityComparisonEn, shortWon, shortWonEn } from '@/utils/reality';
import { isEnPath } from '@/utils/locale';

interface RealityLineProps {
  /** 견줄 금액 (원) */
  amount: number;
  /** 앞에 붙는 말 — "월 이자", "세후 이자", "퇴직금" 등 */
  label: string;
  /** 영문 페이지에서 앞에 붙는 말 (없으면 label 그대로) */
  labelEn?: string;
  className?: string;
}

/**
 * 결과 숫자 바로 아래에 붙는 생활 환산 한 줄.
 * 숫자를 다시 읽게 만들지 않도록 한 줄로 끝내고, 계산에는 전혀 관여하지 않는다.
 *
 * /en 페이지에서는 같은 줄을 영문으로 보여 준다(체감 단위 가격은 한국 기준 그대로).
 */
export default function RealityLine({ amount, label, labelEn, className = '' }: RealityLineProps) {
  const isEn = isEnPath(usePathname());
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const comparison = isEn ? realityComparisonEn(amount) : realityComparison(amount);
  if (!comparison) return null;

  return (
    <div className={`mt-3 rounded-xl border border-[var(--line)] bg-[#FBFCFD] px-3.5 py-2.5 ${className}`}>
      <p className="m-0 text-[12.5px] leading-relaxed text-[#4E5968] break-keep">
        <span className="mr-1.5 inline-block rounded bg-[var(--primary-weak)] px-1.5 py-0.5 text-[10.5px] font-extrabold text-[var(--primary)] align-[1px]">
          {isEn ? 'In real terms' : '현실 체감'}
        </span>
        {isEn ? (
          <>
            {labelEn ?? label}{' '}
            <b className="font-bold text-[var(--ink)]">{shortWonEn(amount)}</b>, {comparison}
          </>
        ) : (
          <>
            {label} <b className="font-bold text-[var(--ink)]">{shortWon(amount)}</b>, {comparison}
          </>
        )}
      </p>
    </div>
  );
}

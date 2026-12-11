import { realityComparison, shortWon } from '@/utils/reality';

interface RealityLineProps {
  /** 견줄 금액 (원) */
  amount: number;
  /** 앞에 붙는 말 — "월 이자", "세후 이자", "퇴직금" 등 */
  label: string;
  className?: string;
}

/**
 * 결과 숫자 바로 아래에 붙는 생활 환산 한 줄.
 * 숫자를 다시 읽게 만들지 않도록 한 줄로 끝내고, 계산에는 전혀 관여하지 않는다.
 */
export default function RealityLine({ amount, label, className = '' }: RealityLineProps) {
  if (!Number.isFinite(amount) || amount <= 0) return null;
  const comparison = realityComparison(amount);
  if (!comparison) return null;

  return (
    <div className={`mt-3 rounded-xl border border-[var(--line)] bg-[#FBFCFD] px-3.5 py-2.5 ${className}`}>
      <p className="m-0 text-[12.5px] leading-relaxed text-[#4E5968] break-keep">
        <span className="mr-1.5 inline-block rounded bg-[var(--primary-weak)] px-1.5 py-0.5 text-[10.5px] font-extrabold text-[var(--primary)] align-[1px]">
          현실 체감
        </span>
        {label} <b className="font-bold text-[var(--ink)]">{shortWon(amount)}</b>, {comparison}
      </p>
    </div>
  );
}

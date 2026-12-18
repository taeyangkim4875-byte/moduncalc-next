import Link from 'next/link';
import { getKoreaCultureTip } from '@/data/koreaCultureTips';

/**
 * 영문 계산기 페이지에 붙는 한국 문화·생활 팁 박스.
 *
 * 따뜻한 크림색 카드로 다른 흰 카드와 구분되어 "한국은 왜 이렇지?" 하고
 * 눈에 들어오게 한다. 각 팁은 가이드(/en/guide/*)와 문화 도구로 이어진다.
 * 데이터가 없는 경로에서는 아무것도 그리지 않는다.
 */
export default function KoreaCultureTip({ route }: { route: string }) {
  const tip = getKoreaCultureTip(route);
  if (!tip) return null;

  return (
    <section
      aria-label="Korea culture tip"
      className="mb-3.5 rounded-[var(--radius)] border border-[#FFE0A3] bg-[#FFF9EC] p-5 shadow-[var(--shadow)]"
    >
      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#B26A00]">
        <span aria-hidden="true">🇰🇷</span> Korea Culture Tip
      </div>
      <h2 className="m-0 mb-1.5 flex items-start gap-2 text-base font-extrabold leading-snug text-[var(--ink)]">
        <span aria-hidden="true" className="flex-none">{tip.emoji}</span>
        <span>{tip.title}</span>
      </h2>
      <p className="m-0 text-sm leading-relaxed text-[#4E5968]">{tip.body}</p>
      {(tip.guide || tip.tool) && (
        <div className="mt-3.5 flex flex-wrap gap-2">
          {tip.guide && (
            <Link
              href={tip.guide.href}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#F3D08A] bg-white px-3 text-xs font-extrabold text-[#8A5300] no-underline transition-colors hover:border-[#B26A00]"
            >
              <span aria-hidden="true">📖</span>
              {tip.guide.label}
              <span aria-hidden="true">→</span>
            </Link>
          )}
          {tip.tool && (
            <Link
              href={tip.tool.href}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-3 text-xs font-extrabold text-[var(--primary-dark)] no-underline ring-1 ring-[var(--line)] transition-colors hover:ring-[var(--primary)]"
            >
              <span aria-hidden="true">{tip.emoji}</span>
              {tip.tool.label}
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      )}
    </section>
  );
}

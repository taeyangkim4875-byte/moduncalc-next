'use client';

import Link from 'next/link';
import { getBenefitNudges, type BenefitContext } from '@/utils/benefits';
import { trackChainClick } from '@/utils/analytics';

/**
 * 계산 결과 바로 뒤에 오는 '놓치기 쉬운 혜택 · 다음 행동'.
 *
 * 지금 입력한 조건(연봉·나이·대출·저축액)에 따라 규칙이 달라진다(src/utils/benefits.ts).
 * 같은 계산 사이트 안의 다음 계산기와, 모든 체크·모든 지원금·모든 ETF로 이어진다.
 * 클라이언트 컴포넌트라 결과가 나온 뒤 현재 값으로 조건을 판단한다.
 */

const SITE_STYLE: Record<string, { bg: string; text: string }> = {
  '모든 체크': { bg: 'bg-[var(--green-weak)]', text: 'text-[var(--green)]' },
  '모든 지원금': { bg: 'bg-[var(--violet-weak)]', text: 'text-[var(--violet)]' },
  '모든 ETF': { bg: 'bg-[#FFF4E5]', text: 'text-[#B26A00]' },
  '모든 계산기': { bg: 'bg-[var(--primary-weak)]', text: 'text-[var(--primary-dark)]' },
};

export default function MissingBenefits(ctx: BenefitContext) {
  const nudges = getBenefitNudges(ctx);
  if (nudges.length === 0) return null;

  return (
    <section aria-label="놓치기 쉬운 혜택과 다음 행동" className="mt-4 mb-3">
      <h2 className="mb-2 px-1 text-sm font-extrabold text-[var(--ink)]">
        놓치기 쉬운 혜택 · 다음 행동
      </h2>
      <div className="flex flex-col gap-2">
        {nudges.map(nudge => {
          const isExternal = /^https?:\/\//.test(nudge.href);
          const style = nudge.site ? SITE_STYLE[nudge.site] : undefined;
          const body = (
            <>
              <span aria-hidden="true" className="flex h-8 w-8 flex-none items-center justify-center rounded-xl bg-[var(--bg)] text-base">
                {nudge.emoji}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  {nudge.site && (
                    <span className={`rounded px-1 py-0.5 text-[9.5px] font-extrabold ${style?.bg ?? 'bg-[var(--primary-weak)]'} ${style?.text ?? 'text-[var(--primary-dark)]'}`}>
                      {nudge.site}
                    </span>
                  )}
                  <span className="text-[13px] font-extrabold leading-snug text-[var(--ink)] group-hover:text-[var(--primary-dark)]">
                    {nudge.title}
                  </span>
                </span>
                <span className="mt-0.5 block text-[11.5px] leading-snug text-[var(--sub)]">
                  {nudge.desc}
                </span>
              </span>
              <span aria-hidden="true" className="flex-none text-[var(--sub)] transition-colors group-hover:text-[var(--primary)]">
                →
              </span>
            </>
          );
          const cls =
            'group flex items-center gap-2.5 rounded-2xl border border-[var(--line)] bg-white px-3 py-2.5 no-underline transition-all hover:border-[var(--primary)] hover:shadow-sm';

          return isExternal ? (
            <a
              key={nudge.id}
              href={nudge.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackChainClick(ctx.route, nudge.href)}
              className={cls}
            >
              {body}
            </a>
          ) : (
            <Link
              key={nudge.id}
              href={nudge.href}
              onClick={() => trackChainClick(ctx.route, nudge.href)}
              className={cls}
            >
              {body}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

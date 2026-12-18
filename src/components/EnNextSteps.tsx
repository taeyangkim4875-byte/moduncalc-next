'use client';

import Link from 'next/link';
import { getCalc } from '@/data/calculators';
import { buildEnNextHref, getEnNextSteps } from '@/data/enNextSteps';
import { trackChainClick } from '@/utils/analytics';

/**
 * 영문 계산기 결과 바로 아래에 붙는 "What to check next" 여정 카드.
 *
 * 한국어판 NextStepCards 와 같은 역할이다. 현재 입력값(params)을 다음 계산기의
 * 쿼리 파라미터로 넘겨, 링크를 누르면 다음 계산기가 같은 조건으로 바로 결과를
 * 보여 주게 한다(입력 이름·단위 차이는 enNextSteps.ts 에서 맞춘다).
 *
 * params 를 주지 않으면 매핑 없이 주소만 넘긴다(서버 페이지에서 렌더할 때).
 */
interface EnNextStepsProps {
  from: string;
  params?: Record<string, string | number | boolean>;
  title?: string;
}

export default function EnNextSteps({ from, params, title = 'What to check next' }: EnNextStepsProps) {
  const steps = getEnNextSteps(from).slice(0, 3);
  if (steps.length === 0) return null;
  const carriesValues = !!params && Object.keys(params).length > 0 && steps.some(s => (s.map?.length ?? 0) > 0);

  return (
    <section aria-label={title} className="mb-3.5 mt-4">
      <div className="mb-2 flex items-center justify-between gap-2 px-1">
        <h2 className="m-0 text-sm font-extrabold text-[var(--ink)]">✓ {title}</h2>
        {carriesValues && (
          <span className="text-[10.5px] font-bold text-[var(--sub)]">Your numbers carry over</span>
        )}
      </div>
      <div className="flex flex-col gap-2">
        {steps.map(step => {
          const target = getCalc(step.to);
          const href = buildEnNextHref(step, params);
          return (
            <Link
              key={step.to}
              href={href}
              onClick={() => trackChainClick(from, step.to)}
              className="group flex items-center gap-3 rounded-2xl border-[1.5px] border-[var(--line)] bg-white p-3.5 no-underline transition-all hover:border-[var(--primary)] hover:shadow-sm"
            >
              <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[var(--primary-weak)] text-lg" aria-hidden="true">
                {target?.icon ?? '🔗'}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold text-[var(--ink)] group-hover:text-[var(--primary-dark)]">
                  {step.label}
                </span>
                <span className="mt-0.5 block text-xs leading-snug text-[var(--sub)]">{step.reason}</span>
              </span>
              <span className="flex-none text-lg text-[var(--sub)] transition-colors group-hover:text-[var(--primary)]" aria-hidden="true">
                →
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

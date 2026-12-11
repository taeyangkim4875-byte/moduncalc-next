import Link from 'next/link';
import { NEXT_STEPS } from '@/data/nextSteps';

/**
 * 계산기 결과 바로 아래에 오는 '다음 할 일' 카드.
 *
 * 서버 컴포넌트라 JS 없이 HTML에 그대로 남습니다 — 네이버·구글 로봇이 링크를
 * 그대로 읽고, 첫 화면에서 결과를 본 사람이 스크롤을 내리지 않고도 다음 계산으로
 * 넘어갈 수 있습니다. 노출할 링크는 src/data/nextSteps.ts 에 경로별로 등록합니다.
 */
export default function NextSteps({ route }: { route: string }) {
  const group = NEXT_STEPS[route];
  if (!group || group.links.length === 0) return null;

  return (
    <section aria-labelledby={`next-steps-${route.replace(/\//g, '-')}`} className="mt-4 mb-2">
      <h2
        id={`next-steps-${route.replace(/\//g, '-')}`}
        className="mb-2 px-1 text-[13px] font-extrabold text-[var(--ink)]"
      >
        {group.title}
      </h2>
      <div className="flex flex-col gap-2">
        {group.links.map(link => {
          const body = (
            <>
              <span aria-hidden="true" className="text-xl leading-none">{link.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13.5px] font-extrabold text-[var(--ink)] group-hover:text-[var(--primary-dark)]">
                    {link.label}
                  </span>
                  {link.site && (
                    <span className="flex-none rounded bg-[var(--primary-weak)] px-1 py-0.5 text-[9.5px] font-extrabold text-[var(--primary-dark)]">
                      {link.site}
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-[11.5px] leading-snug text-[var(--sub)]">{link.desc}</div>
              </div>
              <span aria-hidden="true" className="flex-none text-[var(--sub)] transition-colors group-hover:text-[var(--primary)]">
                →
              </span>
            </>
          );
          const cls =
            'group flex items-center gap-2.5 rounded-2xl border-[1.5px] border-[var(--line)] bg-white px-3.5 py-3 no-underline transition-all hover:border-[var(--primary)] hover:shadow-sm';

          return link.site ? (
            <a key={link.href} href={link.href} className={cls}>
              {body}
            </a>
          ) : (
            <Link key={link.href} href={link.href} className={cls}>
              {body}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

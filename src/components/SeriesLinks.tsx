'use client';

import { useEffect, useState } from 'react';
import { SERIES_LINKS } from '@/data/seriesLinks';
import { SERIES_PARAM_RULES, appendSeriesParams } from '@/data/seriesParams';
import { PARAMS_EVENT } from '@/utils/params';

/**
 * 계산을 마친 뒤 실제로 해야 할 일로 이어 주는 블록.
 *
 * 세금·보험·계약 계산기는 결과 숫자에서 끝나지 않고, 서류 점검(모든 체크)이나
 * 신청 자격(모든 지원금), 문서 작성(모든 서식)으로 이어집니다. 그 연결이 실제로
 * 도움이 되는 페이지에만 src/data/seriesLinks.ts 에 등록해 렌더합니다.
 *
 * 자리는 항상 계산기(결과 박스) 바로 아래입니다. 본문 끝에 두면 결과를 본
 * 사람이 다음 할 일을 만나기까지 SEO 본문 1,500~2,000자를 지나야 해서,
 * 연결해 둔 의미가 없었습니다. 페이지들도 이 컴포넌트를 계산기 직후에 둡니다.
 *
 * 계산을 마치면 이 페이지 주소에 입력값이 남고(setParams), 그 값이 아래 링크의
 * 쿼리스트링으로 넘어갑니다. 서버에서 그린 HTML 은 등록된 주소 그대로이고,
 * 하이드레이션 뒤에 현재 입력값이 붙습니다(첫 렌더와 어긋나지 않게 effect 에서만).
 */
const SITE_STYLE: Record<string, { emoji: string; bg: string; text: string }> = {
  '모든 체크': { emoji: '✅', bg: 'bg-[var(--green-weak)]', text: 'text-[var(--green)]' },
  '모든 지원금': { emoji: '💰', bg: 'bg-[var(--violet-weak)]', text: 'text-[var(--violet)]' },
  '모든 서식': { emoji: '📝', bg: 'bg-[var(--primary-weak)]', text: 'text-[var(--primary-dark)]' },
};

export default function SeriesLinks({ route }: { route: string }) {
  const links = SERIES_LINKS[route];
  const hasRules = Boolean(SERIES_PARAM_RULES[route]?.length);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!hasRules) return;
    const sync = () => setSearch(window.location.search);
    sync();
    window.addEventListener(PARAMS_EVENT, sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener(PARAMS_EVENT, sync);
      window.removeEventListener('popstate', sync);
    };
  }, [hasRules]);

  if (!links || links.length === 0) return null;

  return (
    <section className="mt-3 mb-4 overflow-hidden rounded-[var(--radius)] border-[1.5px] border-[var(--primary-weak)] bg-white shadow-[var(--shadow)]">
      <div className="flex items-center gap-2 bg-[var(--primary-weak)] px-4 py-2.5">
        <span className="rounded bg-white/70 px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-[var(--primary-dark)]">
          모든 시리즈
        </span>
        <h2 className="m-0 text-[14.5px] font-extrabold text-[var(--ink)]">이어서 할 일</h2>
      </div>

      <p className="m-0 px-4 pt-3 text-[12.5px] leading-relaxed text-[var(--sub)]">
        결과 숫자만 보고 끝내지 말고, 점검·신청·서류 작성을 자매 사이트에서 바로 이어서 하세요.
      </p>

      <div className="flex flex-col gap-2 p-3.5">
        {links.map(link => {
          const href = hasRules && search ? appendSeriesParams(link.href, route, search) : link.href;
          const carriesInputs = href !== link.href;
          const style = SITE_STYLE[link.site];
          return (
            <a
              key={link.href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2.5 rounded-xl border border-[var(--line)] bg-white p-3 no-underline transition-all hover:-translate-y-px hover:border-[var(--primary)] hover:shadow-[var(--shadow)]"
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-lg text-[12px] ${style?.bg ?? 'bg-[var(--primary-weak)]'}`}
              >
                {style?.emoji ?? '🔗'}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  <span className={`text-[10px] font-extrabold ${style?.text ?? 'text-[var(--primary-dark)]'}`}>
                    {link.site}
                  </span>
                  <span className="text-[13.5px] font-bold text-[var(--ink)] group-hover:text-[var(--primary-dark)]">
                    {link.title}
                  </span>
                  {carriesInputs && (
                    <span className="rounded bg-[var(--green-weak)] px-1.5 py-0.5 text-[10px] font-extrabold text-[var(--green)]">
                      입력값 포함
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-[12px] leading-relaxed text-[#4E5968]">{link.desc}</span>
              </span>
              <span aria-hidden="true" className="mt-1 text-[13px] text-[var(--sub)] group-hover:text-[var(--primary)]">
                →
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

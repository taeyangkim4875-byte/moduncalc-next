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
 * 계산을 마치면 이 페이지 주소에 입력값이 남고(setParams), 그 값이 아래 링크의
 * 쿼리스트링으로 넘어갑니다. 서버에서 그린 HTML 은 등록된 주소 그대로이고,
 * 하이드레이션 뒤에 현재 입력값이 붙습니다(첫 렌더와 어긋나지 않게 effect 에서만).
 */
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
    <section className="bg-white rounded-[var(--radius)] shadow-[var(--shadow)] p-5 mb-3.5">
      <div className="flex items-baseline justify-between mb-1">
        <h2 className="text-base font-extrabold">이어서 확인하면 좋은 것</h2>
        <span className="text-[11px] font-bold text-[var(--sub)]">모든 시리즈</span>
      </div>
      <p className="m-0 mb-3 text-[12.5px] text-[var(--sub)]">
        계산 결과를 확인했다면, 실제 점검과 신청은 자매 사이트에서 이어서 하세요.
      </p>

      <div className="flex flex-col gap-2">
        {links.map(link => {
          const href = hasRules && search ? appendSeriesParams(link.href, route, search) : link.href;
          const carriesInputs = href !== link.href;
          return (
            <a
              key={link.href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 no-underline hover:border-[var(--primary)] transition-colors"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[var(--primary-weak)] text-[var(--primary-dark)]">
                  {link.site}
                </span>
                <span className="text-[13px] font-bold text-[var(--ink)]">{link.title}</span>
                {carriesInputs && (
                  <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[var(--green-weak)] text-[var(--green)]">
                    입력값 포함
                  </span>
                )}
                <span className="ml-auto text-[var(--sub)] text-[12px]" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="m-0 text-[12px] leading-relaxed text-[#4E5968]">{link.desc}</p>
            </a>
          );
        })}
      </div>
    </section>
  );
}

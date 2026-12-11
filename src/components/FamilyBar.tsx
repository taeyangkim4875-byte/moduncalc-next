'use client';

import { usePathname } from 'next/navigation';

/**
 * '모든 시리즈' 상단 1줄 패밀리 바.
 *
 * 계산기·체크·지원금·서식·ETF 다섯 사이트를 한 줄로 오갑니다. 사이트끼리 오가는
 * 링크는 이미 푸터에 있지만, 정작 다른 사이트로 넘어가고 싶은 순간은 계산을
 * 막 끝냈을 때인데 그 링크는 본문 끝까지 내려야 보입니다. 그래서 모든 페이지
 * 맨 위, 검색창 위에 얇게 한 줄로 붙였습니다.
 *
 * 높이는 38px 로 고정하고 가로 스크롤(overflow-x-auto + whitespace-nowrap)로
 * 두었습니다. 좁은 화면에서 항목이 줄바꿈되면 높이가 두 줄로 커지며 첫 화면
 * 본문을 밀어내기 때문입니다. 모바일에서는 왼쪽 위 햄버거 버튼(40px) 자리를
 * pl-14 로 비워 둡니다. 영문 페이지(/en)에는 한국어 자매 사이트가 맞지 않아
 * 감춥니다.
 */
const SERIES = [
  { key: 'calc', emoji: '🧮', name: '모든 계산기', href: 'https://moduncalc.com' },
  { key: 'check', emoji: '✅', name: '모든 체크', href: 'https://check.moduncalc.com' },
  { key: 'youth', emoji: '💰', name: '모든 지원금', href: 'https://youth.moduncalc.com' },
  { key: 'form', emoji: '📝', name: '모든 서식', href: 'https://form.moduncalc.com' },
  { key: 'etf', emoji: '📈', name: '모든 ETF', href: 'https://etf.moduncalc.com' },
] as const;

export default function FamilyBar() {
  const pathname = usePathname() ?? '';
  if (pathname.startsWith('/en')) return null;

  return (
    <nav aria-label="모든 시리즈 사이트" className="border-b border-[var(--line)] bg-white">
      <div className="flex h-[38px] items-stretch gap-0.5 overflow-x-auto whitespace-nowrap pl-14 pr-3 lg:pl-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SERIES.map(s => {
          const current = s.key === 'calc';
          return (
            <a
              key={s.key}
              href={s.href}
              aria-current={current ? 'true' : undefined}
              title={current ? `${s.name} — 지금 보는 사이트` : `${s.name} 사이트로 이동`}
              className={`flex flex-none items-center gap-1 border-b-2 px-1.5 text-[12.5px] font-bold no-underline transition-colors ${
                current
                  ? 'border-[var(--primary)] text-[var(--primary-dark)]'
                  : 'border-transparent text-[#4E5968] hover:text-[var(--primary-dark)]'
              }`}
            >
              <span aria-hidden="true" className="text-[13px] leading-none">{s.emoji}</span>
              <span>{s.name}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

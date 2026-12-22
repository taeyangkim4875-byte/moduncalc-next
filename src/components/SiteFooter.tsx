'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CURRENT_YEAR } from '@/data/constants';
import { isEnPath } from '@/utils/locale';

/**
 * 모든 페이지 맨 아래 정책 링크 묶음.
 *
 * PageLayout 은 서버 컴포넌트라 경로를 읽을 수 없어서, 언어가 갈리는
 * 이 부분만 클라이언트 컴포넌트로 떼어냈습니다.
 *
 * 정책 문서는 한국어(/privacy 등)와 영문(/en/privacy 등)을 따로 발행합니다.
 * 영문 페이지에서는 영문판을 가리킵니다. 양쪽 내용이 같아야 하므로 한쪽을
 * 고치면 다른 쪽도 함께 고칠 것.
 *
 * 변경 이력(changelog)만 한국어 단일 발행이라 그 점을 한 줄로 알립니다.
 */

/** 같은 운영자가 만든 '모든 시리즈' 사이트. 새 사이트를 열면 다섯 곳 모두에 추가할 것. */
const SERIES = [
  {
    key: 'calc',
    name: '모든 계산기',
    tagline: '연봉·적금·대출·세금 계산',
    href: 'https://moduncalc.com',
    domain: 'moduncalc.com',
  },
  {
    key: 'check',
    name: '모든 체크',
    tagline: '놓치기 쉬운 절차 점검',
    href: 'https://check.moduncalc.com',
    domain: 'check.moduncalc.com',
  },
  {
    key: 'youth',
    name: '모든 지원금',
    tagline: '청년 지원금·정책 매칭',
    href: 'https://youth.moduncalc.com',
    domain: 'youth.moduncalc.com',
  },
  {
    key: 'form',
    name: '모든 서식',
    tagline: '계약서·통지서 무료 작성',
    href: 'https://form.moduncalc.com',
    domain: 'form.moduncalc.com',
  },
  {
    key: 'etf',
    name: '모든 ETF',
    tagline: '레버리지 ETF 주말 예상가',
    href: 'https://etf.moduncalc.com',
    domain: 'etf.moduncalc.com',
  },
] as const;

function SeriesNav() {
  return (
    <nav aria-label="모든 시리즈" className="mb-4 text-left no-print">
      <p className="m-0 mb-2 text-[11px] font-bold tracking-wide text-[var(--sub)]">모든 시리즈</p>
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 md:grid-cols-3">
        {SERIES.map(s => {
          const current = s.key === 'calc';
          const inner = (
            <>
              <span className="flex items-center gap-1.5">
                <span className="text-[12px] font-extrabold text-[var(--ink)]">{s.name}</span>
                {current ? (
                  <span className="rounded px-1 py-0.5 text-[9px] font-bold text-[var(--primary-dark)] bg-[var(--primary-weak)]">
                    현재
                  </span>
                ) : (
                  <span aria-hidden="true" className="text-[10px] text-[var(--sub)]">
                    ↗
                  </span>
                )}
              </span>
              <span className="mt-0.5 block text-[10.5px] text-[var(--sub)]">{s.tagline}</span>
            </>
          );

          return current ? (
            <div
              key={s.key}
              className="rounded-xl border border-[var(--primary)] bg-[var(--primary-weak)] px-3 py-2"
            >
              {inner}
            </div>
          ) : (
            <a
              key={s.key}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[var(--line)] px-3 py-2 no-underline transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-weak)]"
            >
              {inner}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export default function SiteFooter() {
  const isEn = isEnPath(usePathname());

  const links = isEn
    ? [
        { href: '/en', label: 'All calculators' },
        { href: '/en/guide', label: 'Guides' },
        { href: '/en/about', label: 'About' },
        { href: '/en/contact', label: 'Contact' },
        { href: '/en/privacy', label: 'Privacy' },
        { href: '/en/terms', label: 'Terms' },
        { href: '/en/disclaimer', label: 'Disclaimer' },
        { href: '/changelog', label: 'Changelog' },
      ]
    : [
        { href: '/about', label: '소개' },
        { href: '/editorial-policy', label: '편집 원칙' },
        { href: '/changelog', label: '변경 이력' },
        { href: '/contact', label: '문의하기' },
        { href: '/privacy', label: '개인정보처리방침' },
        { href: '/terms', label: '이용약관' },
        { href: '/disclaimer', label: '면책조항' },
      ];

  return (
    <footer className="mt-8 pt-6 border-t border-[var(--line)] text-center text-xs text-[var(--sub)]">
      {/* 영문 페이지에는 한국어 자매 사이트 안내를 내보내지 않는다(한국어 문자열 누출 방지) */}
      {!isEn && <SeriesNav />}
      <nav className="mb-3 flex flex-wrap justify-center gap-x-3 gap-y-0">
        {links.map(l => (
          <Link key={l.href} href={l.href} className="inline-flex min-h-[36px] items-center px-1 text-[var(--sub)] no-underline hover:text-[var(--ink)]">
            {l.label}
          </Link>
        ))}
      </nav>
      {!isEn && (
        <div className="mb-3 flex justify-center">
          {/* 검은망고(개발자·AI 툴 큐레이션 마켓) 공식 소개 글 배지 — 2026-12-21 공개 */}
          <a
            href="https://www.mangomarket.ai.kr/service/moduncalc?ref=moduncalc"
            target="_blank"
            rel="noopener"
            className="inline-block rounded-xl no-underline opacity-90 transition-opacity hover:opacity-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- 공식 제공 SVG 배지 */}
            <img
              src="https://www.mangomarket.ai.kr/assets/badge.svg?v=46"
              alt="검은망고에서 만나보세요"
              width={150}
              height={39}
              loading="lazy"
            />
          </a>
        </div>
      )}
      {isEn && (
        <p className="mt-0 mb-2 text-[11px] text-[var(--sub)]">
          The changelog is published in Korean only.
        </p>
      )}
      <p className="m-0">
        {isEn
          ? `© ${CURRENT_YEAR} moduncalc.com · Taeyang Kim`
          : `© ${CURRENT_YEAR} 모든 계산기(moduncalc.com) · 김태양`}
      </p>
    </footer>
  );
}

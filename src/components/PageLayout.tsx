// slot="middle"(300x250)은 여기서 렌더하지 않습니다.
// children 뒤에 두면 SEO 본문 1,500~2,000자를 모두 지난 자리가 되어
// 뷰어빌리티가 15% 까지 떨어졌습니다(상단 320x100은 84%). eCPM 이 7.4배인
// 사각형 배너를 거기 두는 건 손해라, 트래픽 상위 페이지의 계산기 직후에
// 개별로 배치합니다.
import AdFitBanner, { AdFitLoader } from './AdFitBanner';
import FamilyBar from './FamilyBar';
import SearchBar from './SearchBar';
import RelatedCalcs from './RelatedCalcs';
import RelatedGuides from './RelatedGuides';
import FirstSaveNotice from './FirstSaveNotice';
import PageMeta from './PageMeta';
import SiteFooter from './SiteFooter';

interface PageLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  /**
   * 첫 화면 즉답 블록(QuickAnswer).
   *
   * 검색 결과에서 노출만 크고 클릭이 적은 페이지는 결론이 화면 아래에 숨어
   * 있는 경우가 많다. 상단 배너보다도 위, 제목 바로 아래에 답을 먼저 둔다.
   */
  quickAnswer?: React.ReactNode;
  /**
   * 영문 페이지(/en)는 한국어 패밀리 바·광고를 싣지 않는다.
   * 영문 계산기는 noindex 이고 AdSense/AdFit/한국어 제휴 카드를 넣지 않는 것이
   * 정책이다. 라우트 경로가 아니라 이 prop 으로 명시해서, 영문 페이지가
   * 실수로 광고 슬롯을 물려받지 않게 한다.
   */
  locale?: 'ko' | 'en';
  children: React.ReactNode;
}

export default function PageLayout({ eyebrow, title, description, quickAnswer, locale = 'ko', children }: PageLayoutProps) {
  const isEn = locale === 'en';
  return (
    <div className="max-w-[560px] mx-auto">
      {/* 모든 페이지 맨 위, 검색창보다 먼저 — 본문 폭(560px)에 맞춰 한 줄로 둔다 */}
      {!isEn && <FamilyBar />}
      <div className="px-4 py-5">
        <SearchBar />
        <header className="px-1 pb-5">
          <div className="text-[13px] font-bold text-[var(--primary)] tracking-wide">{eyebrow}</div>
          <h1 className="mt-1.5 mb-2 text-2xl font-extrabold leading-tight tracking-tight">{title}</h1>
          <p className="m-0 text-sm text-[var(--sub)]">{description}</p>
        </header>
        {quickAnswer}
        {!isEn && <AdFitBanner slot="top" />}
        {children}
        <RelatedGuides />
        <RelatedCalcs />
        <FirstSaveNotice />
        <PageMeta />
        <SiteFooter />
        {/* ins 가 모두 DOM 에 올라간 뒤 스크립트가 실행되도록 마지막에 둔다 */}
        {!isEn && <AdFitLoader />}
      </div>
    </div>
  );
}

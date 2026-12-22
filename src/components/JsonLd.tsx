export function WebsiteJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '모든 계산기',
    alternateName: 'Moduncalc',
    url: 'https://moduncalc.com',
    description: '연봉, 적금, 대출, 건강, 세금 무료 계산기 모음. 2026년 최신 정책 반영.',
    publisher: {
      '@type': 'Organization',
      name: '모든 계산기',
      alternateName: 'Moduncalc',
      url: 'https://moduncalc.com',
      founder: {
        '@type': 'Person',
        name: '김태양',
      },
    },
    inLanguage: 'ko',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://moduncalc.com/?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  // 폐기 예정(deprecated).
  //
  // 예전에는 이 컴포넌트가 화면에 없는 Q&A 까지 FAQPage 로 마크업했습니다.
  // 구조화 데이터 가이드라인은 마크업한 질문·답변이 페이지에 실제로 보여야 한다고
  // 정하고 있어, 화면에 없는 항목을 마크업하면 리치 결과에서 제외되거나
  // 스팸으로 분류될 수 있습니다. 2026-12 감사에서 131개 페이지가 이 상태였습니다.
  //
  // 지금은 화면에 그리는 SeoFaq 가 같은 항목으로 FAQPage 를 함께 출력합니다.
  // (src/components/SeoContent.tsx) 호출부를 한 번에 지우지 않으려고 남겨 둔
  // 빈 컴포넌트이며, 아무것도 렌더하지 않습니다.
  void items;
  return null;
}

/**
 * 화면에 FAQ 를 직접 그리는 페이지용 마크업 전용 컴포넌트.
 * (SeoFaq 를 쓰지 않고 자체 UI 로 Q&A 를 렌더하는 영문 가이드에서 사용)
 * 항목은 반드시 그 페이지에 보이는 것과 같은 배열을 넘겨야 합니다.
 */
export function FaqSchema({ items }: { items: { q: string; a: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; href: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `https://moduncalc.com${item.href}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function CalculatorJsonLd({ name, description, url }: { name: string; description: string; url: string }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
    author: { '@type': 'Person', name: '김태양', url: 'https://moduncalc.com/about' },
    publisher: { '@type': 'Organization', name: '모든 계산기', url: 'https://moduncalc.com' },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: '모든 계산기',
    alternateName: 'Moduncalc',
    url: 'https://moduncalc.com',
    logo: 'https://moduncalc.com/icons/icon.svg',
    description: '2026년 최신 세법·요율을 반영한 무료 계산기 85종을 제공하는 웹 서비스',
    founder: { '@type': 'Person', name: '김태양', url: 'https://moduncalc.com/about' },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'taeyang.kim4875@gmail.com',
      contactType: 'customer service',
      availableLanguage: ['Korean', 'English'],
    },
    sameAs: [],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/**
 * 가이드 글용 Article 구조화 데이터.
 *
 * 작성자는 실제 운영자(김태양) 개인으로 둡니다. 화면에 드러난 작성·검토 정보와
 * 구조화 데이터가 어긋나지 않도록 author 를 Organization 이 아닌 Person 으로 명시합니다.
 */
export function ArticleJsonLd({
  headline,
  description,
  url,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished,
    dateModified,
    inLanguage: 'ko',
    author: { '@type': 'Person', name: '김태양', url: 'https://moduncalc.com/about' },
    publisher: {
      '@type': 'Organization',
      name: '모든 계산기',
      url: 'https://moduncalc.com',
      logo: { '@type': 'ImageObject', url: 'https://moduncalc.com/icons/icon.svg' },
    },
    isPartOf: { '@type': 'WebSite', name: '모든 계산기', url: 'https://moduncalc.com' },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function PersonJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: '김태양',
    url: 'https://moduncalc.com/about',
    jobTitle: '웹 개발자 · 모든 계산기 운영자',
    worksFor: { '@type': 'Organization', name: '모든 계산기', url: 'https://moduncalc.com' },
    knowsAbout: ['한국 세법', '4대보험', '금융 계산', '부동산 세금', '웹 개발'],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

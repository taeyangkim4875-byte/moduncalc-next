import type { MetadataRoute } from 'next';

/**
 * 사이트맵.
 *
 * lastmod 는 각 페이지가 "의미 있게" 바뀐 날짜다.
 * 예전에는 전 항목에 new Date() 를 넣어 빌드할 때마다 139개가 모두 방금 바뀐 것처럼
 * 보였는데, 이러면 구글이 lastmod 를 신뢰하지 않게 되고 실제로 새로 만든 페이지를
 * 우선 크롤링할 단서도 사라진다.
 *
 * 페이지 내용을 고치면 해당 항목의 lastmod 도 함께 고칠 것.
 * 오타 수정이나 스타일 변경처럼 사소한 수정은 굳이 바꾸지 않아도 된다.
 */

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://moduncalc.com';

  const pages = [
    { path: '/', priority: 1.0, lastmod: '2026-12-06' },
    // 카테고리 허브
    { path: '/savings', priority: 0.9, lastmod: '2026-12-06' },
    { path: '/pension', priority: 0.9, lastmod: '2026-10-19' },
    { path: '/realestate', priority: 0.9, lastmod: '2026-12-06' },
    { path: '/tax', priority: 0.9, lastmod: '2026-12-06' },
    { path: '/health', priority: 0.9, lastmod: '2026-09-16' },
    { path: '/daily', priority: 0.9, lastmod: '2026-12-06' },
    { path: '/guide', priority: 0.9, lastmod: '2026-12-23' },

    { path: '/savings/interest', priority: 0.9, lastmod: '2026-12-04' },
    { path: '/savings/doyak', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/savings/mirae', priority: 0.9, lastmod: '2026-10-19' },
    { path: '/calc', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/salary', priority: 0.9, lastmod: '2026-10-12' },
    { path: '/salary/table', priority: 0.9, lastmod: '2026-12-03' },
    { path: '/salary/minimum', priority: 0.9, lastmod: '2026-12-03' },
    { path: '/salary/holiday-pay', priority: 0.9, lastmod: '2026-10-12' },
    { path: '/salary/live', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/salary/convert', priority: 0.9, lastmod: '2026-10-19' },
    { path: '/salary/calendar', priority: 0.9, lastmod: '2026-10-19' },
    { path: '/salary/lifetime', priority: 0.9, lastmod: '2026-10-19' },
    { path: '/salary/severance', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/salary/parental', priority: 0.9, lastmod: '2026-10-19' },
    { path: '/salary/annual', priority: 0.9, lastmod: '2026-10-19' },
    { path: '/salary/insurance', priority: 0.9, lastmod: '2026-11-11' },
    { path: '/pension/jobless', priority: 0.9, lastmod: '2026-12-04' },
    { path: '/pension/nps', priority: 0.9, lastmod: '2026-12-04' },
    { path: '/loan', priority: 0.9, lastmod: '2026-09-16' },
    { path: '/loan/car', priority: 0.9, lastmod: '2026-10-19' },
    { path: '/loan/dsr', priority: 0.9, lastmod: '2026-12-04' },
    { path: '/health/bmi', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/health/bmr', priority: 0.8, lastmod: '2026-12-06' },
    { path: '/health/bodyfat', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/health/sleep', priority: 0.8, lastmod: '2026-12-06' },
    { path: '/health/water', priority: 0.7, lastmod: '2026-12-03' },
    { path: '/daily/dday', priority: 0.8, lastmod: '2026-12-06' },
    { path: '/daily/age', priority: 0.8, lastmod: '2026-12-03' },
    { path: '/daily/fuel', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/daily/ev', priority: 0.9, lastmod: '2026-11-11' },
    { path: '/daily/stock', priority: 0.8, lastmod: '2026-10-19' },
    { path: '/daily/electric', priority: 0.8, lastmod: '2026-11-11' },
    { path: '/daily/fire', priority: 0.8, lastmod: '2026-10-19' },
    { path: '/daily/charcount', priority: 0.9, lastmod: '2026-12-06' },
    { path: '/daily/password', priority: 0.8, lastmod: '2026-10-19' },
    { path: '/daily/time', priority: 0.9, lastmod: '2026-10-19' },
    { path: '/daily/calorie', priority: 0.9, lastmod: '2026-09-11' },
    { path: '/daily/pyeong', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/daily/compound', priority: 0.9, lastmod: '2026-08-27' },
    { path: '/daily/alcohol', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/daily/aircon', priority: 0.9, lastmod: '2026-10-19' },
    { path: '/daily/cartax', priority: 0.8, lastmod: '2026-10-19' },
    { path: '/daily/due-date', priority: 0.8, lastmod: '2026-09-16' },
    { path: '/daily/airfryer', priority: 0.8, lastmod: '2026-09-11' },
    { path: '/daily/travel', priority: 0.8, lastmod: '2026-09-11' },
    { path: '/daily/coupang', priority: 0.8, lastmod: '2026-10-19' },
    { path: '/daily/youtube', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/daily/crypto', priority: 0.8, lastmod: '2026-10-19' },
    { path: '/daily/bmi-child', priority: 0.7, lastmod: '2026-12-11' },
    { path: '/daily/tip-split', priority: 0.7, lastmod: '2026-10-19' },
    { path: '/daily/anniversary', priority: 0.7, lastmod: '2026-12-06' },
    { path: '/daily/baby100', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/daily/discount', priority: 0.8, lastmod: '2026-09-16' },
    { path: '/daily/gift-money', priority: 0.9, lastmod: '2026-10-12' },
    { path: '/daily/dutch', priority: 0.7, lastmod: '2026-09-16' },
    { path: '/daily/gas', priority: 0.8, lastmod: '2026-10-23' },
    { path: '/daily/gold', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/daily/gpa', priority: 0.7, lastmod: '2026-10-19' },
    { path: '/daily/lunar', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/daily/military', priority: 0.8, lastmod: '2026-10-23' },
    { path: '/daily/paint', priority: 0.7, lastmod: '2026-09-16' },
    { path: '/daily/percent', priority: 0.8, lastmod: '2026-12-03' },
    { path: '/daily/random', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/daily/speed', priority: 0.7, lastmod: '2026-12-03' },
    { path: '/daily/unit', priority: 0.7, lastmod: '2026-09-16' },
    { path: '/daily/water', priority: 0.9, lastmod: '2026-12-11' },
    { path: '/realestate/move-out', priority: 0.9, lastmod: '2026-12-04' },
    { path: '/realestate/acqtax', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/realestate/convert', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/realestate/commission', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/realestate/transfer', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/realestate/rental', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/realestate/subscription', priority: 0.8, lastmod: '2026-10-19' },
    { path: '/realestate/registration', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/tax/vat', priority: 0.8, lastmod: '2026-12-03' },
    { path: '/tax/income', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/tax/gift', priority: 0.8, lastmod: '2026-12-11' },
    { path: '/tax/inherit', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/tax/property', priority: 0.9, lastmod: '2026-12-04' },
    { path: '/tax/eitc', priority: 0.9, lastmod: '2026-10-23' },
    { path: '/guide/salary-net-pay', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/doyak-vs-mirae', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/4-insurance', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/jeonse', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/year-end-tax', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/fire-retirement', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/investment-tax', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/loan-comparison', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/minimum-wage', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/severance-pay', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/ev-charging-cost', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/ev-running-cost', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/ev-subsidy', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/ev-winter', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/ev-resale', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/unemployment-benefit', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/dsr-loan-limit', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/capital-gains-tax', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/gift-tax', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/inheritance-tax', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/freelancer-tax', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/monthly-rent-tax-credit', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/vat-simplified', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/regional-health-insurance', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/national-pension', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/property-tax', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/retirement-pension-tax', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/weekly-holiday-allowance', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/annual-leave', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/guide/savings-interest', priority: 0.8, lastmod: '2026-12-23' },
    { path: '/salary/reverse', priority: 0.6, lastmod: '2026-10-19' },
    { path: '/loan/reverse', priority: 0.6, lastmod: '2026-09-16' },
    { path: '/health/bmi/reverse', priority: 0.6, lastmod: '2026-09-16' },
    { path: '/pension/nps/reverse', priority: 0.6, lastmod: '2026-09-16' },
    { path: '/realestate/acqtax/reverse', priority: 0.6, lastmod: '2026-10-19' },
    // 사이트맵은 한국어 색인 대상만 담습니다.
    //
    // /en 하위 36개는 기술적으로는 index 대상(/en/guide/* 와 정책 5개는
    // robots index:true)이지만, 2026-12-11 감사에서 영문 페이지가 구글 3개월
    // 149노출·0클릭(미국 25노출)으로 사실상 유입이 없었습니다. 사이트맵에서
    // 빼면 크롤 우선순위가 한국어 페이지로 몰리고, 영문 페이지는 /en/guide
    // 목록의 내부 링크로 계속 발견됩니다. 영문 유입을 키울 때 다시 넣으면 됩니다.
    //
    { path: '/changelog', priority: 0.8, lastmod: '2026-12-04' },
    { path: '/about', priority: 0.5, lastmod: '2026-12-23' },
    { path: '/contact', priority: 0.5, lastmod: '2026-12-23' },
    { path: '/privacy', priority: 0.5, lastmod: '2026-12-23' },
    { path: '/terms', priority: 0.5, lastmod: '2026-12-23' },
    { path: '/disclaimer', priority: 0.5, lastmod: '2026-12-23' },
    { path: '/editorial-policy', priority: 0.5, lastmod: '2026-12-23' },
  ];

  return pages.map(({ path, priority, lastmod }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(lastmod),
    changeFrequency: 'monthly' as const,
    priority,
  }));
}

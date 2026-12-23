'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const GUIDES: Record<string, { href: string; title: string }[]> = {
  '/salary': [
    { href: '/guide/salary-net-pay', title: '📖 연봉 실수령액 완전 정리' },
    { href: '/guide/4-insurance', title: '📖 4대보험 완전 정리' },
    { href: '/guide/year-end-tax', title: '📖 연말정산 초보 가이드' },
  ],
  '/salary/table': [
    { href: '/guide/salary-net-pay', title: '📖 연봉 실수령액 완전 정리' },
    { href: '/guide/year-end-tax', title: '📖 연말정산 초보 가이드' },
  ],
  '/salary/holiday-pay': [
    { href: '/guide/weekly-holiday-allowance', title: '📖 주휴수당·연장수당 계산 실전' },
    { href: '/guide/annual-leave', title: '📖 연차 유급휴가와 연차수당' },
    { href: '/guide/minimum-wage', title: '📖 2026 최저시급 완전 정리' },
  ],
  '/salary/annual': [
    { href: '/guide/annual-leave', title: '📖 연차 유급휴가 발생 일수와 연차수당' },
  ],
  '/salary/minimum': [
    { href: '/guide/minimum-wage', title: '📖 2026 최저시급 완전 정리' },
    { href: '/guide/weekly-holiday-allowance', title: '📖 주휴수당·연장수당 계산 실전' },
  ],
  '/salary/severance': [
    { href: '/guide/severance-pay', title: '📖 퇴직금 계산법 정리' },
    { href: '/guide/retirement-pension-tax', title: '📖 퇴직금 IRP·연금 수령 세금' },
    { href: '/guide/annual-leave', title: '📖 연차 유급휴가와 연차수당' },
  ],
  '/salary/live': [
    { href: '/guide/salary-net-pay', title: '📖 연봉 실수령액 완전 정리' },
  ],
  '/salary/convert': [
    { href: '/guide/salary-net-pay', title: '📖 연봉 실수령액 완전 정리' },
  ],
  '/salary/insurance': [
    { href: '/guide/4-insurance', title: '📖 4대보험 완전 정리' },
    { href: '/guide/regional-health-insurance', title: '📖 지역가입자 건강보험료' },
    { href: '/guide/national-pension', title: '📖 국민연금 수령액·조기·연기' },
  ],
  '/daily/compound': [
    { href: '/guide/savings-interest', title: '📖 적금·예금 이자와 세금 15.4%' },
    { href: '/guide/doyak-vs-mirae', title: '📖 도약 vs 미래적금 비교' },
  ],
  '/salary/lifetime': [
    { href: '/guide/fire-retirement', title: '📖 FIRE 조기 은퇴 가이드' },
  ],
  '/savings/doyak': [
    { href: '/guide/doyak-vs-mirae', title: '📖 도약 vs 미래적금 비교' },
  ],
  '/savings/mirae': [
    { href: '/guide/doyak-vs-mirae', title: '📖 도약 vs 미래적금 비교' },
  ],
  '/savings/interest': [
    { href: '/guide/savings-interest', title: '📖 적금·예금 이자와 세금 15.4%' },
    { href: '/guide/doyak-vs-mirae', title: '📖 도약 vs 미래적금 비교' },
  ],
  '/pension/jobless': [
    { href: '/guide/unemployment-benefit', title: '📖 실업급여 수급 조건·조기재취업수당' },
    { href: '/guide/severance-pay', title: '📖 퇴직금 계산법 정리' },
    { href: '/guide/4-insurance', title: '📖 4대보험 완전 정리' },
  ],
  '/pension/nps': [
    { href: '/guide/national-pension', title: '📖 국민연금 수령액·조기·연기' },
    { href: '/guide/4-insurance', title: '📖 4대보험 완전 정리' },
    { href: '/guide/fire-retirement', title: '📖 FIRE 조기 은퇴 가이드' },
  ],
  '/loan': [
    { href: '/guide/loan-comparison', title: '📖 원리금균등 vs 원금균등 비교' },
    { href: '/guide/dsr-loan-limit', title: '📖 DSR 3단계와 주담대 한도' },
  ],
  '/loan/dsr': [
    { href: '/guide/dsr-loan-limit', title: '📖 DSR 3단계와 주담대 한도' },
    { href: '/guide/loan-comparison', title: '📖 원리금균등 vs 원금균등 비교' },
  ],
  '/realestate/acqtax': [
    { href: '/guide/jeonse', title: '📖 전세 계약 가이드' },
    { href: '/guide/gift-tax', title: '📖 증여세 면제한도·신고 절차' },
  ],
  '/realestate/move-out': [
    { href: '/guide/jeonse', title: '📖 전세 계약·보증금 가이드' },
  ],
  '/realestate/convert': [
    { href: '/guide/monthly-rent-tax-credit', title: '📖 전월세 전환율·월세 세액공제' },
    { href: '/guide/jeonse', title: '📖 전세 계약 완전 가이드' },
  ],
  '/realestate/commission': [
    { href: '/guide/jeonse', title: '📖 전세 계약 가이드' },
  ],
  '/realestate/transfer': [
    { href: '/guide/capital-gains-tax', title: '📖 1세대1주택 양도세 비과세·장특공제' },
    { href: '/guide/investment-tax', title: '📖 주식·부동산 세금 정리' },
  ],
  '/tax/income': [
    { href: '/guide/freelancer-tax', title: '📖 프리랜서 3.3%와 종합소득세' },
    { href: '/guide/year-end-tax', title: '📖 연말정산 초보 가이드' },
    { href: '/guide/salary-net-pay', title: '📖 연봉 실수령액 정리' },
  ],
  '/tax/gift': [
    { href: '/guide/gift-tax', title: '📖 증여세 면제한도·신고 절차' },
    { href: '/guide/inheritance-tax', title: '📖 상속세 공제·세율·신고 절차' },
  ],
  '/tax/inherit': [
    { href: '/guide/inheritance-tax', title: '📖 상속세 공제·세율·신고 절차' },
    { href: '/guide/gift-tax', title: '📖 증여세 면제한도·신고 절차' },
  ],
  '/tax/vat': [
    { href: '/guide/vat-simplified', title: '📖 간이과세 vs 일반과세' },
    { href: '/guide/freelancer-tax', title: '📖 프리랜서 3.3%와 종합소득세' },
  ],
  '/tax/property': [
    { href: '/guide/property-tax', title: '📖 재산세·종합부동산세 계산' },
    { href: '/guide/capital-gains-tax', title: '📖 1세대1주택 양도세 비과세·장특공제' },
  ],
  '/daily/stock': [
    { href: '/guide/investment-tax', title: '📖 주식·ETF 세금 총정리' },
  ],
  '/daily/fire': [
    { href: '/guide/fire-retirement', title: '📖 FIRE 조기 은퇴 가이드' },
  ],
  '/daily/electric': [
    { href: '/guide/ev-charging-cost', title: '📖 전기차 충전 요금 완전 정리' },
    { href: '/guide/jeonse', title: '📖 전세 계약·주거 가이드' },
  ],
  '/daily/fuel': [
    { href: '/guide/ev-running-cost', title: '📖 전기차 5년 유지비 비교' },
    { href: '/guide/loan-comparison', title: '📖 자동차 할부·대출 비교' },
  ],
  '/daily/ev': [
    { href: '/guide/ev-charging-cost', title: '📖 전기차 충전 요금 완전 정리' },
    { href: '/guide/ev-winter', title: '📖 전기차 겨울 전비' },
    { href: '/guide/ev-running-cost', title: '📖 전기차 5년 유지비 비교' },
  ],
  '/daily/cartax': [
    { href: '/guide/ev-running-cost', title: '📖 전기차 5년 유지비 비교' },
    { href: '/guide/ev-resale', title: '📖 전기차 중고 가격과 배터리 보증' },
  ],
  '/loan/car': [
    { href: '/guide/ev-subsidy', title: '📖 전기차 보조금 계산 방법' },
    { href: '/guide/loan-comparison', title: '📖 대출 상환 방식 비교' },
  ],
  '/daily/aircon': [
    { href: '/guide/jeonse', title: '📖 전세 계약·주거 가이드' },
  ],
};

const GUIDES_EN: Record<string, { href: string; title: string }[]> = {
  '/en/salary': [
    { href: '/en/guide/salary-guide', title: '📖 Understanding Your Payslip' },
    { href: '/en/guide/year-end-settlement', title: '📖 Year-End Tax Settlement' },
  ],
  '/en/tax-comparison': [
    { href: '/en/guide/tax-guide', title: '📖 Korea Income Tax Guide' },
    { href: '/en/guide/year-end-settlement', title: '📖 Year-End Tax Settlement' },
  ],
  '/en/income-tax': [
    { href: '/en/guide/tax-guide', title: '📖 Korea Income Tax Guide' },
    { href: '/en/guide/freelancer-tax', title: '📖 Freelancer Tax Guide' },
  ],
  '/en/pension-refund': [
    { href: '/en/guide/pension-guide', title: '📖 National Pension for Foreigners' },
    { href: '/en/guide/pension-refund-countries', title: '📖 Pension Refund by Nationality' },
    { href: '/en/guide/leaving-korea-checklist', title: '📖 Leaving Korea Checklist' },
  ],
  '/en/severance': [
    { href: '/en/guide/severance-guide', title: '📖 Severance Pay (퇴직금)' },
    { href: '/en/guide/leaving-korea-checklist', title: '📖 Leaving Korea Checklist' },
  ],
  '/en/health-insurance': [
    { href: '/en/guide/health-insurance-guide', title: '📖 Korean Health Insurance (NHI)' },
  ],
  '/en/hospital': [
    { href: '/en/guide/healthcare-guide', title: '📖 Using the Healthcare System' },
  ],
  '/en/rent': [
    { href: '/en/guide/housing-guide', title: '📖 Jeonse, Wolse and Everything Between' },
    { href: '/en/guide/apartment-guide', title: '📖 Renting an Apartment' },
  ],
  '/en/move-in-cost': [
    { href: '/en/guide/apartment-guide', title: '📖 Renting an Apartment' },
    { href: '/en/guide/housing-guide', title: '📖 Jeonse, Wolse and Everything Between' },
  ],
  '/en/cost-of-living': [
    { href: '/en/guide/cost-of-living-guide', title: '📖 Cost of Living in Korea' },
  ],
  '/en/grocery': [
    { href: '/en/guide/cost-of-living-guide', title: '📖 Cost of Living in Korea' },
    { href: '/en/guide/korean-food-guide', title: '📖 Korean Food Guide' },
  ],
  '/en/subway': [
    { href: '/en/guide/transportation-guide', title: '📖 Subway, Bus, KTX and Taxi' },
  ],
  '/en/phone-cost': [
    { href: '/en/guide/phone-guide', title: '📖 Getting a Phone' },
  ],
  '/en/delivery-fee': [
    { href: '/en/guide/delivery-apps', title: '📖 Korean Delivery Apps' },
  ],
  '/en/exchange-tip': [
    { href: '/en/guide/remittance-guide', title: '📖 Sending Money Home' },
    { href: '/en/guide/banking-guide', title: '📖 Opening a Bank Account' },
  ],
  '/en/visa-check': [
    { href: '/en/guide/visa-guide', title: '📖 Korea Visa Types for Workers' },
    { href: '/en/guide/first-90-days', title: '📖 First 90 Days in Korea' },
  ],
  '/en/f2-visa-points': [
    { href: '/en/guide/visa-guide', title: '📖 Korea Visa Types for Workers' },
    { href: '/en/guide/learning-korean', title: '📖 Learning Korean' },
  ],
  '/en/korean-age': [
    { href: '/en/guide/korean-age-guide', title: '📖 The Korean Age System' },
  ],
  '/en/size-converter': [
    { href: '/en/guide/shopping-guide', title: '📖 Shopping in Korea' },
  ],
  '/en/salary-negotiation': [
    { href: '/en/guide/salary-guide', title: '📖 Understanding Your Payslip' },
    { href: '/en/guide/working-rights', title: '📖 Foreign Worker Rights' },
  ],
  '/en/tax-calendar': [
    { href: '/en/guide/tax-guide', title: '📖 Korea Income Tax Guide' },
    { href: '/en/guide/year-end-settlement', title: '📖 Year-End Tax Settlement' },
  ],
  '/en/internet-speed': [
    { href: '/en/guide/phone-guide', title: '📖 Getting a Phone' },
  ],
};

export default function RelatedGuides() {
  const pathname = usePathname();
  const isEn = pathname.startsWith('/en');
  const items = isEn ? GUIDES_EN[pathname] : GUIDES[pathname];
  if (!items || items.length === 0) return null;

  return (
    <div className="mt-3 mb-2">
      <div className="text-xs font-bold text-[var(--sub)] mb-2 px-1">
        {isEn ? '📚 Related guides' : '📚 관련 가이드'}
      </div>
      <div className="flex flex-col gap-1.5">
        {items.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between px-3.5 py-2.5 bg-[var(--bg)] rounded-xl no-underline text-[var(--ink)] hover:bg-[var(--primary-weak)] transition-colors"
          >
            <span className="text-sm font-semibold">{item.title}</span>
            <span className="text-xs text-[var(--sub)]">{isEn ? 'Read →' : '읽기 →'}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

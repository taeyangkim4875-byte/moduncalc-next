import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import QuickAnswer from "@/components/QuickAnswer";
import EnCalcNote from '@/components/EnCalcNote';
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import SalaryCalcEn from "./SalaryCalcEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';

export const metadata: Metadata = {
  title: "Korea Salary Calculator - Net Pay After Tax & Insurance (2026)",
  description: "What's your take-home pay in Korea? Enter salary, see exact deductions for pension, health insurance & tax. 2026 rates.",
  alternates: { canonical: "https://moduncalc.com/en/salary" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="2026 Rates" title="Korea Salary Calculator" description="Calculate your monthly net pay after tax and social insurance."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>On a <strong>₩50,000,000</strong> salary, take-home pay is about <strong>₩3,506,145 a month</strong> (₩42.07M a year) after the four social insurances and income tax.</>}
          rows={[
            { label: "₩40M / year", value: "₩2,866,379 / mo" },
            { label: "₩60M / year", value: "₩4,141,237 / mo" },
            { label: "₩80M / year", value: "₩5,341,881 / mo" },
            { label: "₩100M / year", value: "₩6,529,614 / mo" },
          ]}
          note="Single filer, no non-taxable meal allowance. 2026 rates: pension 4.75%, health 3.595%, long-term care 13.14% of health, employment insurance 0.9%."
        />
      }
    >
      <CalculatorJsonLd name="Korea Salary Calculator" description="Calculate take-home salary in Korea with 2026 tax rates and social insurance premiums." url="https://moduncalc.com/en/salary" />
      <EnCalcNote route="/en/salary" />

      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "What are the social insurance rates in Korea for 2026?", a: "National Pension 4.75%, Health Insurance 3.595% + Long-term Care 13.14% of health premium, Employment Insurance 0.9%. Employer pays matching amounts." },
        { q: "How is Korean income tax calculated?", a: "Korea uses a progressive tax system with 8 brackets from 6% to 45%. Local income tax of 10% is added on top. Various deductions and credits can reduce the amount." },
      ]} />
      <SalaryCalcEn />
      <KoreaCultureTip route="/en/salary" />
    </PageLayout>
  );
}

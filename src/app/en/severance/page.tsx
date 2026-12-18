import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import QuickAnswer from "@/components/QuickAnswer";
import EnCalcNote from '@/components/EnCalcNote';
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import SeveranceCalcEn from "./SeveranceCalcEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';

export const metadata: Metadata = {
  title: "Korea Severance Pay Calculator - Retirement Allowance for Foreigners",
  description: "How much severance pay are you owed? Enter start date & salary — instant calculation. 1+ year = mandatory in Korea.",
  alternates: { canonical: "https://moduncalc.com/en/severance" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Employment" title="Severance Pay Calculator" description="Calculate your retirement allowance (퇴직금) entitlement."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<><strong>Severance pay is mandatory</strong> after one year of service: average daily wage × 30 days × years worked. On a ₩3M monthly salary for 3.5 years, that is about <strong>₩10.6M</strong>.</>}
          rows={[
            { label: "Minimum service", value: "1 year" },
            { label: "Formula", value: "Daily wage × 30 × years" },
            { label: "Deadline", value: "Within 14 days of last day" },
            { label: "Tax", value: "Retirement income tax (lower)" },
          ]}
          note="Average wage is based on your last 3 months of pay. Foreign employees have the same right as Korean workers."
        />
      }
    >
      <CalculatorJsonLd name="Korea Severance Pay Calculator" description="Calculate severance pay for foreign workers in Korea based on employment period and salary." url="https://moduncalc.com/en/severance" />
      <EnCalcNote route="/en/severance" />

      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "Am I eligible for severance pay in Korea?", a: "Yes, if you worked for the same employer for 1 year or more with at least 15 hours per week. This applies to all workers including foreigners." },
        { q: "How much severance pay do I get?", a: "At minimum, 30 days of average wages for each year of continuous service. Average wage is calculated from your last 3 months of pay." },
      ]} />
      <SeveranceCalcEn />
      <KoreaCultureTip route="/en/severance" />
    </PageLayout>
  );
}

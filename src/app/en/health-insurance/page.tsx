import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import QuickAnswer from "@/components/QuickAnswer";
import EnCalcNote from '@/components/EnCalcNote';
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import HealthInsCalc from "./HealthInsCalc";
import KoreaCultureTip from '@/components/KoreaCultureTip';

export const metadata: Metadata = {
  title: "Korea Health Insurance Calculator for Foreigners (2026)",
  description: "How much is Korean health insurance? Enter your monthly salary \u2014 see your exact NHI premium. Employee vs self-employed.",
  alternates: { canonical: "https://moduncalc.com/en/health-insurance" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Healthcare" title="Health Insurance Calculator" description="Estimate your monthly NHI premium as a foreigner in Korea."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>An employee earning <strong>₩3M a month</strong> pays about <strong>₩122,021 per month</strong> for health insurance plus long-term care — the employer pays the same amount on top.</>}
          rows={[
            { label: "Health insurance", value: "3.595% of monthly wage" },
            { label: "Long-term care", value: "13.14% of health premium" },
            { label: "Employee share at ₩3M/mo", value: "~₩122,021" },
            { label: "Self-employed", value: "full 7.19% + LTC, min ~₩142,810" },
          ]}
          note="Foreign residents staying 6+ months must enrol in NHI; employees are enrolled automatically by their employer."
        />
      }
    >
      <CalculatorJsonLd name="Korea Health Insurance Calculator" description="Calculate monthly National Health Insurance premium for foreigners in Korea." url="https://moduncalc.com/en/health-insurance" />
      <EnCalcNote route="/en/health-insurance" />

      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "Is health insurance mandatory for foreigners in Korea?", a: "Yes. Since July 2019, all foreigners staying 6+ months must enroll in National Health Insurance (NHI). Employees are automatically enrolled through their employer." },
        { q: "How much does health insurance cost for foreigners?", a: "For employees, the rate is 3.595% of monthly salary (you pay half, employer pays half). Self-employed foreigners pay based on income, assets, and other factors with a minimum floor." },
        { q: "What does Korean health insurance cover?", a: "NHI covers about 60-70% of medical costs at hospitals and clinics. You pay 30% copay for outpatient visits and 20% for inpatient stays. Dental, mental health, and prescriptions are partially covered." },
      ]} />
      <HealthInsCalc />
      <KoreaCultureTip route="/en/health-insurance" />
    </PageLayout>
  );
}

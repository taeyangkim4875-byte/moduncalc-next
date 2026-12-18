import type { Metadata } from "next";
import { EN_OPEN_GRAPH } from "@/app/en/sharedMetadata";
import PageLayout from "@/app/en/EnPageLayout";
import QuickAnswer from "@/components/QuickAnswer";
import EnCalcNote from '@/components/EnCalcNote';
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import TaxComparator from "./TaxComparator";
import KoreaCultureTip from '@/components/KoreaCultureTip';

export const metadata: Metadata = {
  title: "Korea Flat Tax vs Progressive Tax Calculator for Foreigners (2026)",
  description: "Should you choose 19% flat tax or progressive? Enter your salary and see exactly which saves you more. Break-even at ~\u20A9160M.",
  alternates: { canonical: "https://moduncalc.com/en/tax-comparison" },
  openGraph: {
    ...EN_OPEN_GRAPH,
    title: "Korea Flat Tax vs Progressive Tax Calculator (2026)",
    description: "Foreign worker? Compare flat 19% vs progressive tax and find your best option.",
    locale: "en_US",
  },
};

export default function Page() {
  return (
    <PageLayout
      eyebrow="Foreign Workers · 2026"
      title="Flat Tax vs Progressive Tax"
      description="Enter your salary to see which tax method saves you more money."
    
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>At a <strong>₩50M salary</strong> with one dependent, progressive tax is cheaper: you keep about <strong>₩3,506,145 a month</strong> and save roughly <strong>₩7.38M a year</strong> versus the 19% flat rate.</>}
          rows={[
            { label: "Flat 19% (+local)", value: "₩10.45M tax / yr" },
            { label: "Progressive", value: "₩3.07M tax / yr" },
            { label: "Break-even salary", value: "~₩161.8M" },
            { label: "Flat tax window", value: "up to 20 years" },
          ]}
          note="Flat tax allows no deductions or credits. Most employees under ₩160M are better off with progressive tax."
        />
      }
    >
      <CalculatorJsonLd
        name="Korea Flat Tax vs Progressive Tax Calculator"
        description="Compare 19% flat tax vs progressive tax rates for foreign workers in Korea. Calculate take-home pay under both methods."
        url="https://moduncalc.com/en/tax-comparison"
      />
      <EnCalcNote route="/en/tax-comparison" />

      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "What is the flat tax rate for foreigners in Korea?", a: "Foreign workers can elect a flat 19% income tax rate (+ 1.9% local tax = 20.9% total) instead of the progressive rates (6%–45%). This is available for up to 20 years from your first working day in Korea." },
        { q: "When is flat tax better than progressive?", a: "Flat tax becomes advantageous when your annual salary exceeds approximately ₩160 million. Below that, progressive taxation with deductions is usually cheaper." },
        { q: "Can I switch between flat and progressive every year?", a: "Yes. You choose your tax method during year-end settlement each year. You are not locked in." },
        { q: "Are social insurance contributions different under flat tax?", a: "No. National Pension, Health Insurance, and Employment Insurance contributions are the same regardless of which tax method you choose." },
        { q: "What deductions am I giving up with flat tax?", a: "Under flat tax, you cannot claim earned income deduction, personal exemptions, or earned income tax credit. The 19% applies to your entire gross salary." },
      ]} />
      <TaxComparator />
      <KoreaCultureTip route="/en/tax-comparison" />
    </PageLayout>
  );
}

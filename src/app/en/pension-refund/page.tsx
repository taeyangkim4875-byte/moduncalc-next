import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import QuickAnswer from "@/components/QuickAnswer";
import EnCalcNote from '@/components/EnCalcNote';
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import PensionRefundCalc from "./PensionRefundCalc";
import KoreaCultureTip from '@/components/KoreaCultureTip';

export const metadata: Metadata = {
  title: "Korea Pension Refund Calculator - Lump-Sum Withdrawal for Foreigners",
  description: "Leaving Korea? Find out how much pension refund you can claim. Enter salary & months worked \u2014 instant calculation.",
  alternates: { canonical: "https://moduncalc.com/en/pension-refund" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Foreigners Leaving Korea" title="Pension Refund Calculator" description="Estimate your National Pension lump-sum refund when you leave Korea."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>On a <strong>₩3M monthly salary for 24 months</strong>, your National Pension contributions are about <strong>₩142,500 a month</strong>, and the estimated lump-sum refund is about <strong>₩3,488,400</strong> including simple interest.</>}
          rows={[
            { label: "Employee rate", value: "4.75% of monthly salary" },
            { label: "2 years at ₩3M/mo", value: "~₩3.42M contributions" },
            { label: "Monthly cap", value: "₩6,590,000 base" },
            { label: "Treaty country", value: "refund may not be available" },
          ]}
          note="Only your own contributions are refunded — the employer's matching half stays in the fund. Apply within 3 years of leaving."
        />
      }
    >
      <CalculatorJsonLd name="Korea Pension Refund Calculator" description="Calculate National Pension lump-sum refund for foreigners leaving Korea." url="https://moduncalc.com/en/pension-refund" />
      <EnCalcNote route="/en/pension-refund" />

      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "Can I get my Korean pension money back when I leave?", a: "Yes, if your country does not have a pension treaty with Korea (or the treaty allows it), you can claim a lump-sum refund of your contributions within 3 years of leaving." },
        { q: "How much pension refund will I get?", a: "You receive your total employee contributions plus a small amount of interest. The employer's matching contribution is NOT refunded — it stays in the NPS fund." },
        { q: "Which countries have pension treaties with Korea?", a: "Countries with treaties include the USA, Canada, Germany, France, Japan, Australia, and others. Citizens of these countries may not be eligible for a lump-sum refund but can transfer credits." },
      ]} />
      <PensionRefundCalc />
      <KoreaCultureTip route="/en/pension-refund" />
    </PageLayout>
  );
}

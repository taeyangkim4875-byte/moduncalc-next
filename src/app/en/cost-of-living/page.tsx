import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import QuickAnswer from "@/components/QuickAnswer";
import EnCalcNote from '@/components/EnCalcNote';
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import CostOfLivingCalc from "./CostOfLivingCalc";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Korea Cost of Living Calculator - Monthly Budget Estimator (2026)",
  description: "How much does it cost to live in Seoul? Monthly budget breakdown by city & lifestyle. Rent, food, transport included.",
  alternates: { canonical: "https://moduncalc.com/en/cost-of-living" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Living in Korea" title="Cost of Living Calculator" description="Estimate your monthly expenses in Korea by city and lifestyle."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>A <strong>moderate</strong> lifestyle in <strong>central Seoul</strong> costs roughly <strong>₩2,045,000 a month</strong> — rent is the largest line at about ₩900,000.</>}
          rows={[
            { label: "Seoul central · moderate", value: "~₩2.05M/mo" },
            { label: "Seoul outer · moderate", value: "~₩1.64M/mo" },
            { label: "Busan/Incheon · moderate", value: "~₩1.42M/mo" },
            { label: "Other cities · moderate", value: "~₩1.23M/mo" },
          ]}
          note="Rough monthly budget including rent, utilities, food, transport, phone and entertainment."
        />
      }
    >
      <CalculatorJsonLd name="Korea Cost of Living Calculator" description="Estimate monthly living costs in Korean cities for foreigners." url="https://moduncalc.com/en/cost-of-living" />
      <EnCalcNote route="/en/cost-of-living" />

      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "How much does it cost to live in Seoul per month?", a: "A single foreigner can expect to spend ₩1.5-3M/month ($1,100-2,200) depending on lifestyle. Rent is the biggest variable: a studio in Gangnam costs ₩800K-1.2M/month, while areas like Guro or Gwanak are ₩400-600K." },
        { q: "Is Korea expensive for foreigners?", a: "Korea is moderate compared to Western countries. Rent and dining out are cheaper than most Western capitals, but imported goods and international schools are expensive. Public transport is very affordable." },
      ]} />
      <CostOfLivingCalc />
      <KoreaCultureTip route="/en/cost-of-living" />
      <EnNextSteps from="/en/cost-of-living" />
    </PageLayout>
  );
}

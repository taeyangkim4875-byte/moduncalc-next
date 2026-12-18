import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import QuickAnswer from "@/components/QuickAnswer";
import EnCalcNote from '@/components/EnCalcNote';
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import RentCalcEn from "./RentCalcEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';

export const metadata: Metadata = {
  title: "Jeonse vs Wolse Calculator - Korean Rent Deposit Explained",
  description: "What is jeonse? Convert between Korea's unique deposit system and monthly rent. Essential for apartment hunting.",
  alternates: { canonical: "https://moduncalc.com/en/rent" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Housing in Korea" title="Jeonse vs Wolse Calculator" description="Convert between key money deposit and monthly rent."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>Jeonse to wolse: converting a <strong>₩300M jeonse</strong> to a <strong>₩10M deposit</strong> at a 4.5% conversion rate gives about <strong>₩1,087,500 per month</strong>.</>}
          rows={[
            { label: "₩300M → ₩10M @ 4.5%", value: "₩1,087,500 / mo" },
            { label: "₩200M → ₩20M @ 4.5%", value: "₩675,000 / mo" },
            { label: "Legal rate cap", value: "BOK base + 2%p (max 10%)" },
            { label: "Wolse → Jeonse", value: "deposit + rent × 12 ÷ rate" },
          ]}
          note="The conversion rate is the annual return on the deposit difference. Check the legal cap before agreeing."
        />
      }
    >
      <CalculatorJsonLd name="Jeonse vs Wolse Calculator" description="Convert between jeonse deposit and wolse monthly rent in Korea." url="https://moduncalc.com/en/rent" />
      <EnCalcNote route="/en/rent" />

      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "What is jeonse?", a: "Jeonse is a unique Korean rental system where the tenant pays a large lump-sum deposit (typically 50-80% of the property value) instead of monthly rent. The deposit is returned in full when the lease ends." },
        { q: "What is wolse?", a: "Wolse is the standard monthly rent system, usually with a smaller deposit (보증금). You pay a deposit plus monthly rent." },
        { q: "Which is better for foreigners?", a: "Wolse (monthly rent) is usually more practical for foreigners since jeonse requires a very large deposit. However, if you have the capital, jeonse can save money long-term." },
      ]} />
      <RentCalcEn />
      <KoreaCultureTip route="/en/rent" />
    </PageLayout>
  );
}

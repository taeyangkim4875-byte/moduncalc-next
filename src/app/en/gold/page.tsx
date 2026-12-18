import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import GoldCalcEn from "./GoldCalcEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Gold Price Calculator - Grams, Ounces & Korean Don (돈)",
  description: "How much is my gold worth? Convert grams, ounces & Korean don (돈) to value. Great for Jongno gold shopping.",
  alternates: { canonical: "https://moduncalc.com/en/gold" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Daily" title="Gold Price Calculator" description="Convert gold weight to value in grams, ounces, and Korean don."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<><strong>1 don (돈) of gold is 3.75 grams.</strong> At ₩115,000 per gram, 1 don is worth about <strong>₩431,250</strong>; 1 troy ounce (31.1035 g) is about ₩3,576,903.</>}
          rows={[
            { label: "1 don", value: "3.75 g" },
            { label: "1 nyang (10 don)", value: "37.5 g" },
            { label: "1 troy ounce", value: "31.1035 g" },
            { label: "1 don at ₩115,000/g", value: "~₩431,250" },
          ]}
          note="The default price per gram is for reference only — enter the current market price before trading."
        />
      }
    >
      <CalculatorJsonLd name="Gold Price Calculator" description="Convert gold weight to value. Supports grams, ounces, and Korean don (돈 = 3.75g)." url="https://moduncalc.com/en/gold" />
      <EnCalcNote route="/en/gold" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "How much does 1 don (돈) of gold weigh?", a: "1 don (돈) equals 3.75 grams. This is the traditional Korean unit for gold. 1 nyang (냥) = 10 don = 37.5 grams." },
        { q: "Where can I buy gold in Korea?", a: "You can buy gold at Jongno gold shops (종로 금은방) in Seoul, KRX Gold Market (Korea Exchange), banks offering gold banking, or online through platforms like Upbit Gold." },
        { q: "Is there tax on gold purchases in Korea?", a: "Physical gold (gold bars) purchases in Korea include 10% VAT. However, trading through KRX Gold Market is VAT-exempt and capital gains tax-free, making it more tax-efficient." },
      ]} />
      <GoldCalcEn />
      <KoreaCultureTip route="/en/gold" />
      <EnNextSteps from="/en/gold" />
    </PageLayout>
  );
}

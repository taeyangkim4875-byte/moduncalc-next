import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import TipCalc from "./TipCalc";
import KoreaCultureTip from '@/components/KoreaCultureTip';

export const metadata: Metadata = {
  title: "Korea Tipping Guide & Calculator - Do You Tip in Korea?",
  description: "Do you tip in Korea? Short answer: NO. Learn Korean tipping culture + calculate tips for travel abroad.",
  alternates: { canonical: "https://moduncalc.com/en/tip-calculator" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Travel" title="Korea Tipping Guide &amp; Calculator" description="Learn about tipping in Korea and calculate tips for international travel."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<><strong>Korea has no tipping culture</strong> — service is included in the price at restaurants, cafes, taxis and hotels. This calculator is for trips to countries where tipping is expected.</>}
          rows={[
            { label: "Korea", value: "0% — not expected" },
            { label: "Japan", value: "0% — can be offensive" },
            { label: "USA / Canada", value: "15–20%" },
            { label: "UK", value: "10–15%" },
          ]}
          note="Some upscale international hotels and tour guides accept a small tip, but it is never required."
        />
      }
    >
      <CalculatorJsonLd name="Korea Tipping Guide & Calculator" description="Learn about tipping culture in Korea and calculate tips for international travel." url="https://moduncalc.com/en/tip-calculator" />
      <EnCalcNote route="/en/tip-calculator" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "Do you tip in Korea?", a: "No. Tipping is not part of Korean culture. Service charges are included in prices at restaurants, cafes, hotels, and taxis. Attempting to tip can sometimes cause confusion." },
        { q: "Is it rude to tip in Korea?", a: "It is not rude, but it is unnecessary and can cause awkwardness. Staff may try to return the extra money thinking you made a mistake. In most situations, simply paying the listed price is correct." },
        { q: "When should I tip in Korea?", a: "Tipping is almost never expected. The only exceptions are private tour guides, golf caddies, and exceptional service at international luxury hotels. Even then, it is optional and considered a bonus." },
      ]} />
      <TipCalc />
      <KoreaCultureTip route="/en/tip-calculator" />
    </PageLayout>
  );
}

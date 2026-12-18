import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import AlcoholCalcEn from "./AlcoholCalcEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Blood Alcohol Calculator - When Can I Drive? (Korea BAC Limits)",
  description: "When can I drive after drinking in Korea? Enter what you drank \u2014 see BAC & safe driving time. Korea limit: 0.03%.",
  alternates: { canonical: "https://moduncalc.com/en/alcohol" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Daily" title="Blood Alcohol Calculator" description="Estimate your BAC and find out when you can safely drive in Korea."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>One <strong>50 ml shot of soju (17%)</strong> by a <strong>70 kg man</strong> gives an estimated BAC of <strong>0.001%</strong> — well below Korea&apos;s <strong>0.03%</strong> legal driving limit.</>}
          rows={[
            { label: "Legal limit", value: "0.03% suspension · 0.08%+ revocation" },
            { label: "0.03%–0.08%", value: "licence suspension + fine" },
            { label: "0.08%+", value: "licence revocation + criminal charges" },
            { label: "Burn-off rate", value: "~0.015% per hour" },
          ]}
          note="Estimate only — food, metabolism and body composition change real BAC. Never drive after drinking."
        />
      }
    >
      <CalculatorJsonLd name="Blood Alcohol Calculator (Korea)" description="Calculate estimated BAC using the Widmark formula and find out when you can safely drive under Korea's strict DUI limits." url="https://moduncalc.com/en/alcohol" />
      <EnCalcNote route="/en/alcohol" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "What is the legal BAC limit for driving in Korea?", a: "Korea has one of the strictest DUI laws in the world. A BAC of 0.03% or above results in license suspension and fines. A BAC of 0.08% or above leads to license revocation, criminal charges, and possible imprisonment." },
        { q: "How long after drinking soju can I drive in Korea?", a: "It depends on how much you drank and your body weight. As a general rule, one bottle of soju (360ml, ~17% ABV) takes roughly 6-8 hours to fully metabolize for an average adult. Use this calculator for a personalized estimate." },
        { q: "What is a designated driver service (대리운전) in Korea?", a: "Daeri-unjeon (대리운전) is an affordable designated driver service unique to Korea. You call a service (via apps like Kakao T), and a driver comes to drive YOUR car home while you sit in the passenger seat. It typically costs 15,000-30,000 won depending on distance." },
      ]} />
      <AlcoholCalcEn />
      <KoreaCultureTip route="/en/alcohol" />
      <EnNextSteps from="/en/alcohol" />
    </PageLayout>
  );
}

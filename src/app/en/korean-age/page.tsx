import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import KoreanAgeCalc from "./KoreanAgeCalc";
import KoreaCultureTip from '@/components/KoreaCultureTip';

export const metadata: Metadata = {
  title: "Korean Age Calculator - International vs Korean Age",
  description: "How old are you in Korea? Enter your birthday \u2014 see international age, Korean age & Chinese zodiac instantly.",
  alternates: { canonical: "https://moduncalc.com/en/korean-age" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Daily" title="Korean Age Calculator" description="Find out your international and Korean age."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>Born in <strong>1995</strong>, you are <strong>31</strong> in international age and <strong>32</strong> in Korean age in 2026 (year age 31) — and your zodiac animal is the <strong>Pig</strong>.</>}
          rows={[
            { label: "International age", value: "31" },
            { label: "Korean age (세는 나이)", value: "32" },
            { label: "Year age (연 나이)", value: "31" },
            { label: "Zodiac (띠)", value: "Pig 🐷" },
          ]}
          note="Korea officially uses international age since June 2023; Korean age is still used in casual conversation."
        />
      }
    >
      <CalculatorJsonLd name="Korean Age Calculator" description="Convert between international and Korean age systems." url="https://moduncalc.com/en/korean-age" />
      <EnCalcNote route="/en/korean-age" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "What is Korean age?", a: "In the traditional Korean age system, you are 1 year old at birth, and everyone gains a year on January 1st. However, since June 2023, Korea officially uses international age for all legal purposes." },
        { q: "Does Korea still use Korean age?", a: "Officially, no. Korea unified to the international age system in June 2023. But many Koreans still use Korean age in casual conversation." },
      ]} />
      <KoreanAgeCalc />
      <KoreaCultureTip route="/en/korean-age" />
    </PageLayout>
  );
}

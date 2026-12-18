import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import VisaCheckCalc from "./VisaCheckCalc";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Korea Visa Checker - Which Visa Do You Need? (2026)",
  description: "Which Korean visa do you need? Take a 5-question quiz — get your visa type, requirements & how to apply. E-2, E-7, F-2, F-5 covered.",
  alternates: { canonical: "https://moduncalc.com/en/visa-check" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Living in Korea" title="Korea Visa Checker" description="Answer a few questions to find the right Korean visa for you."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>Answer a few questions about your purpose, job, Korean level and stay length to find the likely Korean visa: <strong>E-2</strong> teaching, <strong>E-7</strong> professional, <strong>F-2</strong> residence, <strong>F-5</strong> permanent residency and more.</>}
          rows={[
            { label: "English teacher", value: "E-2" },
            { label: "Professional / IT", value: "E-7" },
            { label: "Long-term skilled resident", value: "F-2 (points)" },
            { label: "Permanent residency", value: "F-5 (5+ years)" },
          ]}
          note="A guide only — the immigration office decides your final status."
        />
      }
    >
      <CalculatorJsonLd name="Korea Visa Checker" description="Interactive quiz to find the right Korean visa type based on your purpose, qualifications, and duration of stay." url="https://moduncalc.com/en/visa-check" />
      <EnCalcNote route="/en/visa-check" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "What visa do I need to work in Korea?", a: "It depends on your job type. English teachers typically need an E-2 visa, IT/engineering professionals need an E-7 visa, and other skilled workers may qualify for E-7 or F-2 (points-based). As of 2026, E-7 visa holders must meet a minimum salary threshold set by the Ministry of Justice." },
        { q: "Can I get permanent residency in Korea?", a: "Yes, through the F-5 visa. Requirements include living in Korea for 5+ years, having sufficient income, passing the KIIP (Korea Immigration & Integration Program), and meeting Korean language requirements (typically TOPIK 5+). Marriage visa (F-6) holders may qualify sooner." },
        { q: "Do I need to speak Korean to get a visa?", a: "Not for all visa types. Tourist visas and E-2 (English teaching) visas don't require Korean. However, for long-term visas like F-2 (points-based resident) and F-5 (permanent resident), Korean proficiency (TOPIK scores) significantly helps your application and earns you extra points." },
      ]} />
      <VisaCheckCalc />
      <KoreaCultureTip route="/en/visa-check" />
      <EnNextSteps from="/en/visa-check" />
    </PageLayout>
  );
}

import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import BodyFatCalcEn from "./BodyFatCalcEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Body Fat Calculator - US Navy Formula (Free & Accurate)",
  description: "What's your body fat %? Just measure waist & neck — US Navy formula. More accurate than BMI alone.",
  alternates: { canonical: "https://moduncalc.com/en/body-fat" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Health" title="Body Fat Calculator" description="Estimate your body fat percentage using the US Navy formula."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>For a <strong>175 cm man</strong> with an <strong>85 cm waist</strong> and <strong>38 cm neck</strong>, body fat is about <strong>16.9%</strong> — in the Fitness range for men.</>}
          rows={[
            { label: "Men Fitness", value: "14–17%" },
            { label: "Men Average", value: "18–24%" },
            { label: "Women Fitness", value: "21–24%" },
            { label: "Method", value: "US Navy tape formula" },
          ]}
          note="Measure waist at navel level and neck just below the Adam's apple; keep the tape snug and level."
        />
      }
    >
      <CalculatorJsonLd name="Body Fat Calculator" description="Calculate body fat percentage using the US Navy method with height, waist, and neck measurements." url="https://moduncalc.com/en/body-fat" />
      <EnCalcNote route="/en/body-fat" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "How accurate is the US Navy body fat formula?", a: "The US Navy method is accurate within 1-3% for most people when measurements are taken correctly. It is more reliable than BMI alone because it accounts for body composition rather than just weight and height." },
        { q: "What is a healthy body fat percentage?", a: "For men, 10-20% is considered healthy (athletes: 6-13%). For women, 18-28% is healthy (athletes: 14-20%). Essential fat is about 2-5% for men and 10-13% for women." },
        { q: "Why is body fat percentage better than BMI?", a: "BMI only considers weight and height, so muscular people can be classified as overweight. Body fat percentage directly measures how much of your body is fat vs lean mass, giving a more accurate picture of health." },
      ]} />
      <BodyFatCalcEn />
      <KoreaCultureTip route="/en/body-fat" />
      <EnNextSteps from="/en/body-fat" />
    </PageLayout>
  );
}

import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import AirFryerCalcEn from "./AirFryerCalcEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Air Fryer Converter - Oven to Air Fryer Time & Temperature",
  description: "Oven recipe to air fryer? Reduce temp by 15°C, time by 20%. Includes 10 popular Korean food presets.",
  alternates: { canonical: "https://moduncalc.com/en/air-fryer" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Daily" title="Air Fryer Converter" description="Convert oven recipes to air fryer time and temperature instantly."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>An oven recipe at <strong>200°C for 25 minutes</strong> converts to about <strong>185°C for 20 minutes</strong> in an air fryer (temperature −15°C, time × 0.8).</>}
          rows={[
            { label: "Rule", value: "−15°C, time × 0.8" },
            { label: "Korean fried chicken", value: "200°C / 30 min" },
            { label: "Mandu (dumplings)", value: "190°C / 15 min" },
            { label: "Tip", value: "check 2–3 min early" },
          ]}
          note="Air fryers circulate heat faster than ovens; thick or frozen foods may need a few extra minutes."
        />
      }
    >
      <CalculatorJsonLd name="Air Fryer Converter" description="Convert oven recipes to air fryer settings. Reduce temperature by 15 degrees and time by 20%. Includes Korean dish presets." url="https://moduncalc.com/en/air-fryer" />
      <EnCalcNote route="/en/air-fryer" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "How do I convert oven temperature to air fryer?", a: "Reduce the oven temperature by about 15°C (25°F) and the cooking time by 20%. For example, if a recipe calls for 200°C for 25 minutes in a conventional oven, set your air fryer to 185°C for 20 minutes." },
        { q: "Can I cook Korean fried chicken (치킨) in an air fryer?", a: "Yes! Air fryer Korean fried chicken is very popular. Set it to 185°C for about 20-25 minutes, flipping halfway. For extra crispiness, spray a light coat of oil and increase temperature to 200°C for the last 3-5 minutes." },
        { q: "Do I need to preheat an air fryer?", a: "Most air fryers benefit from 2-3 minutes of preheating, especially for foods that need a crispy exterior. However, for frozen foods or longer cooking times, preheating is less critical. Always check your specific model's instructions." },
      ]} />
      <AirFryerCalcEn />
      <KoreaCultureTip route="/en/air-fryer" />
      <EnNextSteps from="/en/air-fryer" />
    </PageLayout>
  );
}

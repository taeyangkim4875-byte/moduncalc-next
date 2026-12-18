import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import WaterIntakeEn from "./WaterIntakeEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Daily Water Intake Calculator - How Much Water Should You Drink?",
  description: "How much water should you drink daily? Enter weight & activity level — get personalized recommendation in cups.",
  alternates: { canonical: "https://moduncalc.com/en/water-intake" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Health" title="Daily Water Intake Calculator" description="Calculate your recommended daily water intake based on weight and activity level."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>At <strong>70 kg</strong> with moderate activity, aim for about <strong>2,520 ml of water a day</strong> (about 11 cups of 250 ml). Add 500 ml in summer.</>}
          rows={[
            { label: "70 kg · moderate", value: "2,520 ml (≈11 cups)" },
            { label: "Sedentary", value: "2,100 ml" },
            { label: "Active", value: "2,940 ml" },
            { label: "Summer", value: "+500 ml" },
          ]}
          note="Includes water from drinks and food; kidney or heart conditions may need medical limits."
        />
      }
    >
      <CalculatorJsonLd name="Daily Water Intake Calculator" description="Calculate your recommended daily water intake based on weight and activity level." url="https://moduncalc.com/en/water-intake" />
      <EnCalcNote route="/en/water-intake" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "How much water should I drink per day?", a: "A general guideline is 30ml per kg of body weight. For example, a 70kg person should drink about 2,100ml (roughly 8-9 cups). Activity level and climate also affect your needs." },
        { q: "Does coffee count as water intake?", a: "Yes, coffee and tea do count toward your daily water intake. While caffeine has a mild diuretic effect, most of the liquid is still absorbed. However, pure water should still be your primary source." },
        { q: "Can you drink too much water?", a: "Extremely excessive water intake can cause hyponatremia (water intoxication). For healthy adults, up to 3-4 liters per day is generally safe. If exercising heavily, replenish electrolytes too." },
      ]} />
      <WaterIntakeEn />
      <KoreaCultureTip route="/en/water-intake" />
      <EnNextSteps from="/en/water-intake" />
    </PageLayout>
  );
}

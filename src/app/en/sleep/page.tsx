import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import SleepCalcEn from "./SleepCalcEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Sleep Calculator - Best Time to Sleep & Wake Up (90-min Cycles)",
  description: "What time should I go to sleep? 90-minute sleep cycle calculator. Wake up refreshed, not groggy.",
  alternates: { canonical: "https://moduncalc.com/en/sleep" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Health" title="Sleep Calculator" description="Find your optimal bedtime and wake-up time based on 90-minute sleep cycles."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>Going to bed at <strong>23:00</strong> (15 min to fall asleep), you wake at the end of a cycle at <strong>05:15 (6h)</strong>, <strong>06:45 (7.5h)</strong> or <strong>08:15 (9h)</strong> — 6:45 is the recommended 5-cycle time.</>}
          rows={[
            { label: "4 cycles (6h)", value: "05:15 AM" },
            { label: "5 cycles (7.5h)", value: "06:45 AM" },
            { label: "6 cycles (9h)", value: "08:15 AM" },
            { label: "Cycle length", value: "~90 minutes" },
          ]}
          note="Includes 15 minutes to fall asleep; adults need 7–9 hours a night."
        />
      }
    >
      <CalculatorJsonLd name="Sleep Calculator" description="Find your optimal bedtime and wake-up time based on 90-minute sleep cycles. Wake up refreshed, not groggy." url="https://moduncalc.com/en/sleep" />
      <EnCalcNote route="/en/sleep" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "What is a sleep cycle?", a: "A sleep cycle is approximately 90 minutes of alternating NREM (non-rapid eye movement) and REM (rapid eye movement) sleep. You go through 4-6 cycles per night. Waking at the end of a cycle feels more refreshing." },
        { q: "How many hours of sleep do adults need?", a: "The National Sleep Foundation recommends 7-9 hours for adults (18-64). In terms of sleep cycles, 5 cycles (7.5 hours) is often considered ideal." },
        { q: "Why does the calculator account for falling asleep time?", a: "It typically takes 10-20 minutes to fall asleep after getting into bed. Without factoring this in, your sleep cycle timing would be off, causing you to wake during deep sleep and feel groggy." },
      ]} />
      <SleepCalcEn />
      <KoreaCultureTip route="/en/sleep" />
      <EnNextSteps from="/en/sleep" />
    </PageLayout>
  );
}

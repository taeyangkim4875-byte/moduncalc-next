import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import TimezoneCalc from "./TimezoneCalc";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Korea Time Zone Converter (KST) - What Time Is It in Korea?",
  description: "What time is it in Korea right now? Convert KST (UTC+9) to your time zone instantly. Major cities included.",
  alternates: { canonical: "https://moduncalc.com/en/timezone" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Travel" title="Korea Time Zone Converter (KST)" description="Convert Korea Standard Time to your time zone and see current time in Seoul."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>Korea Standard Time (KST) is <strong>UTC+9 all year</strong>, with no daylight saving. Use the converter to see the current time and business-hour overlap with your home country.</>}
          rows={[
            { label: "KST", value: "UTC+9, no DST" },
            { label: "Seoul ↔ London", value: "−9 hours (winter)" },
            { label: "Seoul ↔ New York", value: "−14 hours (winter)" },
            { label: "Seoul ↔ Los Angeles", value: "−17 hours (winter)" },
          ]}
          note="Offsets of cities that observe daylight saving shift by an hour seasonally."
        />
      }
    >
      <CalculatorJsonLd name="Korea Time Zone Converter" description="Convert Korea Standard Time (KST/UTC+9) to your time zone with live clock." url="https://moduncalc.com/en/timezone" />
      <EnCalcNote route="/en/timezone" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "What time zone is Korea in?", a: "South Korea uses Korea Standard Time (KST), which is UTC+9. It is 9 hours ahead of Greenwich Mean Time (GMT). Korea does not observe daylight saving time." },
        { q: "Does Korea have daylight saving time?", a: "No, South Korea does not observe daylight saving time (DST). The time remains UTC+9 year-round. This means the time difference with DST-observing countries changes twice a year." },
        { q: "What is the time difference between Korea and the US?", a: "Korea is 14 hours ahead of US Eastern Time and 17 hours ahead of US Pacific Time during standard time. During US daylight saving time, the difference is 13 hours (ET) and 16 hours (PT)." },
      ]} />
      <TimezoneCalc />
      <KoreaCultureTip route="/en/timezone" />
      <EnNextSteps from="/en/timezone" />
    </PageLayout>
  );
}

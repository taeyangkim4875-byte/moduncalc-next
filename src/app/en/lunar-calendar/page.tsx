import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import LunarCalendarEn from "./LunarCalendarEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';

export const metadata: Metadata = {
  title: "Korean Lunar Calendar 2026 - Important Dates & Holidays",
  description: "When is Chuseok & Seollal in 2026? Korean lunar calendar dates + D-day countdown to next holiday.",
  alternates: { canonical: "https://moduncalc.com/en/lunar-calendar" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Daily" title="Korean Lunar Calendar 2026" description="Korean holidays, lunar dates, and D-day countdown."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>In 2026, the next Korean holiday is <strong>Christmas on December 25 (D-7)</strong>. Seollal falls on February 18 and Chuseok on September 25, 2026.</>}
          rows={[
            { label: "Seollal", value: "February 18, 2026" },
            { label: "Chuseok", value: "September 25, 2026" },
            { label: "Christmas", value: "December 25, 2026" },
            { label: "Next holiday", value: "D-7" },
          ]}
          note="Lunar dates follow the lunisolar calendar and change every year."
        />
      }
    >
      <CalculatorJsonLd name="Korean Lunar Calendar 2026" description="Find Korean lunar calendar dates for 2026 including Seollal, Chuseok, and other traditional holidays." url="https://moduncalc.com/en/lunar-calendar" />
      <EnCalcNote route="/en/lunar-calendar" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "When is Seollal (Korean New Year) in 2026?", a: "Seollal 2026 falls on February 17 (Tuesday). It is a 3-day holiday from February 16 to 18. Seollal is based on the lunar calendar and corresponds to the 1st day of the 1st lunar month." },
        { q: "When is Chuseok in 2026?", a: "Chuseok 2026 falls on October 4 (Sunday). The 3-day holiday runs from October 3 to 5. Since October 3 is also National Foundation Day (개천절), there may be a substitute holiday on October 6." },
        { q: "Why does Korea use the lunar calendar?", a: "Korea traditionally followed the Chinese lunisolar calendar for thousands of years. While the Gregorian (solar) calendar is used for daily life, many cultural events, birthdays, and traditional holidays still follow the lunar calendar. About 20-30% of older Koreans celebrate their birthday on the lunar date." },
      ]} />
      <LunarCalendarEn />
      <KoreaCultureTip route="/en/lunar-calendar" />
    </PageLayout>
  );
}

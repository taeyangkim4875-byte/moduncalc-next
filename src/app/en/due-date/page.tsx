import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import DueDateCalcEn from "./DueDateCalcEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Pregnancy Due Date Calculator - Week by Week Tracker",
  description: "When is your baby due? Enter last period date — see due date, current week & Korean prenatal checkup schedule.",
  alternates: { canonical: "https://moduncalc.com/en/due-date" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Health" title="Pregnancy Due Date Calculator" description="Find your due date and track your pregnancy week by week."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>Enter the <strong>first day of your last period</strong>; the due date is 280 days (40 weeks) later, with the current week and trimester shown.</>}
          rows={[
            { label: "Due date", value: "LMP + 280 days" },
            { label: "1st trimester", value: "weeks 1–12" },
            { label: "2nd trimester", value: "weeks 13–27" },
            { label: "3rd trimester", value: "weeks 28–40" },
          ]}
          note="Naegele's rule estimate — an early ultrasound may adjust the date."
        />
      }
    >
      <CalculatorJsonLd name="Pregnancy Due Date Calculator" description="Calculate your estimated due date and current pregnancy week based on your last menstrual period. Includes Korean prenatal care information." url="https://moduncalc.com/en/due-date" />
      <EnCalcNote route="/en/due-date" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "How is the due date calculated?", a: "The estimated due date is calculated using Naegele's rule: add 280 days (40 weeks) to the first day of your last menstrual period (LMP). This assumes a regular 28-day cycle. Only about 5% of babies are born exactly on their due date — most arrive within 2 weeks before or after." },
        { q: "Is prenatal care covered by Korean health insurance?", a: "Yes, Korea's National Health Insurance (국민건강보험) covers most prenatal care costs. Pregnant women receive a 'Goun Mom Card' (고운맘카드) with 1 million won for prenatal expenses. Ultrasounds, blood tests, and most checkups are covered. Delivery costs are also largely covered by NHI." },
        { q: "How do I find an English-speaking OB-GYN in Korea?", a: "Major hospitals in Seoul (Samsung Medical Center, Asan Medical Center, Severance Hospital) have international clinics with English-speaking staff. Search for '산부인과' (OB-GYN) on Naver Maps. Many clinics in Itaewon, Gangnam, and areas with expat communities have English-speaking doctors." },
      ]} />
      <DueDateCalcEn />
      <KoreaCultureTip route="/en/due-date" />
      <EnNextSteps from="/en/due-date" />
    </PageLayout>
  );
}

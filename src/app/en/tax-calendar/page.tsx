import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import TaxCalendarCalc from "./TaxCalendarCalc";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Korea Tax Calendar 2026 - Important Deadlines for Foreigners",
  description: "When is Korean tax filing due? 2026 tax calendar with D-day countdown. Year-end settlement, income tax, VAT deadlines.",
  alternates: { canonical: "https://moduncalc.com/en/tax-calendar" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Living in Korea" title="Korea Tax Calendar 2026" description="Monthly overview of tax deadlines, filing dates, and financial planning milestones for foreigners living in Korea."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>Key 2026 deadlines: <strong>year-end settlement in January–February</strong>, <strong>comprehensive income tax May 1–31</strong>, property tax in July and September. Late filing adds a 10–20% penalty plus interest.</>}
          rows={[
            { label: "Year-end settlement", value: "Jan–Feb" },
            { label: "Comprehensive income tax", value: "May 1–31" },
            { label: "Property tax", value: "July & September" },
            { label: "Late filing", value: "10–20% penalty + ~0.022%/day" },
          ]}
          note="Employees usually have year-end settlement handled by their employer; freelancers file in May."
        />
      }
    >
      <CalculatorJsonLd name="Korea Tax Calendar 2026" description="Interactive calendar of Korean tax deadlines for 2026, with D-day countdown and filing guides for foreigners." url="https://moduncalc.com/en/tax-calendar" />
      <EnCalcNote route="/en/tax-calendar" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "When do I file income tax in Korea as a foreigner?", a: "Foreigners with employment income in Korea file through year-end settlement (연말정산) in January-February, handled by their employer. If you have additional income (freelance, rental, overseas), you must file Comprehensive Income Tax (종합소득세) yourself during May 1-31 through Hometax (홈택스). Late filing incurs penalties of 10-40% of unpaid tax." },
        { q: "How do I use Hometax (홈택스) in English?", a: "Visit hometax.go.kr and click the English option in the top-right corner. You will need a public certificate (공동인증서) or simple authentication via your Korean bank app. The English interface covers basic tax filing and certificate issuance. For complex filings, visit your local tax office (세무서) where English assistance may be available, or hire a tax accountant (세무사)." },
        { q: "Do foreigners pay property tax in Korea?", a: "Yes, if you own property in Korea, you must pay property tax (재산세) in two installments: June and September. The tax is based on the government-assessed value (공시가격) of the property. Additionally, if your total property value exceeds certain thresholds, you may owe Comprehensive Real Estate Tax (종합부동산세) in December." },
      ]} />
      <TaxCalendarCalc />
      <KoreaCultureTip route="/en/tax-calendar" />
      <EnNextSteps from="/en/tax-calendar" />
    </PageLayout>
  );
}

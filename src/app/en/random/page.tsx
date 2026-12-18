import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import RandomPickerEn from "./RandomPickerEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Random Number Generator - Lottery, Picker & Shuffler",
  description: "Need a fair random pick? Random numbers, Korean lotto (6/45), or shuffle a list. Cryptographically secure.",
  alternates: { canonical: "https://moduncalc.com/en/random" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Tools" title="Random Generator" description="Generate random numbers, pick lottery numbers, or shuffle a list."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>Pick a number range and count to generate random numbers, draw a <strong>6/45 lottery ticket</strong>, or shuffle a list — using your browser&apos;s cryptographic random generator.</>}
          rows={[
            { label: "6/45 lottery", value: "6 numbers from 1–45" },
            { label: "Random numbers", value: "any range" },
            { label: "No-duplicate option", value: "available" },
            { label: "Shuffle", value: "paste one item per line" },
          ]}
          note="Past draws never affect future ones; for entertainment only. Click Generate to redraw."
        />
      }
    >
      <CalculatorJsonLd name="Random Number Generator" description="Generate random numbers, pick lottery numbers (including Korean Lotto 6/45), or shuffle a list randomly." url="https://moduncalc.com/en/random" />
      <EnCalcNote route="/en/random" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "Is this random generator truly random?", a: "This tool uses the Web Crypto API (crypto.getRandomValues), which provides cryptographically secure pseudo-random numbers. It is suitable for fair draws, lotteries, and any application requiring unbiased randomness." },
        { q: "What is Korean Lotto (로또 6/45)?", a: "Korean Lotto 6/45 is South Korea's national lottery. Players pick 6 numbers from 1 to 45. Drawings are held every Saturday at 8:45 PM KST. The jackpot often exceeds several billion won. It has been running since 2002." },
        { q: "Can I use this for giveaways and drawings?", a: "Yes. The cryptographically secure random generation ensures fair and unbiased results. For official contests, consider documenting the process with screen recordings for transparency." },
      ]} />
      <RandomPickerEn />
      <KoreaCultureTip route="/en/random" />
      <EnNextSteps from="/en/random" />
    </PageLayout>
  );
}

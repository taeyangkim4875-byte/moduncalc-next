import type { Metadata } from "next";
import PageLayout from "@/app/en/EnPageLayout";
import EnCalcNote from "@/components/EnCalcNote";
import QuickAnswer from "@/components/QuickAnswer";
import { SeoFaq } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd } from "@/components/JsonLd";
import CharCountEn from "./CharCountEn";
import KoreaCultureTip from '@/components/KoreaCultureTip';
import EnNextSteps from '@/components/EnNextSteps';

export const metadata: Metadata = {
  title: "Character Counter - Word Count, Byte, Sentence Counter",
  description: "How many characters? Paste text — get character count, bytes, words & platform limit checks instantly. Free.",
  alternates: { canonical: "https://moduncalc.com/en/character-counter" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="Tools" title="Character Counter" description="Count characters, words, sentences, and bytes in real-time."
      quickAnswer={
        <QuickAnswer
          title="Quick answer"
          lead={<>Paste or type text to see <strong>characters, words, bytes, reading time and platform limits</strong> update instantly — Twitter/X counts 280, Instagram captions 2,200, YouTube titles 100.</>}
          rows={[
            { label: "Twitter/X", value: "280 characters" },
            { label: "Instagram caption", value: "2,200" },
            { label: "YouTube title", value: "100" },
            { label: "Korean text", value: "3 bytes per character" },
          ]}
          note="Nothing is uploaded — counting happens in your browser."
        />
      }
    >
      <CalculatorJsonLd name="Character Counter" description="Count characters, words, sentences, and bytes. Check platform limits for social media." url="https://moduncalc.com/en/character-counter" />
      <EnCalcNote route="/en/character-counter" />
      <SeoFaq
        title="Frequently asked questions" items={[
        { q: "How are bytes calculated?", a: "Bytes are calculated using UTF-8 encoding. English letters use 1 byte each, while Korean characters (한글) use 3 bytes each. This matters for systems with byte-based limits." },
        { q: "What is the Twitter/X character limit?", a: "Twitter (now X) allows up to 280 characters per tweet for free accounts. This includes all characters, spaces, and emojis. URLs are shortened to 23 characters." },
        { q: "How is reading time estimated?", a: "Reading time is estimated at approximately 200 words per minute for English text, which is the average adult reading speed." },
      ]} />
      <CharCountEn />
      <KoreaCultureTip route="/en/character-counter" />
      <EnNextSteps from="/en/character-counter" />
    </PageLayout>
  );
}

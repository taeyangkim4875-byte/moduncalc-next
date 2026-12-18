import type { Metadata } from "next";
import { EN_OPEN_GRAPH } from "@/app/en/sharedMetadata";
import Link from "next/link";
import PageLayout from "@/app/en/EnPageLayout";
import EnHomeExplorer from "./EnHomeExplorer";

export const metadata: Metadata = {
  title: { absolute: "Korea Calculators for Foreigners - Tax, Salary, Pension, Housing" },
  description: "Living in Korea? Free calculators for expats: salary, tax, pension refund, rent, subway & more. 46 tools, no signup needed.",
  alternates: { canonical: "https://moduncalc.com/en" },
  openGraph: {
    ...EN_OPEN_GRAPH,
    title: "Korea Calculators for Foreigners",
    description: "Free tools for expats: tax comparison, salary, pension refund, housing, and more.",
    url: "https://moduncalc.com/en",
    locale: "en_US",
  },
};

export default function EnHome() {
  return (
    <PageLayout
      eyebrow="Free Tools for Expats"
      title="Korea Calculators"
      description="46 essential calculators for foreigners living and working in Korea. Tap a quick start to see a result right away."
    >
      <EnHomeExplorer />

      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <Link href="/en/guide" className="text-sm font-bold text-[var(--primary)] no-underline hover:text-[var(--primary-dark)]">
          📖 Living in Korea guides →
        </Link>
        <Link href="/" className="text-sm font-bold text-[var(--sub)] no-underline hover:text-[var(--ink)]">
          🇰🇷 한국어 계산기 보기 →
        </Link>
      </div>

      <div className="mt-4 p-4 bg-[var(--bg)] rounded-xl text-sm text-[#4E5968] leading-relaxed">
        <h2 className="text-base font-extrabold text-[var(--ink)] mb-2">About These Tools</h2>
        <p className="mb-2">
          Built specifically for <b>foreign workers, expats, and English teachers</b> in Korea.
          All calculations use <b>2026 tax rates and social insurance premiums</b>.
        </p>
        <p>
          Whether you&apos;re deciding between flat and progressive tax, estimating your pension refund before leaving Korea,
          or trying to understand the unique jeonse rental system — we&apos;ve got you covered.
        </p>
      </div>
    </PageLayout>
  );
}

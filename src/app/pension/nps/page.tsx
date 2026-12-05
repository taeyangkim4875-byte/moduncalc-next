import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { ogImageUrl } from "@/utils/og";
import { won } from "@/utils/format";
import { SeoSection, SeoFaq, SeoList, SeoLink, SeoSource } from "@/components/SeoContent";
import PensionCalculator from "./PensionCalculator";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp = await searchParams;
  const income = sp.income ? +sp.income : 0;
  const years = sp.years ? +sp.years : 0;

  const base: Metadata = {
    title: "2026 국민연금 계산기 - 예상 월 수령액",
    description: "내 국민연금, 노후에 매달 얼마 받을까요? 소득과 가입기간을 넣으면 예상 수령액이 나옵니다. 2026년 연금개혁 보험료율 9.5%까지 반영했습니다.",
    alternates: { canonical: "https://moduncalc.com/pension/nps" },
    openGraph: {
      ...KO_OPEN_GRAPH,
      title: "2026 국민연금 계산기 - 예상 월 수령액 조회",
      description: "내 국민연금, 노후에 매달 얼마 받을까요? 소득과 가입기간을 넣으면 예상 수령액이 나옵니다. 2026년 연금개혁 보험료율 9.5%까지 반영했습니다.",
      url: "https://moduncalc.com/pension/nps",
    },
  };

  if (income > 0 && years >= 10) {
    const NPS_CONST = 1.29, NPS_A = 3193511, NPS_CAP = 6590000, NPS_FLOOR = 410000;
    const B = Math.min(Math.max(income * 10000, NPS_FLOOR), NPS_CAP);
    const n = Math.max(0, (years - 20)) * 12;
    const baseRatio = Math.min(years, 20) / 20;
    const basicYear = NPS_CONST * (NPS_A + B) * baseRatio * (1 + 0.05 * n / 12);
    const monthly = basicYear / 12;

    base.openGraph = {
      ...base.openGraph,
      images: [{ url: ogImageUrl({ title: '국민연금 계산기', result: `월 ${won(monthly)}`, inputs: `월 소득 ${income}만원 · ${years}년 가입` }), width: 1200, height: 630 }],
    };
  }

  return base;
}

export default function Page() {
  return (
    <PageLayout eyebrow="2026 국민연금 개혁 반영" title="국민연금 계산기" description="지금 소득·가입기간으로 노후에 매월 받을 예상 연금액을 알려드려요.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '연금', href: '/pension' }, { name: '국민연금', href: '/pension/nps' }]} />
      <CalculatorJsonLd name="국민연금 계산기" description="지금 소득과 가입기간으로 노후에 매달 받을 국민연금 예상액을 계산하세요." url="https://moduncalc.com/pension/nps" />
      <FaqJsonLd items={[{q:"10년 미만 가입하면 연금을 못 받나요?",a:"10년 미만이면 노령연금 대신 반환일시금으로 받게 됩니다."},{q:"연금을 조기에 받을 수 있나요?",a:"가입기간 10년 이상이면 최대 5년 앞당겨 받을 수 있지만, 연 6%씩 감액됩니다."},{q:"가입기간이 길수록 유리한가요?",a:"네, 가입기간이 길수록 연금액이 비례하여 증가합니다."}]} />
      <PensionCalculator />

      <SeoSection title="국민연금, 내가 받을 수 있는 금액의 현실">
        <p>
          2026년부터 국민연금 보험료율이 9%에서 9.5%로 올랐습니다. 근로자 부담 4.75%, 사업주 부담 4.75%.
          월급 300만원이면 매달 142,500원이 빠지는 건데, 솔직히 체감이 되긴 합니다.
          근데 이게 나중에 돌려받을 수 있는 돈이니까 그냥 세금이랑은 다르죠.
        </p>
        <p>
          연금 수령액 계산에서 핵심은 A값(전체 가입자 평균소득월액)과 B값(본인 기준소득월액)입니다.
          2026년 A값은 약 319만원이에요. 소득이 이보다 낮으면 소득재분배 효과로 납부 대비 수령이 유리하고,
          높으면 상대적으로 불리합니다.
        </p>
        <p>
          연기수령을 하면 1년 늦출 때마다 7.2%씩 연금이 늘어납니다. 5년 미루면 36% 증가.
          반대로 조기수령은 1년당 6%씩 감액돼서 5년 앞당기면 30% 깎입니다.
          건강 상태랑 다른 소득원이 있는지에 따라 판단이 달라지는 부분이에요.
        </p>
      </SeoSection>

      <SeoSection title="소득·가입기간별 예상 연금액">
        <p>
          이 페이지 계산기에 나이·월 소득·가입기간을 그대로 넣어 나온 결과입니다.
          기본연금액은 <strong>1.29 × (A값 + 본인 기준소득월액) × 가입기간 비율</strong>로 계산하고,
          가입기간 20년을 넘는 해마다 5%씩 가산합니다. A값은 2026년 3,193,511원을 적용했습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">나이 · 월 소득 · 가입기간</th>
                <th className="text-right p-2 font-bold">기준소득월액</th>
                <th className="text-right p-2 font-bold">예상 월 연금</th>
                <th className="text-right p-2 font-bold">소득 대비</th>
                <th className="text-right p-2 font-bold">수급 개시</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">35세 · 300만원 · 30년</td>
                <td className="p-2 text-right">3,000,000원</td>
                <td className="p-2 text-right font-bold">998,704원</td>
                <td className="p-2 text-right">33.3%</td>
                <td className="p-2 text-right">65세</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">45세 · 500만원 · 25년</td>
                <td className="p-2 text-right">5,000,000원</td>
                <td className="p-2 text-right font-bold">1,101,003원</td>
                <td className="p-2 text-right">22.0%</td>
                <td className="p-2 text-right">65세</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">30세 · 659만원 · 20년<br /><span className="text-[12px] text-[var(--sub)]">상한액 소득</span></td>
                <td className="p-2 text-right">6,590,000원</td>
                <td className="p-2 text-right font-bold">1,051,727원</td>
                <td className="p-2 text-right">16.0%</td>
                <td className="p-2 text-right">65세</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">55세 · 300만원 · 10년</td>
                <td className="p-2 text-right">3,000,000원</td>
                <td className="p-2 text-right font-bold">332,901원</td>
                <td className="p-2 text-right">11.1%</td>
                <td className="p-2 text-right">65세</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          월 소득이 2배가 되어도 연금은 2배가 되지 않습니다. A값과 합산해 계산하는 소득재분배 구조 때문입니다.
          반면 가입기간은 연금액에 거의 비례해서, 10년 가입자는 332,901원, 30년 가입자는 998,704원으로
          <strong>3배 차이</strong>가 납니다.
        </p>
        <p>
          <strong>주의할 점</strong> — 계산기는 앞으로의 소득과 가입기간이 지금과 같다고 가정합니다.
          실제 수령액은 가입 이력 전체의 기준소득월액, 추가 가입기간, 수급 개시 연령(출생연도에 따라 60~65세),
          연금개혁에 따른 소득대체율 변동에 따라 달라집니다. 정확한 금액은 국민연금공단의
          &lsquo;내 연금 알아보기&rsquo;에서 확인하세요.
        </p>
      </SeoSection>

      <SeoSection title="연금개혁 후 보험료율, 앞으로 얼마까지 오를까">
        <p>2026년 연금개혁으로 보험료율이 9%에서 매년 0.5%p씩 올라 2033년에 13%가 됩니다. 월급 300만원 기준으로 보면 이렇습니다.</p>
        <SeoList>
          <li><strong>2026년 (9.5%)</strong> — 본인 부담 142,500원/월, 사업주 142,500원/월</li>
          <li><strong>2028년 (10.5%)</strong> — 본인 부담 157,500원/월</li>
          <li><strong>2030년 (11.5%)</strong> — 본인 부담 172,500원/월</li>
          <li><strong>2033년 (13%)</strong> — 본인 부담 195,000원/월</li>
        </SeoList>
        <p>대신 소득대체율은 42%에서 43%로 올라가요. 40년 가입 기준으로 평균소득자가 받는 연금이 소득의 43%가 된다는 뜻입니다. 솔직히 보험료 인상 폭에 비하면 수령액 증가는 크지 않지만, 기금 고갈 시점이 2056년에서 2064년으로 8년 늦춰진 게 핵심이에요.</p>
        <p>본인 월급에서 4대보험이 얼마나 빠지는지 궁금하면 <SeoLink href="/salary">연봉 실수령액 계산기</SeoLink>에서 바로 확인하세요. 국민연금과 퇴직연금을 합친 노후 설계는 <SeoLink href="/pension">연금 메인 페이지</SeoLink>에서 다루고 있습니다.</p>
      </SeoSection>

      <SeoFaq
        title="국민연금 실전 Q&A"
        items={[
          { q: '10년 못 채우면 낸 돈은 어떻게 되나요?', a: '60세 도달 시 가입기간이 10년 미만이면 반환일시금으로 원금+이자를 돌려받습니다. 다만 임의계속가입으로 60세 이후에도 납부를 이어가서 10년을 채울 수도 있어요.' },
          { q: '기준소득월액 상한이 뭔가요?', a: '2026년 7월부터 기준소득월액 상한은 659만원입니다. 월급이 700만원이든 1,000만원이든 659만원 기준으로만 보험료가 산정돼요.' },
          { q: '국민연금도 세금을 내야 하나요?', a: '네. 연금소득도 종합소득세 과세 대상입니다. 다만 연간 연금소득이 일정 금액 이하면 분리과세를 선택할 수 있고, 실효세율은 크지 않은 편이에요.' },
          { q: '부부 합산으로 받을 때 감액이 있나요?', a: '부부 모두 국민연금을 받으면, 배우자의 노령연금과 본인의 유족연금이 중복될 때 유족연금의 일부가 감액됩니다. 하지만 각자의 노령연금은 감액 없이 전액 수령해요.' },
          { q: '해외에 나가면 연금을 못 받나요?', a: '해외 거주해도 수급 요건을 갖추면 정상적으로 지급됩니다. 해외 계좌로 송금도 가능해요. 다만 매년 생존 확인 서류를 제출해야 합니다. 사회보장협정 체결국이면 가입기간 합산도 가능합니다.' },
        ]}
      />
      <SeoSource route="/pension/nps" />
    </PageLayout>
  );
}

import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import AdFitBanner from "@/components/AdFitBanner";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoFormula, SeoList, SeoLink, SeoSource } from "@/components/SeoContent";
import SeriesLinks from "@/components/SeriesLinks";
import DoyakCalculator from "./DoyakCalculator";
import AffiliateCard from '@/components/AffiliateCard';
import NextSteps from "@/components/NextSteps";

export const metadata: Metadata = {
  title: "청년도약계좌 계산기 - 지금까지 모은 돈 · 만기 수령액 · 특별중도해지",
  description: "은행 앱에는 이자와 정부기여금이 따로 보여서 총액이 안 보이죠. 지금까지 모인 돈과 만기 수령액, 해지하면 얼마인지 계산해 드립니다.",
  alternates: { canonical: "https://moduncalc.com/savings/doyak" },
  openGraph: { ...KO_OPEN_GRAPH, title: "청년도약계좌 계산기 - 지금까지 모은 돈 · 특별중도해지 (2026)", description: "은행 앱에는 이자와 정부기여금이 따로 보여서 총액이 안 보이죠. 지금까지 모인 돈과 만기 수령액, 해지하면 얼마인지 계산해 드립니다.", url: "https://moduncalc.com/savings/doyak" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="가입자가 직접 만든 계산기" title="청년도약계좌 계산기" description="은행 앱에서 안 보여주는 이자+기여금까지. 해지할지 유지할지 판단하세요.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '적금', href: '/savings' }, { name: '청년도약계좌', href: '/savings/doyak' }]} />
      <CalculatorJsonLd name="청년도약계좌 계산기" description="청년도약계좌 5년 만기 실수령액을 계산하세요. 소득 구간별 정부 기여금, 은행별 우대금리 적용." url="https://moduncalc.com/savings/doyak" />
      <FaqJsonLd items={[{q:"청년도약계좌 지금까지 얼마 모았는지 어떻게 확인하나요?",a:"이 계산기에서 경과 개월 수를 입력하면 지금까지의 원금+이자+정부기여금 적립액을 확인할 수 있습니다. 3년차 변동금리 전환도 자동 반영됩니다."},{q:"3년차 이후 변동금리는 얼마인가요?",a:"KB국민·신한·우리은행 기준 연 3.0%로, 고정금리(4.5%) 대비 1.5%p 낮아집니다. 우대금리 1.5%p를 합해도 최고 4.5%입니다."},{q:"특별중도해지 사유는 무엇인가요?",a:"혼인, 출산, 생애최초 주택구입, 퇴직, 폐업, 3개월 이상 장기치료, 천재지변, 사망·해외이주, 청년미래적금 환승이 해당됩니다. 특별중도해지 시 정부기여금과 비과세 혜택이 유지됩니다."},{q:"일반 중도해지하면 어떻게 되나요?",a:"정부 기여금 전액 반환 + 이자소득 과세(15.4%). 원금과 이자는 돌려받지만 혜택이 사라집니다."},{q:"우대금리는 언제부터 적용되나요?",a:"소급 적용이 안 됩니다. 조건을 충족한 시점부터 적용되며, 일부 은행은 만기 시 소급 적용합니다."}]} />
      <DoyakCalculator afterResult={<AffiliateCard route="/savings/doyak" />} />
      <SeriesLinks route="/savings/doyak" />
      <NextSteps route="/savings/doyak" />
      <AdFitBanner slot="middle" />

      <SeoSection title="도약계좌 3년차, 변동금리 전환 후 현실">
        <p>
          2024년 6월에 가입해서 지금 37개월째 납입 중인데, 솔직히 3년차부터 금리가 확 떨어지는 게 체감됩니다.
          처음 2년은 고정금리 4.5%였는데, 37개월차부터 변동금리로 전환되면서 연 3.0%로 내려갔어요.
          우대금리 1.5%를 더해도 4.5%가 최고인데, 우대 조건 다 채우기가 쉽지 않습니다.
        </p>
        <p>
          이쯤 되면 &quot;해지하고 미래적금으로 갈아탈까&quot; 고민하는 사람이 많은데,
          일반 해지를 하면 정부기여금 전액 반환에 이자소득세(15.4%)까지 떼이니까 손해가 커요.
          특별중도해지 사유에 해당하면 기여금과 비과세 혜택이 유지되므로, 본인 상황을 먼저 확인하세요.
        </p>
        <p>
          만기까지 유지하면 5년간 원금 최대 4,200만원 + 이자 + 정부기여금으로
          총 4,600만원 이상을 비과세로 받을 수 있습니다.
          남은 2년을 버틸 수 있는 상황이라면 유지하는 게 유리한 경우가 대부분이에요.
        </p>
      </SeoSection>

      <SeoSection title="소득 구간별 정부기여금, 얼마나 받을 수 있나요">
        <p>정부기여금은 본인 소득에 따라 달라집니다. 납입한 금액에 비례해서 매칭해주는 방식이에요.</p>
        <SeoList>
          <li><strong>총급여 2,400만원 이하</strong> — 납입액의 6.0% 기여 (월 70만원 납입 시 월 42,000원)</li>
          <li><strong>2,400~3,600만원</strong> — 납입액의 4.6% (월 70만원 납입 시 월 32,200원)</li>
          <li><strong>3,600~4,800만원</strong> — 납입액의 3.7% (월 70만원 납입 시 월 25,900원)</li>
          <li><strong>4,800~6,000만원</strong> — 납입액의 3.0% (월 70만원 납입 시 월 21,000원)</li>
        </SeoList>
        <p>5년 만기까지 매달 70만원씩 꼬박 넣으면, 소득 2,400만원 이하인 경우 정부기여금만 252만원입니다. 여기에 이자 비과세까지 합치면 일반 적금 대비 수백만원 차이가 나요. 근데 현실적으로 매달 70만원을 5년간 넣기가 쉽지 않죠. 50만원만 넣어도 기여금 비율은 같으니까 무리하지 않는 선에서 넣는 게 좋습니다.</p>
        <p>청년미래적금으로 환승을 고민 중이라면 <SeoLink href="/savings/mirae">청년미래적금 계산기</SeoLink>에서 수령액을 비교해 보세요. 도약계좌와 미래적금은 <SeoLink href="/guide/doyak-vs-mirae">도약계좌 vs 미래적금 비교 가이드</SeoLink>에서 자세히 다루고 있습니다.</p>
      </SeoSection>

      <SeoFaq
        title="청년도약계좌 실전 Q&A"
        items={[
          { q: '변동금리가 더 내려갈 수도 있나요?', a: '네. 변동금리는 기준금리에 연동되므로 한국은행 기준금리가 내리면 같이 떨어집니다. 반대로 금리가 오르면 올라갈 수도 있어요. 은행별 변동금리 산정 기준이 조금씩 다릅니다.' },
          { q: '납입을 몇 달 쉬어도 계좌가 유지되나요?', a: '6개월 연속 미납하면 계좌가 해지될 수 있습니다. 형편이 어려우면 최소 1만원이라도 넣어서 연속 미납을 피하세요. 납입 금액은 월 1천원~70만원까지 자유롭게 조절 가능해요.' },
          { q: '결혼하면 특별중도해지가 되나요?', a: '네. 혼인은 특별중도해지 9가지 사유 중 하나입니다. 혼인신고일 전후 2년 이내에 신청하면 정부기여금과 비과세 혜택을 유지한 채 해지할 수 있어요.' },
          { q: '미래적금 환승 후 후회하면 다시 돌아올 수 있나요?', a: '없습니다. 환승은 도약계좌를 특별중도해지하고 미래적금에 새로 가입하는 거라, 한 번 환승하면 도약계좌 재가입이 불가능해요. 남은 기간과 금리를 잘 비교하고 결정하세요.' },
          { q: '군 복무 중에도 도약계좌를 유지할 수 있나요?', a: '네. 군 복무 중 납입이 어려우면 월 1천원만 넣어도 유지됩니다. 만기가 군 복무 기간만큼 자동 연장되진 않으니, 입대 전 납입 전략을 세워두는 게 좋아요.' },
        ]}
      />
      <SeoSource route="/savings/doyak" />
    </PageLayout>
  );
}

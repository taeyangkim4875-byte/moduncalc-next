import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { SeoSource, SeoSection, SeoFormula, SeoFaq, SeoLink } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import StockCalc from "./StockCalc";
import AffiliateCard from '@/components/AffiliateCard';
import NextSteps from "@/components/NextSteps";
import ShareButtons from '@/components/ShareButtons';

export const metadata: Metadata = {
  title: "주식 수익률 계산기 - 손익·물타기 계산",
  description: "내 주식 수익률이 몇 %인지, 물타기하면 평단이 얼마로 내려가는지. -30%에서 본전까지 40%가 필요한 이유도 숫자로 보여드립니다.",
  alternates: { canonical: "https://moduncalc.com/daily/stock" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "주식 수익률 계산기 - 손익·물타기 계산",
    description: "내 주식 수익률이 몇 %인지, 물타기하면 평단이 얼마로 내려가는지. -30%에서 본전까지 40%가 필요한 이유도 숫자로 보여드립니다.",
    url: "https://moduncalc.com/daily/stock",
  },
};

export default function Page() {
  return (
    <PageLayout eyebrow="주식 · 투자" title="주식 수익률 계산기" description="수익률 계산과 물타기 시뮬레이션을 한 번에.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '일상', href: '/daily' }, { name: '주식 수익률', href: '/daily/stock' }]} />
      <CalculatorJsonLd name="주식 수익률 계산기" description="주식 매수가와 현재가로 수익률을 계산하고 물타기 시뮬레이션까지." url="https://moduncalc.com/daily/stock" />
      <FaqJsonLd items={[{q:"물타기는 언제 하는 게 좋나요?",a:"기업 펀더멘털이 건전한데 일시적 하락일 때 유효합니다. 하락 추세에서 무작정 물타기는 손실을 키울 수 있습니다."},{q:"손익분기 단가란?",a:"투자 원금을 회수하기 위해 주가가 올라야 하는 최소 가격입니다."},{q:"세금과 수수료는 반영되나요?",a:"이 계산기는 세전 수익률 기준입니다. 실제로는 매도 시 증권거래세가 붙습니다. 2026년 기준 코스피 0.20%(증권거래세 0.05%+농어촌특별세 0.15%), 코스닥 0.20%이며, 대주주는 양도소득세도 부과됩니다."}]} />
      <StockCalc afterResult={<AffiliateCard route="/daily/stock" />} />
      <NextSteps route="/daily/stock" />
      <ShareButtons title="주식 수익률 계산 결과" />

      <SeoSection title="물타기, 할까 말까 고민될 때">
        <p>
          삼성전자 6만원에 100주를 사고 나서 5만원으로 떨어졌다고 해보겠습니다.
          여기서 5만원에 100주를 더 사면 총 200주, 투입금은 1,100만원이 되어 <strong>평단은 5만 5,000원</strong>으로 내려갑니다.
          본전까지 필요한 상승률은 10%로 줄어듭니다. 물타기를 하지 않았다면 20%가 필요했습니다.
        </p>
        <p>
          다만 <strong>평단이 내려가는 것과 손실이 줄어드는 것은 다른 이야기</strong>입니다.
          물타기는 투입금을 늘리는 행동이라, 주가가 더 떨어지면 손실 금액 자체는 오히려 커집니다.
          그래서 물타기 전에는 <b>왜 떨어졌는지</b>와 <b>얼마까지 더 넣을 수 있는지</b>를 먼저 정해야 합니다.
          &ldquo;많이 빠졌으니까&rdquo;만으로는 근거가 되지 않습니다.
        </p>
      </SeoSection>

      <SeoSection title="2026년 거래세와 수익률 계산">
        <p>
          2026년 1월부터 증권거래세가 올랐습니다. 코스피는 증권거래세 0.05%에 농어촌특별세 0.15%를 더해
          <strong>0.20%</strong>, 코스닥과 K-OTC도 0.20%, 코넥스는 0.10%입니다. 대주주(종목당 10억원 이상 보유)라면
          양도소득세도 별도로 붙습니다. 대부분의 개인 투자자는 <strong>매도할 때 거래세만</strong> 부담합니다.
        </p>
        <SeoFormula>
          <div>실현 수익 = (매도가 − 평단가) × 수량 − 매도 거래세(매도금액 × 0.20%) − 수수료</div>
          <div>예) 평단 5만 5,000원 200주를 6만원에 매도 → 매도금액 1,200만원, 거래세 2만 4,000원</div>
        </SeoFormula>
        <p>
          위 예시의 매매차익은 100만원이고, 여기서 거래세 2만 4,000원과 증권사 수수료를 빼면
          실수익은 97만원 안팎이 됩니다. 수익률이 한 자릿수일 때는 <strong>거래세와 수수료가
          체감보다 큰 비중</strong>을 차지하므로, 앱에 표시되는 평균단가만 보지 말고
          세금까지 넣은 금액으로 비교하시는 편이 정확합니다.
        </p>
      </SeoSection>

      <SeoSection title="수익률 -30%면 40% 올라야 본전인 이유">
        <p>
          이거 직관적으로 이해가 안 되는 분이 많은데, 수학적으로 당연합니다.
          10만원짜리 주식이 -30% 빠지면 7만원이 되잖아요. 여기서 다시 10만원이 되려면
          7만원에서 3만원이 올라야 하니까 <strong>42.8% 상승</strong>이 필요합니다.
        </p>
        <p>
          -50%면 100% 올라야 본전이고, -70%면 233% 올라야 해요.
          그래서 손절 타이밍이 중요한 겁니다. -10%에서 자르면 11%만 회복하면 되지만,
          -50%까지 버티면 원금 회복이 현실적으로 거의 불가능해요.
          주식 수익에 세금이 얼마나 붙는지는 <SeoLink href="/guide/investment-tax">주식·투자 세금 가이드</SeoLink>에 정리해 두었습니다.
        </p>
      </SeoSection>

      <SeoSection title="물타기 전에 반드시 확인할 3가지">
        <p>
          물타기를 해도 되는 상황인지 판단할 때 꼭 체크할 포인트가 있어요.
          첫째, <strong>실적이 뒷받침되는가</strong> — 매출과 영업이익이 꾸준하면 일시적 하락일 가능성이 높습니다.
          둘째, <strong>업종 전체가 빠지는 건 아닌가</strong> — 업종 자체가 하락 트렌드면 개별 종목 물타기는 의미 없어요.
          셋째, <strong>내 투자 비중이 과도하지 않은가</strong> — 전체 자산의 30% 이상이 한 종목이면 물타기보다 분산이 먼저입니다.
        </p>
        <p>
          투자 수익의 복리 효과가 궁금하면 <SeoLink href="/daily/compound">복리 계산기</SeoLink>에서 장기 시뮬레이션해 보세요.
        </p>
      </SeoSection>

      <SeoFaq
        title="주식 수익률 관련 팁"
        items={[
          { q: '수수료는 얼마나 빠지나요?', a: '온라인 거래 수수료는 대부분 증권사가 무료 이벤트를 하고 있어요. 매도할 때는 증권거래세가 자동으로 빠지는데, 2026년 기준 코스피·코스닥 모두 0.20%입니다. 1,000만원을 팔면 2만원이 세금으로 나갑니다.' },
          { q: '물타기 횟수 제한이 있나요?', a: '제한은 없지만 2~3회 이상 물타기하면 이미 큰 손실 구간입니다. 근본적으로 종목 판단이 틀렸을 수 있으니 손절도 고려하세요.' },
          { q: '해외주식도 같은 방식으로 계산하나요?', a: '수익률 계산은 동일하지만, 해외주식은 연 250만원 초과 수익에 22% 양도소득세가 부과됩니다. 환율 변동도 수익률에 영향을 줘요.' },
          { q: '평균 단가는 어떻게 계산하나요?', a: '총 매수 금액 ÷ 총 매수 수량입니다. 예를 들어 5만원에 100주, 4만원에 100주를 샀으면 총 900만원 ÷ 200주 = 평균 단가 4.5만원이에요.' },
          { q: '주식 양도세는 누가 내나요?', a: '2026년 기준 대주주(종목당 10억 이상 보유)만 양도세를 냅니다. 금융투자소득세(5천만원 초과 시 20~25%)는 시행이 유예된 상태입니다.' },
        ]}
      />
      <SeoSource route="/daily/stock" />
    </PageLayout>
  );
}

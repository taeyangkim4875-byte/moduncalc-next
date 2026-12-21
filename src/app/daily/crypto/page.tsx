import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { SeoSource, SeoSection, SeoFaq, SeoFormula, SeoList, SeoLink } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import CryptoCalc from "./CryptoCalc";
import AffiliateCard from '@/components/AffiliateCard';
import NextSteps from "@/components/NextSteps";
import ShareButtons from '@/components/ShareButtons';

export const metadata: Metadata = {
  title: "비트코인 수익률 계산기 - 가상자산 투자 손익 계산",
  description: "매수가와 현재가만 넣으면 비트코인 수익률이 바로 나옵니다. 거래 수수료까지 반영한 실수익과 물타기 후 평단, 2026년 과세 기준까지 함께 다룹니다.",
  alternates: { canonical: "https://moduncalc.com/daily/crypto" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "비트코인 수익률 계산기 - 가상자산 투자 손익 계산",
    description: "매수가와 현재가만 넣으면 비트코인 수익률이 바로 나옵니다. 거래 수수료까지 반영한 실수익과 물타기 후 평단, 2026년 과세 기준까지 함께 다룹니다.",
    url: "https://moduncalc.com/daily/crypto",
  },
};

export default function Page() {
  return (
    <PageLayout eyebrow="생활" title="비트코인 수익률 계산기" description="매수가, 수량, 현재가를 입력하면 수익률과 실수익을 계산합니다.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '일상', href: '/daily' }, { name: '가상자산', href: '/daily/crypto' }]} />
      <CalculatorJsonLd name="비트코인 수익률 계산기" description="매수가와 현재가로 비트코인·가상자산 수익률을 계산하세요. 투자금, 수량, 수수료 반영." url="https://moduncalc.com/daily/crypto" />
      <FaqJsonLd items={[
        { q: "가상자산 수익에 세금이 부과되나요?", a: "가상자산 과세는 여러 차례 유예되어 2027년 시행 예정이었으나 추가 유예 가능성이 있습니다. 시행 시 연 250만원 초과 수익에 22%(지방세 포함)가 과세됩니다." },
        { q: "거래소 수수료는 얼마인가요?", a: "업비트 0.05%, 빗썸 0.04%(쿠폰 적용 시 0.01%), 코인원 0.2%, 바이낸스 0.1%가 기본입니다. 거래소와 결제 수단에 따라 다를 수 있습니다." },
        { q: "수익률은 어떻게 계산하나요?", a: "수익률 = (현재가 - 매수가) / 매수가 × 100입니다. 수수료를 반영한 실수익은 매수·매도 수수료를 차감한 후 계산됩니다." },
      ]} />
      <CryptoCalc afterResult={<AffiliateCard route="/daily/crypto" />} />
      <NextSteps route="/daily/crypto" />
      <ShareButtons title="가상자산 수익 계산 결과" />

      <SeoSection title="가상자산 수익 계산, 수수료까지 빼야 진짜 수익입니다">
        <p>
          &quot;30% 올랐으니까 30% 벌었겠지&quot; — 틀렸습니다.
          매수할 때 수수료, 매도할 때 수수료, 거기에 원화 출금 수수료까지 빼면 <strong>실수익은 생각보다 적어요</strong>.
        </p>
        <SeoFormula>
          <div>실수익 = (매도가 × 수량) - (매수가 × 수량) - 매수수수료 - 매도수수료</div>
          <div>수익률(%) = 실수익 ÷ 총 투자금 × 100</div>
        </SeoFormula>
        <p>
          업비트 기준 매수·매도 수수료가 각 0.05%이니, 왕복 0.1%. 1,000만원 투자하면 수수료만 1만원입니다.
          단타를 자주 하면 수수료가 무시 못 할 수준으로 쌓입니다.
        </p>
      </SeoSection>

      <SeoSection title="2026년 가상자산 과세, 지금 알아둬야 할 것들">
        <SeoList>
          <li><strong>과세 시행</strong> — 여러 차례 유예 끝에 2027년 시행 예정 (추가 유예 가능성 있음)</li>
          <li><strong>과세 기준</strong> — 연 250만원 초과 수익분에 22%(소득세 20% + 지방세 2%)</li>
          <li><strong>손익통산</strong> — 같은 해 A코인 수익 + B코인 손실 합산 가능</li>
          <li><strong>취득가 산정</strong> — 시행일 전일 시가와 실제 매수가 중 높은 금액 적용</li>
        </SeoList>
        <p>
          주식 수익률도 비교해 보고 싶으면 <SeoLink href="/daily/stock">주식 수익률 계산기</SeoLink>를 활용하세요.
        </p>
      </SeoSection>

      <SeoSection title="물타기 vs 분할매수, 뭐가 다를까">
        <p>
          가격이 떨어졌을 때 추가 매수해서 평단을 낮추는 걸 &quot;물타기&quot;라고 하죠.
          이게 나쁜 전략은 아닌데, <strong>무한정 물타기</strong>는 위험합니다.
          하락이 -50%를 넘어가면 원금 회복에 +100% 상승이 필요하거든요.
        </p>
        <p>
          정해진 금액을 정해진 주기로 사는 &quot;적립식 분할매수(DCA)&quot;가 감정에 흔들리지 않는 방법입니다.
          비트코인처럼 변동성이 큰 자산일수록 이 방식이 장기적으로 유리하다는 통계가 많아요.
          매달 30만원씩 사는 식으로 정해놓으면 고점 매수 리스크를 자동으로 분산시킬 수 있습니다.
        </p>
      </SeoSection>

      <SeoSection title="평단가와 본전까지 필요한 상승률">
        <p>
          손실이 커진 뒤 본전을 만드는 데 필요한 상승률은 손실률보다 훨씬 큽니다.
          100만원이 50만원이 되는 데는 50% 하락이지만, 50만원이 100만원으로 돌아오려면 <strong>100% 상승</strong>이 필요합니다.
        </p>
        <SeoList>
          <li>-20% → 본전까지 <strong>+25%</strong></li>
          <li>-30% → 본전까지 <strong>+42.9%</strong></li>
          <li>-50% → 본전까지 <strong>+100%</strong></li>
          <li>-70% → 본전까지 <strong>+233%</strong></li>
        </SeoList>
        <p>
          물타기가 위험한 이유가 여기 있습니다. <strong>평단을 낮추면 본전까지 필요한 상승률은 줄지만,
          투입 금액 자체가 커져서 하락이 계속될 때 손실액은 더 빠르게 늘어납니다.</strong>
          같은 금액을 나눠 사는 적립식은 이 함정을 피하는 방법입니다.
        </p>
        <SeoFormula>
          <div>평단가 = 총 매수금액 ÷ 총 보유 수량</div>
          <div>본전 상승률 = 1 ÷ (1 − 손실률) − 1</div>
          <div>적립식 예시: 100만원씩 5만원·4만원·2.5만원에 매수 → 20 + 25 + 40 = 85개, 평단 3만 5,294원</div>
        </SeoFormula>
        <p>
          위 예시에서 세 번의 매수가격을 단순 평균하면 3만 8,333원이지만, 같은 금액으로 나눠 샀기 때문에
          실제 평단은 3만 5,294원까지 내려갑니다. <strong>싼 구간에서 더 많이 사지기 때문</strong>입니다.
          다만 이 효과는 가격이 다시 오를 때만 의미가 있고, 계속 하락하면 투입금만 늘어납니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="가상자산 투자 궁금증"
        items={[
          { q: '업비트와 빗썸 수수료 차이가 크나요?', a: '업비트 0.05%, 빗썸 0.04%(쿠폰 적용 시 0.01%). 소액 투자에서는 큰 차이 없지만, 거래가 잦거나 금액이 크면 빗썸 쿠폰이 유리할 수 있습니다. 해외 거래소(바이낸스)는 0.1%입니다.' },
          { q: '비트코인 평단가는 어떻게 계산하나요?', a: '평단가 = 총 매수금액 ÷ 총 보유 수량입니다. 비트코인 1개를 1억원에, 1개를 8,000만원에 샀다면 총 2개에 1억 8,000만원을 쓴 것이므로 평단은 9,000만원입니다. 수량을 넣지 않고 가격만 평균 내면 틀리는 경우가 많습니다.' },
          { q: '김치 프리미엄이 수익에 영향을 주나요?', a: '김치 프리미엄(국내 시세가 해외보다 높은 현상)이 있을 때 국내에서 매도하면 추가 수익이 생기지만, 프리미엄이 줄어들면 손실로 이어질 수 있습니다. 해외 거래소 이용 시에는 환전 비용도 고려해야 합니다.' },
          { q: '가상자산 거래 내역은 어떻게 관리해야 하나요?', a: '과세 시행에 대비해서 매수·매도 일시, 가격, 수량, 수수료를 기록해 두세요. 거래소 앱에서 CSV로 다운받을 수 있고, 과세 시작되면 이 자료로 신고서를 작성해야 합니다.' },
          { q: '가상자산 수익이 건강보험료에 영향을 주나요?', a: '과세가 시행되면 기타소득으로 분류되어 연 2,000만원 초과 수익 시 건강보험료 피부양자 자격에 영향을 줄 수 있습니다. 직장가입자는 보수 외 소득으로 추가 보험료가 부과될 수 있어요.' },
        ]}
      />
      <SeoSource route="/daily/crypto" />
    </PageLayout>
  );
}

import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { SeoSource, SeoSection, SeoFaq, SeoFormula, SeoList, SeoLink } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import GasCalc from "./GasCalc";
import AffiliateCard from '@/components/AffiliateCard';

export const metadata: Metadata = {
  title: "도시가스 요금 계산기 - 난방비·가스비 자동 계산 (2026)",
  description: "겨울 난방비가 얼마 나올지 미리 알고 싶을 때. 월 사용량과 난방·취사 구분으로 도시가스 요금을 MJ 기준으로 계산해 드립니다.",
  alternates: { canonical: "https://moduncalc.com/daily/gas" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "도시가스 요금 계산기 - 난방비·가스비 자동 계산 (2026)",
    description: "겨울 난방비가 얼마 나올지 미리 알고 싶을 때. 월 사용량과 난방·취사 구분으로 도시가스 요금을 MJ 기준으로 계산해 드립니다.",
    url: "https://moduncalc.com/daily/gas",
  },
};

export default function Page() {
  return (
    <PageLayout eyebrow="생활" title="도시가스 요금 계산기" description="월 사용량을 입력하면 난방비·가스비를 자동 계산합니다.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '일상', href: '/daily' }, { name: '가스요금', href: '/daily/gas' }]} />
      <CalculatorJsonLd name="도시가스 요금 계산기" description="월 도시가스 사용량으로 가스요금을 계산하세요. 난방용·취사용 구분, MJ 기준 요금 자동 계산." url="https://moduncalc.com/daily/gas" />
      <FaqJsonLd items={[{q:"열량환산계수란?",a:"가스 1㎥당 발생하는 열량(MJ)입니다. 지역·계절에 따라 42~44 MJ/㎥ 범위이며, 가스 고지서에서 확인할 수 있습니다."},{q:"난방용과 취사용 요금이 다른 이유는?",a:"용도별로 공급 원가와 기본료가 다르게 책정됩니다. 취사용이 소량 사용이지만 단가가 약간 높은 편입니다."}]} />
      <GasCalc afterResult={<AffiliateCard route="/daily/gas" />} />

      <SeoSection title="도시가스 요금 계산 구조">
        <p>도시가스 요금은 <strong>사용량(㎥)이 아니라 열량(MJ) 기준</strong>으로 부과됩니다.</p>
        <SeoFormula>
          <div>사용 열량(MJ) = 사용량(㎥) × 열량환산계수(MJ/㎥)</div>
          <div>가스요금 = 기본료 + 사용 열량 × 단가(원/MJ)</div>
          <div>최종 청구액 = 가스요금 + 부가세(10%)</div>
        </SeoFormula>
        <SeoList>
          <li><strong>열량환산계수</strong> — 지역·계절마다 다릅니다. 서울 기준 약 42~44 MJ/㎥.</li>
          <li><strong>기본료</strong> — 난방용과 취사용이 다르고, 사용량 구간에 따라 달라짐.</li>
          <li><strong>단가</strong> — 난방용 약 16~19원/MJ, 취사용 약 20원/MJ 수준.</li>
        </SeoList>
      </SeoSection>

      <SeoSection title="계절별 평균 가스 사용량과 요금">
        <p>같은 가구라도 계절에 따라 가스 사용량은 5~10배 차이가 납니다.</p>
        <SeoList>
          <li><strong>여름 (6~9월)</strong> — 취사·온수만 사용. 월 3~8㎥, 약 3,000~8,000원.</li>
          <li><strong>봄·가을</strong> — 간헐적 난방. 월 15~30㎥, 약 15,000~35,000원.</li>
          <li><strong>겨울 (12~2월)</strong> — 본격 난방. 월 40~80㎥, 약 50,000~120,000원.</li>
        </SeoList>
        <p>
          겨울 난방비가 예상보다 많이 나오는 이유는 사용량 증가뿐 아니라
          <strong>열량환산계수가 겨울에 높아지는 경향</strong>이 있어서입니다.
          또한 보일러 배관 노후로 열효율이 떨어지면 요금이 더 올라갈 수 있습니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="가스요금, 이런 점도 궁금하실 거예요"
        items={[
          { q: '난방비를 줄이는 효과적인 방법은?', a: '실내 적정 온도는 18~20°C로 설정하고, 외출 시에는 끄지 말고 외출 모드(10~15°C)로 두는 게 더 경제적입니다. 창문 단열 필름이나 문풍지를 붙이면 열 손실을 20~30% 줄일 수 있습니다.' },
          { q: '보일러 교체 시기는 언제인가요?', a: '일반적으로 10~15년이 교체 주기입니다. 10년 이상 된 보일러는 열효율이 70% 이하로 떨어질 수 있어, 콘덴싱 보일러로 교체하면 난방비를 15~25% 절감할 수 있습니다.' },
          { q: '가스 고지서의 MJ가 뭔가요?', a: '메가줄(MJ)은 열량 단위입니다. 가스요금은 부피(㎥)가 아닌 실제 발생 열량으로 부과됩니다. 같은 1㎥라도 가스 성분에 따라 열량이 달라지기 때문에, 열량환산계수를 곱해 표준화합니다.' },
        ]}
      />

      <SeoSection title="함께 쓰면 좋은 계산기">
        <p>
          전기요금도 함께 확인하려면 <SeoLink href="/daily/electric">전기요금 계산기</SeoLink>,
          수도요금은 <SeoLink href="/daily/water">수도요금 계산기</SeoLink>를 이용하세요.
          에어컨 전기요금이 궁금하면 <SeoLink href="/daily/aircon">에어컨 전기요금 계산기</SeoLink>도 유용합니다.
        </p>
      </SeoSection>

      <SeoSection title="도시가스 요금은 부피가 아니라 열량으로 계산합니다">
        <p>
          가스 계량기는 사용량을 <strong>㎥(세제곱미터)</strong>로 재지만, 요금은 <strong>MJ(메가줄)</strong> 기준으로 매깁니다.
          같은 1㎥라도 공급되는 가스의 열량이 다를 수 있어서, 이를 보정하는 값이 <strong>열량환산계수</strong>입니다.
        </p>
        <p>
          열량환산계수는 지역과 월에 따라 조금씩 다르며 보통 43 안팎입니다.
          고지서에 그달의 계수가 적혀 있으니, 정확히 계산하려면 고지서 값을 넣어보세요.
        </p>
      </SeoSection>

      <SeoSection title="겨울 가스비가 여름의 10배가 되는 이유">
        <p>
          도시가스는 전기와 달리 <strong>누진제가 없습니다.</strong>
          그런데도 겨울 요금이 폭등하는 것은 순전히 사용량 차이 때문입니다.
        </p>
        <SeoList>
          <li><strong>여름(6~8월)</strong> — 취사만 사용해 월 5㎥ 안팎.</li>
          <li><strong>봄·가을(4~5월, 9~10월)</strong> — 간헐적 난방으로 월 20~30㎥.</li>
          <li><strong>겨울(12~2월)</strong> — 상시 난방으로 월 80~150㎥. 단열이 약한 집은 200㎥를 넘기도 합니다.</li>
        </SeoList>
        <p>
          여름 5㎥와 겨울 100㎥는 20배 차이입니다. 기본요금이 고정이라 요금 차이는 그보다 조금 작지만,
          10배 안팎으로 벌어지는 것이 보통입니다.
          겨울 요금이 갑자기 올랐다면 누진제가 아니라 <strong>사용량 자체가 늘었는지</strong>부터 확인해 보세요.
        </p>
      </SeoSection>

      <SeoSection title="난방비를 줄이는 현실적인 방법">
        <SeoList>
          <li><strong>보일러를 끄지 말고 온도를 낮춰 유지하세요.</strong> 완전히 식은 집을 다시 데우는 데 드는 열량이 낮은 온도로 유지하는 것보다 큽니다. 외출 모드를 활용하는 편이 낫습니다.</li>
          <li><strong>실내 적정 온도는 18~20도입니다.</strong> 1도를 낮추면 난방 에너지가 약 7% 절약되는 것으로 알려져 있습니다.</li>
          <li><strong>온수 온도를 낮추세요.</strong> 온수 설정이 높으면 쓸 때마다 가스를 더 씁니다.</li>
          <li><strong>창문 단열이 가장 효과적입니다.</strong> 열 손실의 상당 부분이 창을 통해 일어납니다. 뽁뽁이와 문풍지는 비용 대비 효과가 큽니다.</li>
          <li><strong>안 쓰는 방의 분배기 밸브를 잠그세요.</strong> 다만 전부 잠그면 보일러에 무리가 가므로 일부는 열어둡니다.</li>
        </SeoList>
        <p>
          다른 공과금도 함께 확인하고 싶다면 <SeoLink href="/daily/electric">전기요금 계산기</SeoLink>와
          <SeoLink href="/daily/water"> 수도요금 계산기</SeoLink>를 이용해 보세요.
          여름 냉방비는 <SeoLink href="/daily/aircon">에어컨 전기요금 계산기</SeoLink>에서 계산할 수 있습니다.
        </p>
      </SeoSection>
      <SeoSource route="/daily/gas" />
    </PageLayout>
  );
}

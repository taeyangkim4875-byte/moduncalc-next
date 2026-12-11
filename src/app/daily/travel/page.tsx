import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoList } from "@/components/SeoContent";
import TravelCalc from "./TravelCalc";
import ShareButtons from '@/components/ShareButtons';
import AffiliateCard from '@/components/AffiliateCard';

export const metadata: Metadata = {
  title: "여행 경비 계산기 - 국내·해외 여행 예산 짜기 (2026)",
  description:
    "항공·숙소·식비·교통·관광까지, 여행 경비가 어디서 새는지. 목적지와 일수, 인원, 스타일을 넣으면 현실적인 예산이 나옵니다.",
  alternates: { canonical: "https://moduncalc.com/daily/travel" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "여행 경비 계산기 - 국내·해외 여행 예산 짜기 (2026)",
    description: "항공·숙소·식비·교통·관광까지, 여행 경비가 어디서 새는지. 목적지와 일수, 인원, 스타일을 넣으면 현실적인 예산이 나옵니다.",
    url: "https://moduncalc.com/daily/travel",
  },
};

export default function Page() {
  return (
    <PageLayout
      eyebrow="생활 계산"
      title="여행 경비 계산기"
      description="목적지, 일수, 인원, 스타일을 선택하면 예상 여행 경비를 자동으로 계산해요."
    >
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '일상', href: '/daily' }, { name: '여행 경비', href: '/daily/travel' }]} />
      <CalculatorJsonLd
        name="여행 경비 계산기"
        description="여행 일수, 인원, 목적지를 선택하면 예상 경비를 자동 계산. 항공, 숙소, 식비, 교통, 관광 비용 포함."
        url="https://moduncalc.com/daily/travel"
      />
      <FaqJsonLd
        items={[
          {
            q: "여행 경비를 줄이는 가장 효과적인 방법은?",
            a: "항공권은 2~3개월 전 예약, 숙소는 에어비앤비나 호스텔 이용, 현지 대중교통 활용이 가장 효과적입니다. 비수기 여행도 30~50% 절약 가능합니다.",
          },
          {
            q: "해외여행 시 환전은 어떻게 하는 게 유리한가요?",
            a: "트래블월렛, 트래블로그 등 여행 카드를 사용하면 환전 수수료를 절약할 수 있습니다. 현지 ATM 인출도 환율이 유리한 경우가 많습니다.",
          },
          {
            q: "여행자 보험은 꼭 가입해야 하나요?",
            a: "해외여행 시 의료비가 매우 비쌀 수 있으므로 여행자 보험 가입을 강력히 권장합니다. 1만 원대부터 가입 가능하며, 신용카드 부가 보험도 확인해 보세요.",
          },
        ]}
      />
      <TravelCalc afterResult={<AffiliateCard route="/daily/travel" />} />
      <ShareButtons title="여행 경비 계산 결과" />

      <SeoSection title="여행 예산, 현실적으로 짜는 법">
        <p>일본 3박 4일 예산 잡을 때 항공+숙소만 계산하고 가면 진짜 큰일 납니다. 현지 교통비, 밥값, 입장료, 쇼핑 이런 거 다 합치면 보통 예상의 1.5배는 나와요. 특히 2026년 엔화가 100엔에 900원대라 일본 물가가 체감상 꽤 올랐습니다.</p>
        <p>숙소는 에어비앤비보다 부킹닷컴 무료 취소 옵션이 편해요. 항공권은 스카이스캐너로 가격 비교하되, 출발 8주 전이 평균적으로 가장 싼 시점이라는 통계가 있습니다. 근데 제주도 같은 국내 여행은 렌트비가 큰 비중을 차지하니까 쏘카나 제주패스 할인도 꼭 확인하세요.</p>
      </SeoSection>

      <SeoSection title="인기 목적지별 현실 예산 (2026 기준)">
        <p>
          <strong>일본 3박 4일</strong>(2인 기준): 항공 40~60만원 + 숙소 30~50만원 + 식비 30~40만원 + 교통비 10~15만원 + 입장료·쇼핑 20~30만원 = <strong>총 130~195만원</strong>.
          엔저 시대가 끝나면서 2026년에는 이전보다 체감 물가가 20% 정도 올랐습니다.
        </p>
        <p>
          <strong>제주 2박 3일</strong>(2인 기준): 항공 10~20만원 + 숙소 15~30만원 + 렌터카 10~15만원 + 식비 15~20만원 + 관광 5~10만원 = <strong>총 55~95만원</strong>.
          렌터카 없으면 교통이 불편하니까 거의 필수예요.
          <strong>태국 4박 5일</strong>(2인 기준): 항공 50~80만원 + 숙소 20~40만원 + 식비 10~20만원 + 교통 5~10만원 = <strong>총 85~150만원</strong>.
          현지 물가가 저렴해서 같은 예산으로 더 여유롭게 다닐 수 있습니다.
        </p>
      </SeoSection>

      <SeoSection title="예산이 새는 곳 — 계산기에 넣기 어려운 비용">
        <p>
          여행 경비가 예상을 넘기는 이유는 계산에서 빠뜨린 <strong>고정비 몇 가지</strong> 때문입니다.
          아래 항목은 2인 3박 4일 기준으로 대략 10만원 안쪽이지만, 빠뜨리면 총액이 눈에 띄게 달라집니다.
        </p>
        <SeoList>
          <li><strong>공항까지 가는 비용</strong> — 공항철도·리무진 왕복 1인 2만원 안팍, 자가용이면 주차비 3박 4일에 4~6만원이 나갑니다.</li>
          <li><strong>통신</strong> — 유심·eSIM은 1인 1만원대부터, 로밍은 하루 요금제로 며칠 쓰면 유심보다 비싸집니다.</li>
          <li><strong>여행자 보험</strong> — 1인 1만원 안팍이 대부분입니다. 미국·유럽처럼 의료비가 비싼 곳일수록 빠뜨리면 안 되는 항목입니다.</li>
          <li><strong>해외 결제 수수료</strong> — 카드사별로 결제액의 1~2%가 붙고, 현지 ATM 인출은 건당 수수료가 따로 붙습니다.</li>
          <li><strong>팁</strong> — 미국은 세전 금액의 15~20%가 관행입니다. 4일 일정이면 식비의 15%를 따로 잡아두는 게 안전합니다.</li>
        </SeoList>
        <p>
          인원이 늘 때 주의할 점도 있습니다. <strong>숙소와 항공은 1/n로 줄지 않습니다.</strong>
          2인 1실과 4인 1실은 단가가 다르고, 4인이면 보통 방이 두 개 필요합니다.
          예를 들어 3박 숙소가 1실 40만원이면 2인은 1인당 20만원이지만, 4인이 2실을 쓰면 1인당 20만원 그대로입니다.
          반면 식비·입장료·교통비는 1/n로 줄어드는 항목입니다. 인원을 바꿔 비교할 때는
          <strong>방 수 단위로 늘어나는 비용</strong>과 <strong>1인당으로 줄어드는 비용</strong>을 나눠서 보셔야 합니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="여행 경비 관련 궁금한 점"
        items={[
          { q: '해외여행 시 현금은 얼마나 가져가야 하나요?', a: '트래블월렛이나 트래블로그 카드로 대부분 해결됩니다. 현금은 비상용으로 10~20만원 정도면 충분해요. 일본 시골 마을이나 야시장은 현금만 받는 곳이 있긴 합니다.' },
          { q: '여행자 보험 안 들면 어떻게 되나요?', a: '해외 병원비가 무섭습니다. 일본에서 골절 치료하면 200~300만원, 미국은 수천만원 나옵니다. 1만원대면 가입되니까 그냥 드세요.' },
          { q: '성수기 피하면 얼마나 아끼나요?', a: '항공권은 30~50%, 숙소는 20~40% 정도 저렴해집니다. 6월 초, 9월 중순이 비수기인데 날씨도 괜찮아서 개인적으로 추천하는 시기예요.' },
          { q: '환전 수수료를 아끼는 방법은?', a: '은행 창구보다 트래블월렛·트래블로그 같은 여행 카드가 환율 우대가 큽니다. 환전 수수료가 0.5~1% 수준이고, 현지 ATM 출금도 가능해요. 공항 환전소는 수수료가 비싸니 피하세요.' },
          { q: '항공권 최저가 시점이 따로 있나요?', a: '통계상 출발 6~8주 전이 평균적으로 가장 저렴합니다. 화요일·수요일 출발이 주말보다 20~30% 싼 경우가 많고, 새벽 비행기도 할인폭이 큽니다.' },
        ]}
      />
    </PageLayout>
  );
}

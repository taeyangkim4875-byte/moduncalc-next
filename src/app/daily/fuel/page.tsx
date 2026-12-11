import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import AdFitBanner from "@/components/AdFitBanner";
import QuickAnswer from "@/components/QuickAnswer";
import NextSteps from "@/components/NextSteps";
import AffiliateCard from "@/components/AffiliateCard";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoFormula, SeoList, SeoLink } from "@/components/SeoContent";
import { SeoBarChart, SeoSampleIO } from "@/components/SeoChart";
import FuelCalc from "./FuelCalc";

export const metadata: Metadata = {
  title: "연비 계산기 - 내 차 실연비·서울→부산 기름값 (2026 유가)",
  description: "주행거리와 주유량만 넣으면 실연비가 나옵니다. 연비 12km/L·1,650원 기준 서울→부산 기름값은 약 55,000원. 월 유류비와 공인연비 차이까지 같이 보세요.",
  alternates: { canonical: "https://moduncalc.com/daily/fuel" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "연비 계산기 - 내 차 실연비·서울→부산 기름값 (2026 유가)",
    description: "주행거리와 주유량만 넣으면 실연비가 나옵니다. 연비 12km/L·1,650원 기준 서울→부산 기름값은 약 55,000원. 월 유류비와 공인연비 차이까지 같이 보세요.",
    url: "https://moduncalc.com/daily/fuel",
  },
};

export default function Page() {
  return (
    <PageLayout
      eyebrow="자동차 · 2026 유가 기준"
      title="자동차 연비 계산기"
      description="주행거리와 주유량으로 실연비를 재고, 서울→부산·왕복·월 주행 유류비를 한 번에 볼 수 있습니다."
      quickAnswer={
        <QuickAnswer
          lead={<>연비 12km/L, 리터당 1,650원 기준으로 <strong>서울→부산 400km는 약 55,000원</strong>입니다. 왕복은 11만원, 월 1,000km는 137,500원입니다.</>}
          rows={[
            { label: '서울 → 부산 400km', value: '약 55,000원' },
            { label: '왕복 800km', value: '약 110,000원' },
            { label: '월 1,000km', value: '약 137,500원' },
            { label: '100km당', value: '13,750원' },
          ]}
          note="고속도로 통행료는 별도입니다. 내 차 연비가 다르면 아래 계산기에 연비만 바꿔 넣으면 바로 다시 나옵니다."
        />
      }
    >
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '일상', href: '/daily' }, { name: '연비', href: '/daily/fuel' }]} />
      <CalculatorJsonLd name="자동차 연비 계산기" description="자동차 연비(km/L) 측정, 주행 거리별 유류비 계산, 차종별 평균 연비 비교." url="https://moduncalc.com/daily/fuel" />
      <FaqJsonLd items={[
        {q:"자동차 연비는 어떻게 계산하나요?",a:"연비(km/L) = 주행 거리(km) ÷ 사용 연료(L)입니다. 주유 후 트립미터를 0으로 초기화하고, 다음 주유 시 주행거리와 주유량을 기록하면 실제 연비를 측정할 수 있습니다."},
        {q:"실제 연비가 공인연비보다 낮은 이유는?",a:"공인연비는 표준 시험실 조건에서 측정됩니다. 실제 도로에서는 에어컨, 급가속, 도심 정체, 오르막길 등으로 공인연비의 70~85% 수준이 나옵니다."},
        {q:"연비를 높이는 방법은?",a:"경제속도(60~80km/h) 유지, 급가속·급제동 자제, 타이어 공기압 적정 유지(월 1회 점검), 불필요한 짐 줄이기, 에어컨 적정 사용이 효과적입니다. 이것만으로 연비가 10~20% 개선됩니다."},
        {q:"서울에서 부산까지 유류비는 얼마인가요?",a:"서울-부산 약 400km 기준, 연비 12km/L 차량에 리터당 1,650원이면 약 55,000원입니다. 고속도로 통행료(약 25,000원)는 별도입니다."},
        {q:"차종별 평균 연비는 어느 정도인가요?",a:"경형 15~18km/L, 준중형 12~14km/L, 중형 세단 10~12km/L, 중형 SUV 9~11km/L 수준입니다. 같은 차종이라도 도심 위주면 공인연비의 70% 안팎까지 떨어집니다."},
      ]} />
      <FuelCalc />
      {/* 제휴 카드 — url 이 빈 문자열이면 아무것도 그리지 않는다(data/affiliateOffers) */}
      <AffiliateCard route="/daily/fuel" />
      <NextSteps route="/daily/fuel" />
      <AdFitBanner slot="middle" />

      <SeoSampleIO
        inputs={[
          { label: '주행 거리', value: '500 km' },
          { label: '주유량', value: '45 L' },
          { label: '유가', value: '1,650원/L' },
        ]}
        outputs={[
          { label: '실연비', value: '11.1 km/L' },
          { label: '100km당 유류비', value: '14,865원' },
          { label: '500km 주유비', value: '74,250원' },
        ]}
        note="만탱 후 트립미터를 0 으로 맞추고 다음 만탱 때 주행거리와 주유량을 넣으면, 계기판 평균 연비보다 정확합니다."
      />

      <SeoBarChart
        title="연비별 100km 유류비"
        caption="유가 1,650원/L 기준. 연비가 8에서 16으로 두 배가 되면 비용은 절반이 됩니다."
        unit="원"
        items={[
          { label: '8 km/L', value: 20625, note: '대형 SUV·구형' },
          { label: '12 km/L', value: 13750, note: '중형 세단', highlight: true },
          { label: '16 km/L', value: 10313, note: '준중형·하이브리드' },
          { label: '20 km/L', value: 8250, note: '경형·하이브리드' },
        ]}
      />

      <SeoSection title="내 차 실연비, 직접 측정하는 법">
        <p>
          공인연비와 실연비는 평균 15~30% 차이납니다. 내 차의 <strong>진짜 연비</strong>를 알아야 유류비 예산을 제대로 잡을 수 있어요.
        </p>
        <SeoFormula>
          <div>실연비(km/L) = 주행 거리(km) ÷ 주유량(L)</div>
          <div>유류비 = 주행 거리 ÷ 연비 × 리터당 기름값</div>
        </SeoFormula>
        <p>
          측정법: 주유소에서 가득 넣고, 트립미터 리셋. 다음 주유 시 주행거리와 넣은 양을 이 계산기에 입력하세요.
          3~4번 반복하면 꽤 정확한 내 차 평균 연비가 나옵니다.
        </p>
      </SeoSection>

      <SeoSection title="전기차를 함께 보고 있다면">
        <p>
          전기차는 연료가 아니라 전기를 쓰므로 단위가 km/L 이 아니라 <strong>km/kWh</strong>입니다.
          계산 구조는 같지만 단가 체계(완속·공용완속·급속)와 겨울철 효율 저하처럼 따로 볼 것이 많아서
          <SeoLink href="/daily/ev">전기차 전비 계산기</SeoLink>로 분리해 두었습니다.
          전비 측정, 100km당 충전비, 내연차 대비 연간 절감액을 그쪽에서 비교할 수 있습니다.
        </p>
        <p>
          보유 비용까지 보려면 <SeoLink href="/daily/cartax">자동차세 계산기</SeoLink>와{' '}
          <SeoLink href="/loan/car">자동차 할부 계산기</SeoLink>를 함께 쓰세요.
        </p>
      </SeoSection>

      <SeoSection title="연비 좋아지는 운전 습관 — 돈 안 드는 절약법">
        <p>
          연비를 높이는 가장 확실한 방법은 운전 습관을 바꾸는 겁니다.
          장비 교체나 연료 첨가제보다 효과가 크고, 비용은 0원이에요.
        </p>
        <SeoList>
          <li><strong>경제속도 유지</strong> — 60~80km/h가 연비 최적 구간. 고속도로에서도 100km/h 이하가 유리</li>
          <li><strong>급가속·급제동 자제</strong> — 급가속 한 번에 연료 10~30% 추가 소비. 앞차 브레이크등 보이면 엔진 브레이크 활용</li>
          <li><strong>공회전 줄이기</strong> — 30초 이상 정차 시 시동 끄기. 재시동 연료는 공회전 7초분에 불과</li>
          <li><strong>타이어 공기압</strong> — 적정 대비 10% 부족하면 연비 3% 하락. 한 달에 한 번 체크</li>
          <li><strong>불필요한 짐 내리기</strong> — 차량 중량 50kg 증가 시 연비 약 2% 감소</li>
        </SeoList>
        <p>
          이 습관만 지켜도 기존 대비 연비가 10~20% 개선됩니다.
          월 유류비 20만원이면 연간 24~48만원을 절약할 수 있는 셈이에요.
        </p>
      </SeoSection>

      <SeoFaq
        title="연비 관련 궁금증"
        items={[
          { q: '연비가 갑자기 나빠졌는데 원인이 뭔가요?', a: '에어컨 과다 사용, 타이어 공기압 부족, 에어필터 오염, 엔진오일 교체 시기 초과가 흔한 원인입니다. 공기압만 체크해도 연비가 3~5% 개선될 수 있어요.' },
          { q: '고속도로가 시내보다 연비가 좋은가요?', a: '일반적으로 그렇습니다. 80~100km/h 정속 주행이 가장 연비가 좋고, 시내 정체 구간은 연비가 30~50% 떨어집니다. 다만 120km/h 이상에서는 공기 저항이 급증해 연비가 다시 나빠져요.' },
          { q: '셀프 주유소가 얼마나 저렴한가요?', a: '일반 주유소 대비 리터당 50~100원 정도 저렴합니다. 월 100L 주유하면 5,000~10,000원 절약. 오피넷(opinet.co.kr)에서 주변 최저가 주유소를 확인할 수 있어요.' },
          { q: '겨울에 연비가 떨어지는 이유는?', a: '찬 엔진이 워밍업되기까지 연료를 더 소비하고, 히터·열선 등 전기 부하도 커집니다. 겨울 연비가 여름보다 10~15% 낮은 건 정상이에요. 실내 주차장 이용하면 워밍업 시간을 줄일 수 있습니다.' },
          { q: 'LPG 차량도 이 계산기로 연비를 계산할 수 있나요?', a: '네, 동일한 공식(주행거리÷주유량)으로 계산됩니다. LPG는 리터당 가격이 휘발유의 약 55~60% 수준이라 유류비가 훨씬 저렴합니다. 다만 연비 자체는 휘발유 대비 10~15% 낮아요.' },
        ]}
      />
    </PageLayout>
  );
}

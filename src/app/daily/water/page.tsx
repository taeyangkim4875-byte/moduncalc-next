import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import QuickAnswer from "@/components/QuickAnswer";
import NextSteps from "@/components/NextSteps";
import AffiliateCard from "@/components/AffiliateCard";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoFormula, SeoList, SeoLink, SeoSource } from "@/components/SeoContent";
import { SeoSampleIO } from "@/components/SeoChart";
import WaterCalc from "./WaterCalc";

export const metadata: Metadata = {
  title: "수도요금 계산기 - 20㎥ 쓰면 얼마? 2026 가정용",
  description: "월 20㎥면 서울 기준 약 30,360원입니다. 사용량만 넣으면 상수도·하수도·물이용부담금을 나눠서 보여드립니다. 1인·4인 가구 평균으로 바로 확인하세요.",
  alternates: { canonical: "https://moduncalc.com/daily/water" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "수도요금 계산기 - 20㎥ 쓰면 얼마? 2026 가정용",
    description: "월 20㎥면 서울 기준 약 30,360원입니다. 사용량만 넣으면 상수도·하수도·물이용부담금을 나눠서 보여드립니다. 1인·4인 가구 평균으로 바로 확인하세요.",
    url: "https://moduncalc.com/daily/water",
  },
};

export default function Page() {
  return (
    <PageLayout
      eyebrow="생활"
      title="수도요금 계산기"
      description="사용량을 고르면 상수도·하수도·물이용부담금이 각각 얼마인지 바로 나옵니다. 1·2·4인 가구 평균 버튼으로도 볼 수 있어요."
      quickAnswer={
        <QuickAnswer
          lead={<>서울 가정용 기준으로 <strong>4인 가구 평균인 20㎥를 쓰면 월 30,360원</strong>입니다. 1인 가구(7㎥)는 9,650원, 5인(26㎥)은 45,540원입니다.</>}
          rows={[
            { label: '1인 7㎥', value: '9,650원' },
            { label: '2인 12㎥', value: '16,360원' },
            { label: '3인 16㎥', value: '23,360원' },
            { label: '4인 20㎥', value: '30,360원' },
          ]}
          note="상수도(기본로+사용료) + 하수도(동일 금액) + 물이용부담금(㎥당 170원)을 합친 금액입니다. 지자체 요금표에 따라 5~20% 차이가 납니다."
        />
      }
    >
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '일상', href: '/daily' }, { name: '수도요금', href: '/daily/water' }]} />
      <CalculatorJsonLd name="수도요금 계산기" description="월 사용량으로 수도요금을 계산하세요. 상수도 + 하수도 + 물이용부담금 포함." url="https://moduncalc.com/daily/water" />
      <FaqJsonLd items={[{q:"수도요금은 지역마다 다른가요?",a:"네, 지방자치단체마다 상수도 및 하수도 요금 체계가 다릅니다. 이 계산기는 서울 기준이며, 지방은 5~20% 차이가 날 수 있습니다."},{q:"4인 가구 평균 수도 사용량은?",a:"4인 가구 기준 월 평균 약 18~22㎥ 정도 사용합니다. 1인당 약 5㎥ 수준입니다."}]} />
      <WaterCalc />
      {/* 제휴 카드 — url 이 빈 문자열이면 아무것도 그리지 않는다(data/affiliateOffers) */}
      <AffiliateCard route="/daily/water" />
      <NextSteps route="/daily/water" />

      <SeoSampleIO
        inputs={[
          { label: '월 사용량', value: '20㎥ (4인 가구 평균)' },
          { label: '수도 구경', value: '15mm (가정용)' },
        ]}
        outputs={[
          { label: '상수도 (기본료+사용료)', value: '13,480원' },
          { label: '하수도 요금', value: '13,480원' },
          { label: '물이용부담금', value: '3,400원' },
          { label: '합계', value: '30,360원' },
        ]}
        note="상수도 1,080원(기본료) + 4,500원(1~10㎥ 450원×10) + 7,900원(11~20㎥ 790원×10) = 13,480원. 하수도는 상수도와 같은 금액이고, 물이용부담금은 ㎥당 170원입니다."
      />

      <SeoSection title="수도요금의 구성">
        <p>수도요금은 단순히 물값만이 아닙니다. 고지서를 뜯어보면 크게 세 항목으로 나뉩니다.</p>
        <SeoList>
          <li><strong>상수도 요금</strong> — 정수장에서 깨끗한 물을 공급하는 비용. 기본료 + 사용량 단가로 구성.</li>
          <li><strong>하수도 요금</strong> — 사용한 물을 하수처리장에서 정화하는 비용. 상수도 사용량과 동일하게 부과.</li>
          <li><strong>물이용부담금</strong> — 수원지 상류 지역의 수질 보전을 위해 부과되는 금액. ㎥당 약 170원.</li>
        </SeoList>
        <SeoFormula>
          <div>상수도 요금 = 기본료 + 구간별 사용료(누진 단가 × 구간 사용량)</div>
          <div>하수도 요금 = 상수도 요금과 동일</div>
          <div>물이용부담금 = 사용량(㎥) × 170원</div>
          <div>총 수도요금 = 상수도 + 하수도 + 물이용부담금</div>
        </SeoFormula>
        <p>
          서울 기준 가정용 수도요금은 <strong>누진제</strong>가 적용됩니다.
          1~30㎥ 구간은 ㎥당 약 360원이지만, 51㎥을 넘으면 ㎥당 약 2,000원 이상으로 뛰어,
          사용량이 많을수록 단가가 급격히 올라갑니다.
        </p>
      </SeoSection>

      <SeoSection title="가구별 평균 수도 사용량">
        <SeoList>
          <li><strong>1인 가구</strong> — 월 5~7㎥</li>
          <li><strong>2인 가구</strong> — 월 10~14㎥</li>
          <li><strong>3인 가구</strong> — 월 14~18㎥</li>
          <li><strong>4인 가구</strong> — 월 18~22㎥</li>
        </SeoList>
        <p>
          위 사용량을 계산기에 넣으면 우리 집 고지서와 비슷한 금액이 나옵니다.
          평균보다 많이 나온다면 누수를 의심해 볼 수 있습니다.
          수도 계량기를 모든 수도꼭지를 잠근 상태에서 확인해,
          바늘이 돌아간다면 배관 누수일 가능성이 높습니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="수도요금, 이런 점도 궁금하실 거예요"
        items={[
          { q: '수도요금 고지서의 사용량과 실제 사용량이 다른 이유는?', a: '수도 계량기는 2개월 단위로 검침하는 지역이 많습니다. 고지서 금액은 검침 기간 사용량을 월 단위로 환산한 금액이므로, 실제 사용 패턴과 차이가 있을 수 있습니다.' },
          { q: '수도요금을 줄이는 방법이 있나요?', a: '절수형 샤워헤드 교체(최대 40% 절감), 변기 절수 부속 설치, 세탁기 모아빨기가 효과적입니다. 양치질 시 컵 사용만으로도 월 1~2㎥을 절약할 수 있습니다.' },
          { q: '서울과 지방의 수도요금 차이가 큰가요?', a: '지자체마다 5~20% 정도 차이가 납니다. 대체로 대도시가 저렴한 편이고, 상수도 인프라가 부족한 지역은 단가가 높을 수 있습니다. 정확한 요금은 관할 수도사업소에서 확인하세요.' },
        ]}
      />

      <SeoSection title="요금이 갑자기 늘었을 때 확인하는 순서">
        <p>
          평소의 두 배가 나오는 고지서를 받았다면, 먼저 <strong>사용량이 실제로 늘었는지</strong> 봐야 합니다.
          사람이 늘었거나 계절이 바뀌었으면 자연스러운 증가이고, 아니면 누수일 가능성이 큽니다.
        </p>
        <SeoList>
          <li><strong>계량기 확인</strong> — 집 안 모든 수도를 잠그고 계량기의 작은 눈금이 움직이는지 봅니다. 움직이면 어딘가에서 물이 새고 있습니다.</li>
          <li><strong>변기 물탱크</strong> — 누수 원인의 상당수를 차지합니다. 통에 색소를 한 방울 떨어뜨려 두고 기다렸을 때 물이 물리는 색으로 바뀌었다면 누수입니다.</li>
          <li><strong>보일러·배관</strong> — 바닥난방 배관이나 보일러 연결부 누수는 눈에 보이지 않는 경우가 많습니다. 천장·벽지에 물자국이 있는지 함께 보세요.</li>
          <li><strong>세탁기·정수기</strong> — 급수 호스나 필터 교체 주기를 넘긴 기기는 물을 계속 버리기도 합니다.</li>
        </SeoList>
        <p>
          누수가 확인되면 <strong>수리 후 관할 수도사업소에 요금 조정을 신청</strong>할 수 있습니다. 누수 사실을 확인한 날을 기준으로
          일정 기간의 요금을 평소 사용량 기준으로 다시 계산해 주는 제도이며, 지자체마다 허용 횟수와 기준이 다릅니다.
          고지서를 받은 뒤 오래 지나면 신청이 어려우니, 발견한 즉시 수리하고 신청하세요.
        </p>
      </SeoSection>

      <SeoSection title="함께 쓰면 좋은 계산기">
        <p>
          전기요금이 궁금하면 <SeoLink href="/daily/electric">전기요금 계산기</SeoLink>,
          난방비가 걱정되면 <SeoLink href="/daily/gas">도시가스 요금 계산기</SeoLink>를 이용하세요.
          여름 에어컨 전기요금은 <SeoLink href="/daily/aircon">에어컨 전기요금 계산기</SeoLink>에서 따로 계산할 수 있습니다.
        </p>
      </SeoSection>

      <SeoSource
        route="/daily/water"
        disclaimer="서울시 가정용 요금표를 기준으로 한 추정치입니다. 지자체마다 조례로 정한 요금이 달라 5~20% 차이가 날 수 있으므로, 실제 고지액은 관할 수도사업소에서 확인하세요."
      />
    </PageLayout>
  );
}

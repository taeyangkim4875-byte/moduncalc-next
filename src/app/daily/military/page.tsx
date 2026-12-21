import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoFormula, SeoList, SeoLink } from "@/components/SeoContent";
import MilitaryCalc from "./MilitaryCalc";
import AffiliateCard from '@/components/AffiliateCard';
import ShareButtons from '@/components/ShareButtons';

export const metadata: Metadata = {
  title: "전역일 계산기 - 육군·해군·공군·해병대·사회복무 (2026)",
  description: "입대일만 넣으면 전역일이 나옵니다. 육군·해군·공군·해병대·사회복무 복무기간을 반영하고, 남은 복무일과 전역 후 챙길 것도 알려드립니다.",
  alternates: { canonical: "https://moduncalc.com/daily/military" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "전역일 계산기 - 육군·해군·공군·해병대·사회복무 (2026)",
    description: "입대일만 넣으면 전역일이 나옵니다. 육군·해군·공군·해병대·사회복무 복무기간을 반영하고, 남은 복무일과 전역 후 챙길 것도 알려드립니다.",
    url: "https://moduncalc.com/daily/military",
  },
};

export default function Page() {
  return (
    <PageLayout eyebrow="병무청 기준" title="전역일 계산기" description="입대일과 군별을 선택하면 전역일을 알려드려요.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '일상', href: '/daily' }, { name: '전역일', href: '/daily/military' }]} />
      <CalculatorJsonLd name="전역일 계산기" description="입대일만 입력하면 전역일과 남은 복무일수를 자동 계산. 군별 복무기간 반영." url="https://moduncalc.com/daily/military" />
      <FaqJsonLd items={[{q:"전역일은 정확한가요?",a:"입대일 기준 군별 복무기간으로 계산합니다. 실제로는 훈련소 입소일 등에 따라 1~2일 차이가 날 수 있습니다."},{q:"복무 단축이 적용되나요?",a:"현재 기준 복무기간으로 계산하며, 추가 단축 제도는 별도 반영하지 않습니다."}]} />
      <MilitaryCalc afterResult={<AffiliateCard route="/daily/military" />} />
      <ShareButtons title="전역일 계산 결과" />

      <SeoSection title="군별 복무기간 기준 (2026년)">
        <p>현행 병역법 기준 의무복무 기간은 다음과 같습니다.</p>
        <SeoList>
          <li><strong>육군 / 해병대</strong> — 18개월</li>
          <li><strong>해군</strong> — 20개월</li>
          <li><strong>공군</strong> — 21개월</li>
          <li><strong>사회복무요원</strong> — 21개월</li>
          <li><strong>대체복무요원</strong> — 36개월</li>
          <li><strong>의경 / 해양의무경찰</strong> — 18개월 (2023년 폐지, 기존 복무자 해당)</li>
        </SeoList>
        <p>
          전역일은 <strong>입대일을 복무 1일째로 세어</strong> 계산합니다. 병역법상 복무기간은
          <strong>입영한 날부터 기산</strong>하기 때문입니다. 그래서 2026년 1월 2일 육군 입대라면
          18개월이 지난 2027년 7월 2일이 아니라 <strong>그 전날인 2027년 7월 1일</strong>이 전역일입니다.
          하루 차이로 헷갈리는 지점이 여기입니다.
        </p>
      </SeoSection>

      <SeoSection title="전역일 계산 방식">
        <SeoFormula>
          <div>전역일 = 입대일 + 복무개월 수 − 1일</div>
          <div>남은 일수 = 전역일 − 오늘 날짜</div>
          <div>복무 진행률 = (입대 후 경과일 ÷ 전체 복무일) × 100</div>
        </SeoFormula>
        <p>
          병무청 기준으로 복무기간은 <strong>월 단위</strong>로 계산합니다.
          1월 15일 입대에 18개월 복무면 7월 14일 전역이며,
          월말 입대(1월 31일)의 경우 해당 월에 31일이 없으면 그 달의 마지막 날로 계산합니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="전역일 계산, 이런 점도 궁금하실 거예요"
        items={[
          { q: '훈련소 입소일과 자대 배치일 중 어느 걸 넣어야 하나요?', a: '입대일(훈련소 입소일)을 넣으세요. 복무기간은 훈련소 입소일부터 시작됩니다. 자대 배치일은 복무기간에 영향을 주지 않습니다.' },
          { q: '휴가를 많이 쓰면 전역일이 밀리나요?', a: '정상 휴가(연가, 포상휴가 등)는 복무기간에 포함되므로 전역일에 영향이 없습니다. 다만 탈영이나 영창 등 복무이탈 기간은 복무기간에서 제외되어 전역일이 늦어질 수 있습니다.' },
          { q: '군 복무 중 복무기간이 변경되면 어떻게 되나요?', a: '복무기간 변경 법률이 시행되면 시행일 기준 복무 중인 장병에게도 적용됩니다. 과거 복무기간 단축 시에도 이미 복무 중인 병사들에게 소급 적용된 사례가 있습니다.' },
          { q: '말년 휴가(잔여 연가)는 전역일 전에 쓸 수 있나요?', a: '네, 전역 전 남은 연가를 몰아서 사용하는 것이 가능합니다. 부대 사정에 따라 다르지만, 보통 전역 2~4주 전부터 잔여 연가를 소진합니다. 실질적인 마지막 출근일은 전역일보다 앞당겨집니다.' },
        ]}
      />

      <SeoSection title="전역일을 알면 미리 챙길 수 있는 것들">
        <SeoList>
          <li><strong>말년 휴가</strong> — 남은 연가를 전역 직전에 붙여 쓰는 경우가 많아, 실제 부대를 떠나는 날은 전역일보다 앞당겨지기도 합니다. 다만 법적 전역일은 그대로입니다.</li>
          <li><strong>예비군</strong> — 전역한 다음 해부터 1~4년차 동원훈련, 5~6년차 향방작계훈련을 받습니다. 8년차까지 예비역으로 편성됩니다.</li>
          <li><strong>복학</strong> — 전역일이 학기 중간이면 그 학기는 복학이 어려울 수 있습니다. 대학마다 복학 신청 기간이 정해져 있으니 전역일을 알고 미리 확인하세요.</li>
          <li><strong>호봉·경력 인정</strong> — 공무원 등 일부 직종에서는 군 복무기간을 경력으로 인정받습니다. 입사 시 경력 산정의 근거가 되므로 전역증을 보관해 두세요.</li>
        </SeoList>
      </SeoSection>

      <SeoSection title="전역일이 하루씩 어긋나는 이유">
        <p>
          병역법은 복무기간을 <strong>입영한 날부터 기산</strong>한다고 정합니다. 입영일이 복무 1일째라는 뜻이라,
          18개월 복무는 &lsquo;18개월 뒤 같은 날&rsquo;이 아니라 <strong>그 하루 전날</strong>에 끝납니다.
          계산기 결과와 병무청 안내가 하루 차이 나는 경우는 대부분 이 규칙을 서로 다르게 적용했기 때문입니다.
        </p>
        <SeoFormula>
          <div>2026-03-02 육군 입대 → 2027-09-02 − 1일 = 2027-09-01 전역</div>
          <div>2026-03-02 공군 입대 → 2027-12-02 − 1일 = 2027-12-01 전역</div>
          <div>2026-08-31 육군 입대 → 2028-02-31 보정 후 2028-02-29 − 1일 = 2028-02-28</div>
        </SeoFormula>
        <p>
          입영일이 월말이면 그 달에 같은 날짜가 없는 경우가 생깁니다. 이때는 <strong>해당 월의 마지막 날로
          보정한 뒤</strong> 하루를 빼야 합니다. 위 세 번째 예시처럼 8월 31일 입대에 18개월 복무라면
          대상 월이 2월이고, 그해가 윤년이라 2월 29일까지 있으니 전역일은 2월 28일이 됩니다.
        </p>
        <p>
          한 가지 더 확인할 것이 있습니다. <strong>입영통지서에 적힌 날짜와 실제 입소일이 다른 경우</strong>가
          있습니다. 입소 당일 야간 이동으로 자정을 넘기거나 단체 입영 절차가 늦어지면 행정 기준일이 하루 밀리기도 합니다.
          계산 결과와 부대에서 안내한 전역일이 다르면 <strong>부대 행정반이나 병무청 민원포털의 본인 복무 조회</strong>가 기준입니다.
          이 계산기는 입대일과 군별 복무기간만 반영하고, 개인별 징계·복무이탈 기간은 반영하지 않습니다.
        </p>
      </SeoSection>

      <SeoSection title="함께 쓰면 좋은 계산기">
        <p>
          전역 후 취업을 준비한다면 <SeoLink href="/salary">연봉 실수령액 계산기</SeoLink>로 희망 연봉의 실수령액을 확인해 보고,
          전역일까지 남은 날짜는 <SeoLink href="/daily/dday">D-day 계산기</SeoLink>로 관리할 수 있습니다.
          만 나이 기준이 헷갈릴 때는 <SeoLink href="/daily/age">나이 계산기</SeoLink>를 이용하세요.
        </p>
      </SeoSection>
    </PageLayout>
  );
}

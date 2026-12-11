import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoList, SeoLink, SeoSource } from "@/components/SeoContent";
import ParentalCalc from "./ParentalCalc";
import AffiliateCard from '@/components/AffiliateCard';
export const metadata: Metadata = { title: "육아휴직 급여 계산기 - 6+6 부모육아휴직제 반영", description: "육아휴직 동안 월급이 얼마나 들어오는지, 2026년 상한 250만원과 6+6 부모육아휴직제(최대 450만원)를 반영해 기간별로 계산합니다.", alternates: { canonical: "https://moduncalc.com/salary/parental" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "육아휴직 급여 계산기 - 6+6 부모육아휴직제 반영",
    description: "육아휴직 동안 월급이 얼마나 들어오는지, 2026년 상한 250만원과 6+6 부모육아휴직제(최대 450만원)를 반영해 기간별로 계산합니다.",
    url: "https://moduncalc.com/salary/parental",
  },};
export default function Page() { return (<PageLayout eyebrow="2026 육아휴직 기준" title="육아휴직 급여 계산기" description="월 급여와 휴직 기간으로 예상 급여를 계산해 드려요.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '연봉', href: '/salary' }, { name: '육아휴직', href: '/salary/parental' }]} /><CalculatorJsonLd name="육아휴직 급여 계산기" description="2026년 육아휴직 급여를 계산. 6+6 부모육아휴직제, 통상임금 기준." url="https://moduncalc.com/salary/parental" /><FaqJsonLd items={[{q:"6+6 부모육아휴직제란?",a:"부모 모두 육아휴직 사용 시 처음 6개월간 통상임금 100%(상한 월 450만원)를 지급하는 제도입니다."},{q:"사후지급금이 없어졌나요?",a:"2025년부터 사후지급금(25%) 제도가 폐지되어 매월 전액 수령합니다."},{q:"최대 몇 개월까지 가능한가요?",a:"기본은 자녀 1명당 부모 각각 1년(12개월)이며, 2025년 2월부터 부모가 각각 3개월 이상 사용한 경우 1년 6개월(18개월)까지 늘어납니다. 한부모와 중증 장애아동 부모는 조건 없이 1년 6개월을 쓸 수 있습니다."}]} /><ParentalCalc afterResult={<AffiliateCard route="/salary/parental" />} />

      <SeoSection title="육아휴직 급여, 생각보다 계산이 복잡하더라">
        <p>
          둘째 낳고 육아휴직 신청하면서 처음 알았는데, 급여가 매월 같은 금액이 아닙니다.
          처음 3개월은 통상임금의 80%(상한 150만원), 나머지 기간은 통상임금의 50%(상한 120만원)가 기본이에요.
          근데 6+6 부모육아휴직제를 쓰면 완전히 달라집니다.
        </p>
        <p>
          부부가 같은 자녀에 대해 육아휴직을 사용하면 처음 6개월간 통상임금 100%를 받을 수 있어요.
          상한액은 1개월차 200만원에서 6개월차 450만원까지 단계적으로 올라갑니다.
          솔직히 통상임금이 300만원 넘는 분은 상한에 걸려서 100% 다 못 받는 경우가 많긴 해요.
        </p>
        <p>
          2025년부터 사후지급금 제도가 폐지된 건 진짜 큰 변화입니다.
          예전에는 급여의 25%를 복직 후 6개월 뒤에 줬는데, 이제 매월 전액 바로 받아요.
          육아휴직 중에 생활비가 빠듯해서 대출까지 받았다는 사람 주변에 꽤 있었거든요.
        </p>
      </SeoSection>

      <SeoSection title="연봉 4,000만원이면 육아휴직 급여가 얼마나 될까">
        <p>통상임금 월 333만원(연봉 4,000만원 기준) 기준으로 시뮬레이션해보겠습니다.</p>
        <SeoList>
          <li><strong>일반 육아휴직</strong> — 1~3개월: 월 150만원(상한), 4~12개월: 월 120만원(상한). 12개월 합산 약 1,530만원</li>
          <li><strong>6+6 부모육아휴직 (부부 모두 사용)</strong> — 1개월차: 200만원, 2개월차: 250만원, 3개월차: 300만원, 4개월차: 333만원(통상임금 100%), 5개월차: 333만원, 6개월차: 333만원. 6개월 합산 약 1,749만원</li>
        </SeoList>
        <p>6+6를 쓰면 같은 6개월 기준으로 일반 육아휴직(810만원)보다 2배 넘게 받습니다. 아빠 육아휴직 사용률이 2024년 25%에서 2025년 28%로 올라간 건 이 제도 덕분이에요. 근데 아직도 직장 분위기 때문에 신청을 망설이는 아빠들이 많습니다.</p>
        <p>복직 후 불이익은 남녀고용평등법 제19조에서 명확히 금지하고 있어요. 육아휴직을 이유로 해고, 불리한 처우를 하면 3년 이하의 징역 또는 3,000만원 이하의 벌금입니다. 퇴직금 산정 시에도 육아휴직 기간은 근속 기간에 포함되니까 <SeoLink href="/salary/severance">퇴직금 계산기</SeoLink>에서 확인해 보세요.</p>
      </SeoSection>

      <SeoFaq
        title="육아휴직 급여 실무 Q&A"
        items={[
          { q: '6+6 부모육아휴직제, 아빠가 먼저 써도 되나요?', a: '네. 엄마·아빠 순서 상관없이 부모 모두 같은 자녀에 대해 육아휴직을 사용하면 6+6 혜택이 적용됩니다. 동시에 쓸 필요도 없어요.' },
          { q: '통상임금에 상여금도 포함되나요?', a: '정기적·일률적으로 지급되는 상여금은 통상임금에 포함됩니다. 명절 상여도 매년 고정 지급이면 포함될 수 있으니 회사 취업규칙을 확인하세요.' },
          { q: '육아휴직 중에 다른 일을 해도 되나요?', a: '원칙적으로 취업은 금지입니다. 적발되면 급여가 중단되고 환수될 수 있어요. 다만 주 15시간 미만의 단시간 근로는 사업주 동의 하에 가능합니다.' },
          { q: '1년 넘게 육아휴직을 쓸 수 있나요?', a: '네. 2025년 2월부터 부모가 각각 3개월 이상 육아휴직을 사용하면 각자 1년 6개월(18개월)까지 쓸 수 있습니다. 한부모와 중증 장애아동 부모는 조건 없이 1년 6개월이 적용돼요. 분할 횟수도 2회에서 3회로 늘어 최대 4번에 나눠 쓸 수 있습니다. 자녀가 2명이면 각 자녀에 대해 별도로 사용할 수 있어요.' },
          { q: '배우자가 전업주부인데 6+6 사용할 수 있나요?', a: '안 됩니다. 6+6 부모육아휴직제는 부모 둘 다 고용보험에 가입된 근로자여야 해요. 배우자가 자영업자거나 미취업 상태면 일반 육아휴직만 가능합니다.' },
          { q: '육아휴직 급여에 세금이 붙나요?', a: '비과세입니다. 소득세, 4대보험료가 부과되지 않아요. 그래서 세전 월급 대비 실질적인 체감 차이는 생각보다 크지 않을 수 있습니다.' },
        ]}
      />
      <SeoSource route="/salary/parental" />
    </PageLayout>
  );
}

import type { Metadata } from 'next';
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from '@/components/PageLayout';
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoFormula, SeoList, SeoLink, SeoSource } from '@/components/SeoContent';
import SeriesLinks from "@/components/SeriesLinks";
import { SeoBarChart, SeoSampleIO } from "@/components/SeoChart";
import MinWageCalculator from './MinWageCalculator';
import AffiliateCard from '@/components/AffiliateCard';

export const metadata: Metadata = {
  title: '최저시급 계산기 - 2027 시급 10,700원 확정 · 2026 시급 10,320원',
  description: '2027년 최저시급은 10,700원, 2026년은 10,320원입니다. 시급을 넣으면 주휴수당 포함 월급과 연봉, 수습 감액까지 계산해 드립니다.',
  alternates: { canonical: "https://moduncalc.com/salary/minimum" },
  openGraph: { ...KO_OPEN_GRAPH, title: "최저시급 계산기 - 2027년 10,700원 확정 · 2026년 10,320원", description: "2027년 최저시급은 10,700원, 2026년은 10,320원입니다. 시급을 넣으면 주휴수당 포함 월급과 연봉, 수습 감액까지 계산해 드립니다.", url: "https://moduncalc.com/salary/minimum" },
};

export default function MinWagePage() {
  return (
    <PageLayout
      eyebrow="최저시급 계산기"
      title="2026 최저시급 · 주휴수당"
      description="시급과 근무 조건을 입력하면 월 예상 급여와 주휴수당을 계산해 드려요."
    >
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '연봉', href: '/salary' }, { name: '최저시급', href: '/salary/minimum' }]} />
      <CalculatorJsonLd name="최저시급 계산기" description="2026년 최저시급 기준 월급과 주휴수당을 계산하세요." url="https://moduncalc.com/salary/minimum" />
      <FaqJsonLd items={[{q:"2027년 최저시급은 얼마인가요?",a:"2027년 최저시급은 10,700원으로 확정되었습니다. 2026년(10,320원) 대비 380원(3.7%) 인상. 주 40시간 기준 월급은 약 2,236,300원이며, 2027년 1월 1일부터 적용됩니다."},{q:"2026년 최저시급은 얼마인가요?",a:"2026년 최저시급은 10,320원입니다. 주 40시간(월 209시간) 근무 시 월급은 약 2,156,880원입니다."},{q:"주휴수당 포함 시급은 얼마인가요?",a:"2026년 기준 주휴수당을 포함하면 실질 시급은 약 12,384원입니다. 2027년은 약 12,840원입니다."},{q:"수습기간에도 최저임금을 받나요?",a:"1년 이상 근로계약 시 수습 3개월간 최저임금의 90%까지 감액 가능합니다. 2026년 기준 9,288원, 2027년 기준 9,630원."},{q:"최저임금 위반 시 처벌은?",a:"최저임금법 위반 시 3년 이하 징역 또는 2,000만원 이하 벌금에 처해질 수 있습니다."}]} />
      <MinWageCalculator afterResult={<AffiliateCard route="/salary/minimum" />} />
      <SeriesLinks route="/salary/minimum" />

      <SeoSampleIO
        inputs={[
          { label: '시급', value: '10,320원 (2026 최저)' },
          { label: '주 근무시간', value: '40시간' },
        ]}
        outputs={[
          { label: '월 환산 시간', value: '209시간' },
          { label: '월급 (주휴 포함)', value: '2,156,880원' },
          { label: '연봉 환산', value: '25,882,560원' },
        ]}
        note="209시간은 주 40시간 근무에 주휴시간을 더해 월로 환산한 법정 기준 시간입니다."
      />

      <SeoBarChart
        title="최저시급 추이"
        caption="2027년분은 2026년 7월 14일 의결·2027년 1월 1일 시행으로 확정된 금액입니다."
        unit="원"
        items={[
          { label: '2025년', value: 10030 },
          { label: '2026년', value: 10320, highlight: true },
          { label: '2027년 (확정)', value: 10700, note: '월 209시간 = 2,236,300원' },
        ]}
      />

      <SeoSection title="2026·2027년 최저시급 기준">
        <p>
          최저임금은 최저임금위원회 심의를 거쳐 매년 8월에 다음 해 금액이 고시되고, 이듬해 1월 1일부터
          적용됩니다. 업종·지역·고용형태와 관계없이 <strong>모든 사업장의 모든 근로자</strong>에게 동일하게 적용되며,
          아르바이트·계약직·외국인 근로자도 예외가 아닙니다.
        </p>
        <SeoList>
          <li><strong>2026년 최저시급 10,320원</strong> — 주 40시간(월 209시간) 기준 월급 약 2,156,880원, 연봉 약 2,588만원.</li>
          <li><strong>2027년 최저시급 10,700원</strong> — 2026년 대비 380원(약 3.7%) 인상, 월급 약 2,236,300원.</li>
          <li><strong>주휴수당 포함 실질 시급</strong> — 2026년 약 12,384원, 2027년 약 12,840원.</li>
          <li><strong>수습기간 감액</strong> — 1년 이상 근로계약 시 3개월간 90% 적용(2026년 9,288원, 2027년 9,630원).</li>
        </SeoList>
      </SeoSection>

      <SeoSection title="주휴수당과 월급 환산 공식">
        <p>
          월급이 209시간 기준으로 계산되는 이유는 <strong>주휴시간이 포함되기 때문</strong>입니다.
          근로기준법 제55조에 따라 1주 소정근로시간이 15시간 이상이고 소정근로일을 개근하면
          하루치 유급휴일(주휴수당)이 발생합니다.
        </p>
        <SeoFormula>
          <div>① 주당 유급시간 = 소정근로 40시간 + 주휴 8시간 = 48시간</div>
          <div>② 월 소정근로시간 = 48시간 × 4.345주 ≒ 209시간</div>
          <div>③ 월급 = 시급 × 209시간</div>
          <div>④ 주휴 포함 실질 시급 = 시급 × 48 ÷ 40 = 시급 × 1.2</div>
        </SeoFormula>
        <p>
          주 20시간처럼 단시간 근무라면 주휴시간도 비례해서 줄어듭니다.
          예를 들어 주 20시간 근무자는 주휴 4시간이 붙어 주당 24시간분의 급여를 받습니다.
          계산 근거와 사례별 예시는 <SeoLink href="/guide/minimum-wage">2026 최저시급 완전 정리</SeoLink>에
          더 자세히 정리해 두었습니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="최저시급, 이런 점도 확인하세요"
        items={[
          { q: '주 15시간 미만으로 일하면 주휴수당을 못 받나요?', a: '네, 1주 소정근로시간이 15시간 미만인 초단시간 근로자는 주휴수당 지급 대상이 아닙니다. 다만 여러 주의 근로시간이 들쭉날쭉하다면 4주를 평균해 주당 15시간 이상인지로 판단합니다. 사업주가 주휴수당을 피하려고 근로시간을 인위적으로 쪼개는 경우도 있으니 근로계약서의 소정근로시간을 꼭 확인하세요.' },
          { q: '식대나 상여금도 최저임금에 포함되나요?', a: '2024년부터 정기상여금과 복리후생비는 전액 최저임금 산입 범위에 포함됩니다. 다만 매월 1회 이상 정기적으로 지급되는 것이어야 하며, 명절 상여처럼 부정기적으로 지급되는 금액이나 연장·야간·휴일근로 가산수당은 산입되지 않습니다.' },
          { q: '수습이라고 해서 무조건 90%를 적용할 수 있나요?', a: '아닙니다. 근로계약 기간이 1년 이상일 때만 수습 시작일부터 3개월간 90% 감액이 가능합니다. 1년 미만 계약직은 감액할 수 없고, 고용노동부장관이 고시한 단순노무직(청소·경비·주유원·배달원 등)은 계약 기간과 무관하게 처음부터 100%를 지급해야 합니다.' },
          { q: '최저임금보다 적게 받았다면 어떻게 해야 하나요?', a: '최저임금에 미달하는 근로계약은 그 부분이 무효가 되고 최저임금액으로 정한 것으로 봅니다. 즉 차액을 소급해서 청구할 수 있습니다. 고용노동부 고객상담센터(국번 없이 1350) 또는 노동포털에서 임금체불 진정을 접수할 수 있으며, 사용자는 3년 이하 징역 또는 2,000만원 이하 벌금에 처해질 수 있습니다.' },
        ]}
      />

      <SeoSection title="함께 보면 좋은 계산기">
        <p>
          시급 기준 월급을 확인했다면, 4대보험과 소득세를 뗀 뒤 실제로 통장에 꽂히는 금액도 함께 보는 편이 좋습니다.{' '}
          <SeoLink href="/salary">연봉 실수령액 계산기</SeoLink>에서 세후 금액을 확인할 수 있고,
          1년 이상 근무 중이라면 <SeoLink href="/salary/annual">연차 계산기</SeoLink>로 발생 연차를,
          퇴사를 앞두고 있다면 <SeoLink href="/salary/severance">퇴직금 계산기</SeoLink>로 예상 퇴직금을 확인해 보세요.
        </p>
      </SeoSection>

      <SeoSource
        route="/salary/minimum"
        disclaimer="최저임금은 업종·지역 구분 없이 모든 사업장에 적용되지만, 실제 지급액은 소정근로시간·수습 감액·가산수당에 따라 달라집니다. 최저임금 미달이 의심되면 고용노동부 고객상담센터(1350)에 상담하세요."
      />
    </PageLayout>
  );
}

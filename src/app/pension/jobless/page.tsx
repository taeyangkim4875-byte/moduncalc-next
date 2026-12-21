import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoLink, SeoSource } from "@/components/SeoContent";
import SeriesLinks from "@/components/SeriesLinks";
import { SeoBarChart } from "@/components/SeoChart";
import JoblessCalculator from "./JoblessCalculator";
import AffiliateCard from '@/components/AffiliateCard';

export const metadata: Metadata = {
  title: "2026 실업급여 계산기 - 구직급여 예상 수령액",
  description: "퇴사하면 실업급여를 얼마나, 몇 개월 받을 수 있을까요? 나이와 근무기간, 월급으로 예상 수령액을 계산합니다. 2026년 상한·하한을 반영합니다.",
  alternates: { canonical: "https://moduncalc.com/pension/jobless" },
  openGraph: { ...KO_OPEN_GRAPH, title: "2026 실업급여 계산기 - 구직급여 예상 수령액 조회", description: "퇴사하면 실업급여를 얼마나, 몇 개월 받을 수 있을까요? 나이와 근무기간, 월급으로 예상 수령액을 계산합니다. 2026년 상한·하한을 반영합니다.", url: "https://moduncalc.com/pension/jobless" },
};

export default function Page() {
  return (
    <PageLayout eyebrow="2026 고용보험 기준" title="실업급여 계산기" description="퇴사 후 받을 구직급여 1일액과 총 지급액을 미리 계산해 드려요.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '연금', href: '/pension' }, { name: '실업급여', href: '/pension/jobless' }]} />
      <CalculatorJsonLd name="실업급여 계산기" description="2026년 기준 실업급여(구직급여) 1일액, 소정급여일수, 총 수령액을 계산하세요." url="https://moduncalc.com/pension/jobless" />
      <FaqJsonLd items={[{q:"자발적 퇴사도 실업급여를 받을 수 있나요?",a:"원칙적으로 불가하지만, 임금체불·직장 내 괴롭힘·통근 곤란 등 정당한 사유가 있으면 수급 가능합니다."},{q:"실업급여는 얼마나 오래 받을 수 있나요?",a:"나이와 고용보험 가입기간에 따라 120~270일입니다."},{q:"실업급여 신청은 어디서 하나요?",a:"거주지 관할 고용센터에 방문하거나, 고용24 온라인으로 신청할 수 있습니다."}]} />
      <JoblessCalculator afterResult={<AffiliateCard route="/pension/jobless" />} />
      <SeriesLinks route="/pension/jobless" />

      <SeoBarChart
        title="구직급여 1일 지급액 상·하한 (2026)"
        caption="평균임금의 60%가 기본이고, 그 값이 상한을 넘거나 하한에 못 미치면 상·하한이 적용됩니다."
        unit="원"
        items={[
          { label: '1일 상한액', value: 68100, highlight: true },
          { label: '1일 하한액', value: 66048, note: '최저시급 × 8시간 × 80%' },
        ]}
      />

      <SeoSection title="실업급여, 받기 전에 이것만은 알아두세요">
        <p>
          회사를 나오고 나서야 실업급여 조건을 찾아보는 사람이 대부분인데, 사실 퇴사 전에 확인해야 할 게 있습니다.
          가장 중요한 건 피보험단위기간 180일인데, 이게 단순히 6개월 근무가 아니에요.
          주말·공휴일·유급휴일을 포함해서 실제 보수 지급 기준일 180일을 채워야 합니다.
        </p>
        <p>
          자발적 퇴사는 원칙적으로 실업급여 대상이 아닙니다.
          근데 임금체불, 최저임금 미달, 직장 내 괴롭힘, 통근 시간 3시간 이상 같은 정당한 사유가 있으면
          자발적 퇴사도 수급 가능해요. 이직확인서에 퇴사 사유가 어떻게 적히느냐가 핵심입니다.
        </p>
        <p>
          2026년 기준 실업급여 1일 상한액은 68,100원이고, 하한액은 최저임금의 80%인 66,048원입니다.
          사실상 대부분의 사람이 하한액과 상한액 사이에서 받게 되는 구조예요.
          수급 기간은 나이와 가입기간에 따라 120일에서 최대 270일까지 차이가 납니다.
        </p>
      </SeoSection>

      <SeoSection title="나이·월급별 예상 수령액">
        <p>
          이 페이지 계산기에 나이·퇴사 전 월 평균임금·고용보험 가입기간을 그대로 넣어 나온 결과입니다.
          계산기는 평균임금을 <strong>월급 ÷ 30.4일</strong>로 추정하고, 여기에 60%를 곱한 뒤 상·하한을 적용합니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">나이 · 월급 · 가입기간</th>
                <th className="text-right p-2 font-bold">1일 평균임금</th>
                <th className="text-right p-2 font-bold">1일 지급액</th>
                <th className="text-right p-2 font-bold">소정급여일수</th>
                <th className="text-right p-2 font-bold">총 수령액</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">35세 · 300만원 · 2년<br /><span className="text-[12px] text-[var(--sub)]">하한 적용</span></td>
                <td className="p-2 text-right">98,684원</td>
                <td className="p-2 text-right">66,048원</td>
                <td className="p-2 text-right">150일</td>
                <td className="p-2 text-right font-bold">9,907,200원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">52세 · 500만원 · 7년<br /><span className="text-[12px] text-[var(--sub)]">상한 적용</span></td>
                <td className="p-2 text-right">164,474원</td>
                <td className="p-2 text-right">68,100원</td>
                <td className="p-2 text-right">240일</td>
                <td className="p-2 text-right font-bold">16,344,000원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">28세 · 200만원 · 1년 미만<br /><span className="text-[12px] text-[var(--sub)]">하한 적용</span></td>
                <td className="p-2 text-right">65,789원</td>
                <td className="p-2 text-right">66,048원</td>
                <td className="p-2 text-right">120일</td>
                <td className="p-2 text-right font-bold">7,925,760원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">45세 · 800만원 · 12년<br /><span className="text-[12px] text-[var(--sub)]">상한 적용</span></td>
                <td className="p-2 text-right">263,158원</td>
                <td className="p-2 text-right">68,100원</td>
                <td className="p-2 text-right">240일</td>
                <td className="p-2 text-right font-bold">16,344,000원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          흥미로운 점은 <strong>월급 300만원과 200만원의 1일 지급액이 같다</strong>는 것입니다.
          둘 다 하한액 66,048원에 걸리기 때문입니다. 하한액은 최저시급 10,320원 × 8시간 × 80%로 정해지고,
          상한액 68,100원과의 차이는 하루 2,052원뿐입니다. 그래서 월급이 아주 높지 않다면
          실업급여 1일액은 거의 비슷하고, <strong>총액은 소정급여일수가 좌우</strong>합니다.
        </p>
        <p>
          <strong>주의할 점</strong> — 실제 1일 평균임금은 퇴직 전 3개월 임금총액을 그 기간의 총 일수로 나눠 계산하므로
          상여금·수당이 많으면 계산 결과보다 높아질 수 있습니다. 소정급여일수는 가입기간과 퇴사 당시 만 나이 기준표에 따라
          정해지고, 50세 이상이거나 장애인인 경우 최대 270일까지 늘어납니다.
          퇴직금은 <SeoLink href="/salary/severance">퇴직금 계산기</SeoLink>에서 별도로 확인할 수 있습니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="실업급여 실무 Q&A"
        items={[
          { q: '권고사직이면 무조건 실업급여를 받을 수 있나요?', a: '권고사직은 비자발적 퇴사로 분류되므로 기본 수급 요건(피보험단위기간 180일)만 충족하면 받을 수 있습니다. 다만 중대한 귀책사유로 해고된 경우는 제외될 수 있어요.' },
          { q: '실업급여 받으면서 알바를 해도 되나요?', a: '주 15시간 미만, 월 60시간 미만의 단시간 근로는 가능합니다. 다만 취업한 날은 실업급여가 지급되지 않고, 미신고 시 부정수급으로 3배 환수될 수 있어요.' },
          { q: '신청은 퇴사 후 언제까지 해야 하나요?', a: '퇴사일 다음 날부터 12개월 이내에 신청해야 합니다. 이 기간이 지나면 남은 수급일수가 있어도 받을 수 없으니 빨리 신청하세요.' },
          { q: '실업급여 수급 중 취업하면 나머지는 못 받나요?', a: '조기에 재취업하면 남은 수급일수의 절반을 조기재취업수당으로 일시금 수령할 수 있습니다. 남은 일수가 많을수록 유리해요.' },
          { q: '계약직 만료도 실업급여 대상인가요?', a: '네. 계약 기간 만료로 퇴사하는 건 비자발적 이직으로 인정됩니다. 피보험단위기간 180일만 채우면 수급 가능해요. 계약 갱신을 본인이 거부한 경우는 자발적 퇴사로 볼 수 있으니 주의하세요.' },
          { q: '실업급여에 세금이 붙나요?', a: '구직급여는 비과세소득입니다. 소득세도, 4대보험료도 부과되지 않아요. 다만 종합소득세 신고 시 소득 합산에는 포함되지 않으니까 다른 소득과 별개로 생각하면 됩니다.' },
        ]}
      />
      <SeoSource route="/pension/jobless" />
    </PageLayout>
  );
}

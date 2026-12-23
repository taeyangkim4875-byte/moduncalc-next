import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/annual-leave";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "연차 유급휴가 발생 일수와 연차수당 계산 (2026)";
const DESC =
  "입사 1년 미만은 월 1일, 1년 이상은 15일, 3년 이상은 2년마다 1일 가산. 연차 발생 기준과 출근율, 연차수당 계산식과 미사용 연차 정산을 예시로 정리했습니다.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: `${TITLE} - 모든 계산기`,
    description: DESC,
    url: URL,
  },
};

const FAQ = [
  {
    q: "입사 첫해에도 연차가 생기나요?",
    a: "네. 1년 미만 근로자는 1개월 개근할 때마다 1일의 연차 유급휴가가 생깁니다. 최초 1년 동안 최대 11일입니다. 이 연차는 입사일 기준 1년 안에 사용해야 하고, 입사 1년이 지나면 1년 이상 근로자의 연차 15일이 새로 발생합니다.",
  },
  {
    q: "회사가 연차를 쓰라고 해도 안 썼는데 수당을 받을 수 있나요?",
    a: "사용자가 근로기준법에 따라 연차 사용을 서면으로 촉구했고 근로자가 그 기한 안에 사용하지 않은 경우에는 수당 청구권이 소멸할 수 있습니다. 반대로 촉구가 없었다면 미사용 연차에 대한 수당을 청구할 수 있습니다. 연차 사용 촉구 문서가 있었는지 확인해 보세요.",
  },
  {
    q: "5인 미만 사업장에도 연차가 있나요?",
    a: "근로기준법의 연차 유급휴가 규정은 상시 근로자 5명 이상 사업장에 적용됩니다. 5인 미만 사업장은 근로기준법 일부 조항이 적용되지 않아 연차·연차수당이 의무가 아닙니다. 다만 근로계약서나 취업규칙에 약속한 휴가는 지켜야 합니다.",
  },
  {
    q: "퇴사할 때 남은 연차는 어떻게 되나요?",
    a: "퇴직일까지 발생한 연차 가운데 쓰지 않은 일수는 수당으로 정산해 지급해야 합니다. 퇴사 사유와 관계없이 적용되고, 퇴직금과 함께 지급되는 경우가 많습니다. 내가 받을 연차수당을 확인하려면 급여명세서와 연차 사용 기록을 대조해 보세요.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="연차 유급휴가와 연차수당"
      description="몇 일이 생기는지, 얼마를 받는지, 언제 사라지는지 정리합니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "연차 유급휴가", href: PATH },
        ]}
      />
      <ArticleJsonLd
        headline={TITLE}
        description={DESC}
        url={URL}
        datePublished="2026-12-23"
        dateModified="2026-12-23"
      />

      <Card>
        <h2 className="text-base font-extrabold mb-3">연차는 이렇게 발생합니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          연차 유급휴가는 근로기준법 제60조가 정한 법정 휴가입니다. 근로기간이 짧으면 월 단위로,
          1년을 넘기면 연 단위로 발생합니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>근로기간</th>
                <th className="text-left p-2 font-bold">발생 일수</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1년 미만</td><td className="p-2">1개월 개근 시 1일 (최초 1년간 최대 11일)</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1년 이상</td><td className="p-2">15일</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>3년 이상</td><td className="p-2">첫 1년을 초과하는 매 2년마다 1일 가산 (3~4년 차 16일, 5~6년 차 17일 …)</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>21년 이상</td><td className="p-2">최대 25일</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          예를 들어 2023년 3월에 입사한 사람이 2026년에 맞이하는 4년 차에는 16일의 연차가 생깁니다.
          연차는 원칙적으로 근로자가 원하는 시기에 써야 하고, 사용자는 업무 형편상 시기를 바꿀 수 있을 뿐
          일방적으로 없앨 수 없습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">출근율 80%와 입사일·회계연도 기준</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5 mb-3">
          <li><b>출근율 80% 이상</b> — 1년간 소정근로일의 80% 이상 출근해야 15일이 온전히 발생합니다. 80%에 못 미치면 15일 × 출근율로 줄어듭니다.</li>
          <li><b>출근으로 보는 날</b> — 연차, 주휴일, 경조사 휴가, 산전후 휴가 등 법령상 출근한 것으로 인정되는 기간이 있습니다. 무급휴직·결근은 출근율에서 빠집니다.</li>
          <li><b>입사일 기준</b> — 입사일부터 1년 단위로 연차를 계산하는 방식입니다. 1년 미만 연차도 그 기간 안에 써야 합니다.</li>
          <li><b>회계연도 기준</b> — 1월 1일부터 12월 31일까지로 계산하는 방식입니다. 취업규칙으로 정할 수 있고, 신규 입사자는 입사일부터 연말까지의 기간을 비례 계산해 연차를 줍니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          회사가 어느 기준을 쓰는지에 따라 연차 발생일과 소멸일이 달라집니다. 회계연도 기준으로 바꾸면
          근로자에게 유리한지 불리한지도 따져야 하고, 바꿀 때는 미사용 연차를 정산해야 합니다.
          취업규칙이나 근로계약서의 기준을 먼저 확인하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">연차수당 계산 — 통상시급 × 8시간</h2>
        <SeoFormula>
          <div>1일 연차수당 = 월 통상임금 ÷ 209시간 × 8시간</div>
          <div>미사용 연차수당 = 1일 연차수당 × 미사용 일수</div>
        </SeoFormula>
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>월 통상임금</th>
                <th className="text-right p-2 font-bold">통상시급</th>
                <th className="text-right p-2 font-bold">1일 연차수당</th>
                <th className="text-right p-2 font-bold">5일 미사용 시</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>300만원</td><td className="p-2 text-right">14,354원</td><td className="p-2 text-right">114,832원</td><td className="p-2 text-right font-bold">574,160원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>400만원</td><td className="p-2 text-right">19,139원</td><td className="p-2 text-right">153,110원</td><td className="p-2 text-right font-bold">765,550원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          209시간은 주 40시간 근무자의 월 평균 유급시간(주휴 포함)입니다. 300만원짜리 월급이면 하루치 연차수당이
          약 11만 4,832원이고, 5일을 남기고 퇴사하면 574,160원을 더 받아야 합니다.
          통상임금에는 기본급뿐 아니라 정기적으로 지급되는 수당도 포함될 수 있으니 급여명세서를 확인하세요.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          내 입사일 기준 발생 연차는 <SeoLink href="/salary/annual">연차 계산기</SeoLink>에서,
          내 시급 기준 주휴수당은 <SeoLink href="/salary/holiday-pay">주휴수당 계산기</SeoLink>에서,
          최저임금과 고용 형태별 적용은 <SeoLink href="/guide/weekly-holiday-allowance">주휴수당·가산수당 가이드</SeoLink>에서 확인하세요.
          퇴직금은 <SeoLink href="/salary/severance">퇴직금 계산기</SeoLink>로 계산할 수 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">소멸과 정산, 자주 묻는 다툼</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>소멸시효 3년</b> — 연차수당 채권은 3년입니다. 퇴사 후에도 3년 안에 청구할 수 있습니다.</li>
          <li><b>사용 촉구</b> — 사용자가 연차 사용을 서면으로 촉구했는데도 기한 안에 쓰지 않으면 연차수당 청구권이 사라질 수 있습니다. 촉구가 있었다면 남은 연차를 먼저 쓰는 편이 안전합니다.</li>
          <li><b>5인 미만 사업장</b> — 연차 규정이 적용되지 않습니다. 다만 근로계약서에 명시한 휴가는 별개입니다.</li>
          <li><b>1년 미만 연차</b> — 입사일 기준 1년 안에 써야 소멸합니다. 회계연도 기준이면 회사 규정에 따라 다릅니다.</li>
          <li><b>퇴직 정산</b> — 퇴직일까지 발생한 미사용 연차는 수당으로 지급해야 합니다. 퇴직금과 함께 확인하세요.</li>
        </ul>
      </Card>


      <Card>
        <h2 className="text-base font-extrabold mb-3">연차수당, 무엇을 기준으로 얼마를 주나</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          근로기준법은 미사용 연차에 대해 <b>통상임금 또는 평균임금</b>으로 수당을 지급하도록 하고 있습니다.
          회사가 어느 쪽을 기준으로 하는지는 취업규칙·근로계약서에 적혀 있으니 한 번 확인해 보세요.
          일반적으로는 통상임금(기본급과 정기적으로 지급되는 수당)을 기준으로 계산합니다.
        </p>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5 mb-3">
          <li><b>통상임금에 들어가는 것</b> — 기본급, 정기 상여금(일정 요건), 고정 수당 등 정기적·일률적으로 지급되는 임금입니다.</li>
          <li><b>빠지는 것</b> — 실제 근무일수에 따라 달라지는 실적수당, 연장·야간·휴일 가산수당, 복리후생 성격의 비과세 식대 등은 보통 통상임금에서 제외됩니다.</li>
          <li><b>월 209시간</b> — 주 40시간 근무기준으로 한 달 평균 유급시간입니다. 월 통상임금을 209로 나눠 시급을 구합니다.</li>
        </ul>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>상황</th>
                <th className="text-left p-2 font-bold">수당을 받을 수 있나</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>회사가 서면으로 연차 사용을 촉구했는데 기한 안에 쓰지 않음</td><td className="p-2">청구권이 소멸할 수 있음</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>회사가 촉구하지 않아 연차가 사라짐</td><td className="p-2">수당 청구 가능</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>퇴사하면서 연차가 남음</td><td className="p-2">수당 지급 대상</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>입사 1년 미만 연차를 1년 안에 쓰지 않음</td><td className="p-2">입사일 기준으로 소멸</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          내 급여명세서에 연차수당이 얼마 찍혔는지 확인하려면, 월 통상임금에서 209시간을 나눈 시급에 8시간을 곱해
          미사용 일수만큼 곱해 보면 됩니다. 계산이 맞지 않으면 회사에 산정 내역을 요청하고,
          그래도 해결되지 않으면 고용노동부 상담(1350)이나 노동청 진정을 검토할 수 있습니다.
        </p>
      </Card>

      <SeoFaq title="연차, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

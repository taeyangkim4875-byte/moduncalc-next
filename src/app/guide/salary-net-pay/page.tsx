import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import { SeoSource, SeoFaq } from '@/components/SeoContent';
import Card from "@/components/Card";
import { CalculatorJsonLd, FaqJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoBarChart } from "@/components/SeoChart";

export const metadata: Metadata = {
  title: "2026 연봉 실수령액 완전 정리 - 4대보험·소득세 공제 후 실수령액",
  description:
    "연봉에서 4대보험과 소득세를 떼면 손에 얼마가 남는지. 연봉 구간별 실수령액과 비과세 식대, 부양가족 공제까지 항목별로 설명합니다.",
  alternates: {
    canonical: "https://moduncalc.com/guide/salary-net-pay",
    languages: {
      ko: "https://moduncalc.com/guide/salary-net-pay",
      en: "https://moduncalc.com/en/guide/salary-guide",
    },
  },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "2026 연봉 실수령액 완전 정리",
    description:
      "연봉에서 4대보험과 소득세를 떼면 손에 얼마가 남는지. 연봉 구간별 실수령액과 비과세 식대, 부양가족 공제까지 항목별로 설명합니다.",
    url: "https://moduncalc.com/guide/salary-net-pay",
  },
};

const faqItems = [
  {
    q: "연봉 3000만원의 월 실수령액은 얼마인가요?",
    a: "연봉 3,000만원의 경우 4대보험과 소득세를 공제하면 월 실수령액은 약 223만원 내외입니다. 부양가족 수에 따라 소득세가 달라질 수 있습니다.",
  },
  {
    q: "비과세 식대를 받으면 실수령액이 얼마나 늘어나나요?",
    a: "월 20만원의 비과세 식대를 받으면 해당 금액에 대한 4대보험료와 소득세가 부과되지 않아 연간 약 30~50만원의 실수령액 증가 효과가 있습니다.",
  },
  {
    q: "부양가족을 등록하면 세금이 줄어드나요?",
    a: "네, 부양가족 1인당 연 150만원의 기본공제가 적용되어 과세표준이 낮아지고, 그에 따라 소득세가 줄어들어 실수령액이 증가합니다.",
  },
];

export default function SalaryNetPayGuidePage() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="2026 연봉 실수령액 완전 정리"
      description="4대보험·소득세 공제 후 내 손에 실제로 들어오는 금액을 꼼꼼히 알아봅니다."
    >
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '가이드', href: '/guide' }, { name: 'salary-net-pay', href: '/guide/salary-net-pay' }]} />
      <CalculatorJsonLd
        name="연봉 실수령액 가이드"
        description="2026년 연봉별 실수령액과 공제 항목을 상세히 설명합니다."
        url="https://moduncalc.com/guide/salary-net-pay"
      />
      <FaqJsonLd items={faqItems} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline:
              "2026 연봉 실수령액 완전 정리 - 4대보험·소득세 공제 후 실수령액",
            description:
              "연봉별 실수령액과 공제 항목을 상세히 설명합니다.",
            datePublished: "2026-01-01",
            dateModified: "2026-07-12",
            author: {
              "@type": "Organization",
              name: "모든 계산기",
              url: "https://moduncalc.com",
            },
          }),
        }}
      />

      <Card>
        <h2 className="text-base font-extrabold mb-3">연봉 실수령액이란?</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          연봉 실수령액이란 <b>세전 연봉에서 4대보험료와 소득세·지방소득세를 공제한 뒤 실제로 통장에 입금되는 금액</b>을 말합니다. 흔히 &quot;세후 월급&quot;이라고도 부릅니다. 예를 들어 연봉 4,000만원이라고 하면 매월 약 333만원이 지급될 것 같지만, 실제로는 4대보험과 세금 공제 후 약 283만원 정도만 받게 됩니다. 이 차이를 정확히 이해해야 생활비 계획이나 재무 설계를 올바르게 할 수 있습니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          <b>세전 연봉</b>은 근로계약서에 명시된 총 급여액이고, <b>세후 연봉</b>(실수령액)은 여기서 법정 공제 항목을 뺀 금액입니다. 공제 항목은 크게 4대보험료와 근로소득세로 나뉩니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">4대보험 공제 항목 (2026년 요율)</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          4대보험은 국민연금, 건강보험, 장기요양보험, 고용보험으로 구성되며, 근로자와 사업주가 각각 일정 비율을 부담합니다. 2026년 기준 근로자 본인 부담 요율은 다음과 같습니다.
          각 보험이 어떤 혜택으로 돌아오는지는{" "}
          <Link href="/guide/4-insurance" className="text-[var(--primary)] font-bold hover:underline">4대보험 완전 정리</Link>에서
          항목별로 자세히 다루고 있습니다.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">항목</th>
                <th className="text-right p-2 font-bold">근로자 부담률</th>
                <th className="text-right p-2 font-bold">비고</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[#eee]">
                <td className="p-2">국민연금</td>
                <td className="p-2 text-right">4.75%</td>
                <td className="p-2 text-right">총 9.5% 중 절반</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2">건강보험</td>
                <td className="p-2 text-right">3.595%</td>
                <td className="p-2 text-right">총 7.19% 중 절반</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2">장기요양보험</td>
                <td className="p-2 text-right">건강보험의 13.14%</td>
                <td className="p-2 text-right">건강보험료 기반</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2">고용보험</td>
                <td className="p-2 text-right">0.9%</td>
                <td className="p-2 text-right">실업급여 분</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          산재보험은 전액 사업주 부담이므로 근로자 급여에서 공제되지 않습니다. 4대보험 합계는 대략 월 급여의 9.4% 내외가 공제됩니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">소득세 누진세율 (8구간)</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          근로소득세는 과세표준에 따라 6%부터 45%까지 8구간 누진세율이 적용됩니다. 여기에 지방소득세(소득세의 10%)가 추가로 부과됩니다.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">과세표준</th>
                <th className="text-right p-2 font-bold">세율</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[#eee]"><td className="p-2">1,400만원 이하</td><td className="p-2 text-right">6%</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">1,400~5,000만원</td><td className="p-2 text-right">15%</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">5,000~8,800만원</td><td className="p-2 text-right">24%</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">8,800만원~1.5억</td><td className="p-2 text-right">35%</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">1.5억~3억</td><td className="p-2 text-right">38%</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">3억~5억</td><td className="p-2 text-right">40%</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">5억~10억</td><td className="p-2 text-right">42%</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">10억 초과</td><td className="p-2 text-right">45%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          <b>근로소득공제</b>는 총급여에서 일정 금액을 자동으로 차감해주는 제도로, 급여가 높을수록 공제율이 낮아집니다. <b>근로소득세액공제</b>는 산출세액에서 직접 차감되며, 산출세액 130만원 이하는 55%, 초과분은 30%를 공제받습니다(한도 74만원).
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">비과세 식대와 부양가족 공제</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <b>비과세 식대</b>는 월 20만원까지 소득세와 4대보험이 부과되지 않는 항목입니다. 연봉 협상 시 식대를 비과세로 분리하면 연간 수십만원의 절세 효과가 있습니다. 예를 들어 연봉 4,000만원 중 월 20만원(연 240만원)을 비과세 식대로 설정하면, 과세 대상 급여가 3,760만원으로 줄어듭니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          <b>부양가족 인적공제</b>는 1인당 연 150만원의 기본공제가 적용됩니다. 배우자, 자녀, 부모님(만 60세 이상) 등을 부양가족으로 등록하면 과세표준이 낮아져 소득세가 줄어듭니다. 본인 포함이므로, 독신자도 기본 1인 공제(150만원)가 적용됩니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">연봉 구간별 실수령액 예시 (2026년, 독신 기준)</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          아래는 대표 구간만 추린 표입니다. 100만원 단위로 촘촘하게 비교하려면{" "}
          <Link href="/salary/table" className="text-[var(--primary)] font-bold hover:underline">2026 연봉 실수령액표</Link>를,
          부양가족 수나 비과세 식대 같은 개인 조건을 반영하려면{" "}
          <Link href="/salary" className="text-[var(--primary)] font-bold hover:underline">연봉 실수령액 계산기</Link>를 이용하세요.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">연봉</th>
                <th className="text-right p-2 font-bold">월 공제액</th>
                <th className="text-right p-2 font-bold">월 실수령액</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[#eee]"><td className="p-2">3,000만원</td><td className="p-2 text-right">약 27만원</td><td className="p-2 text-right">약 223만원</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">4,000만원</td><td className="p-2 text-right">약 50만원</td><td className="p-2 text-right">약 283만원</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">5,000만원</td><td className="p-2 text-right">약 72만원</td><td className="p-2 text-right">약 345만원</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">7,000만원</td><td className="p-2 text-right">약 120만원</td><td className="p-2 text-right">약 463만원</td></tr>
              <tr className="border-t border-[#eee]"><td className="p-2">1억원</td><td className="p-2 text-right">약 210만원</td><td className="p-2 text-right">약 623만원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          위 금액은 독신(부양가족 1인) 기준 추정치입니다. 정확한 실수령액은{" "}
          <Link href="/salary" className="text-[var(--primary)] font-bold hover:underline">연봉 실수령액 계산기</Link>에서 확인하세요. 연봉 구간별 상세 비교는{" "}
          <Link href="/salary/table" className="text-[var(--primary)] font-bold hover:underline">연봉 실수령액표</Link>에서 한눈에 볼 수 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">실수령액을 늘리는 방법</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>비과세 항목 활용:</b> 식대(월 20만원), 자가운전보조금(월 20만원), 출산·보육수당(월 20만원) 등을 비과세로 설정하면 과세 대상 급여가 줄어듭니다.</li>
          <li><b>부양가족 등록:</b> 배우자, 자녀, 부모님(소득 기준 충족 시)을 부양가족으로 등록하면 인적공제로 소득세를 절감할 수 있습니다.</li>
          <li><b>연금저축·IRP 활용:</b> 연금저축(연 600만원)과 IRP(연 900만원 한도)에 납입하면 연말정산 시 세액공제를 받아 실질적인 소득이 늘어납니다.</li>
          <li><b>신용카드·체크카드 사용 전략:</b> 총급여의 25%까지는 신용카드로, 초과분은 체크카드나 현금영수증으로 사용하면 공제 혜택이 극대화됩니다.</li>
        </ul>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">매월 떼는 소득세는 확정액이 아닙니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          급여명세서의 소득세는 <b>간이세액표에 따른 예납</b>입니다. 국세청이 연봉과 부양가족 수만으로
          대략 계산해 미리 걷는 금액이고, 실제 세액은 이듬해 <b>연말정산</b>에서 확정됩니다. 그래서
          매월 실수령액이 같아도 2월에 환급을 받거나 추가로 낼 수 있습니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          환급이 생기는 이유는 간이세액표가 의료비·교육비·기부금·연금저축 같은 개별 공제를 모르기
          때문입니다. 반대로 연중에 부양가족이 줄었거나 상여가 많았다면 추가 납부가 됩니다.
          <b>환급을 많이 받는 게 이득인 것도 아닙니다</b> — 그만큼 1년 동안 더 많이 떼였다는 뜻이고,
          그 돈을 연중에 쓰지 못했을 뿐입니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          실수령액을 비교할 때는 이 점을 감안해야 합니다. 같은 연봉이라도 공제 항목이 많은 사람은
          연말정산 후 실질 실수령액이 더 높아집니다. 월 단위 숫자만 보고 연봉을 비교하면
          그 차이가 보이지 않습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">고연봉일수록 국민연금 부담률이 떨어집니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          국민연금은 <b>기준소득월액 상한 659만원</b>까지만 부과됩니다. 월 소득이 그보다 높아도
          보험료는 313,025원에서 더 올라가지 않습니다. 건강보험은 상한이 없어 소득에 비례해
          계속 늘어나는 것과 다릅니다.
        </p>
        <div className="bg-[var(--bg)] rounded-xl p-3.5 flex flex-col gap-1 text-[13px] text-[var(--ink)] leading-relaxed my-3">
          <div>월 소득 300만원 → 142,500원 (실부담률 4.75%)</div>
          <div>월 소득 659만원 → 313,025원 (실부담률 4.75%)</div>
          <div>월 소득 1,000만원 → 313,025원 (실부담률 3.13%)</div>
          <div>월 소득 1,500만원 → 313,025원 (실부담률 2.09%)</div>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          그래서 연봉이 올라갈수록 실수령액 비율이 조금씩 개선되는 구간이 생깁니다. 다만 소득세는
          누진이라 전체적으로는 공제율이 올라갑니다. 상한은 매년 7월에 조정되므로
          연중에 보험료가 바뀔 수 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
        <div className="space-y-4">
          {faqItems.map((item, i) => (
            <div key={i}>
              <h3 className="text-sm font-bold mb-1">Q. {item.q}</h3>
              <p className="text-sm text-[#4E5968] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </Card>

      <SeoBarChart
        title="4대보험 근로자 부담 요율 (2026)"
        caption="근로자가 내는 몫입니다. 사업주가 같은 금액을 별도로 부담합니다. 합계 9.717%."
        unit="%"
        items={[
          { label: '국민연금', value: 4.75, note: '기준소득월액 상한 659만원까지' },
          { label: '건강보험', value: 3.595, note: '소득 상한 없음' },
          { label: '고용보험', value: 0.9, note: '실업급여 재원분' },
          { label: '장기요양', value: 0.472, note: '건강보험료의 13.14%' },
        ]}
      />

      <SeoFaq
        title="실수령액, 이런 경우는 어떻게 되나요"
        items={[
          { q: '성과급이나 상여금 받는 달은 세금이 더 많이 빠지나요?', a: '네. 상여금은 해당 월 급여에 합산되어 원천징수되므로 일시적으로 높은 세율이 적용됩니다. 근데 이건 연말정산에서 정산되니까 최종적으로는 똑같아요. 그 달만 실수령이 예상보다 적게 느껴지는 거예요.' },
          { q: '퇴직하는 달 급여가 적게 나오는 이유가 뭔가요?', a: '퇴직월에는 일할 계산으로 급여가 지급됩니다. 15일에 퇴사하면 월급의 절반만 나오고, 4대보험료는 일할 계산 없이 한 달치가 빠지는 경우도 있어서 실수령이 더 적어요.' },
          { q: '연봉이 같은데 동료와 실수령이 다른 이유가 있나요?', a: '부양가족 수, 비과세 항목 설정, 간이세액표 적용 비율(80%/100%/120%)에 따라 원천징수액이 달라집니다. 연말정산 후 최종 세액은 비슷해지지만 매월 실수령은 차이가 날 수 있어요.' },
        ]}
      />
      <SeoSource route="/guide/salary-net-pay" />
    </PageLayout>
  );
}

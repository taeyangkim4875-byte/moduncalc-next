import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/national-pension";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "국민연금 수령액·조기연금·연기연금 계산 (2026)";
const DESC =
  "2026년 국민연금 보험료율 9.5%와 A값 3,193,511원 기준으로 내 예상 수령액이 어떻게 나오는지, 조기노령연금 감액과 연기연금 가산, 소득이 있을 때 감액까지 정리했습니다.";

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
    q: "국민연금은 가입 기간이 얼마나 되어야 받을 수 있나요?",
    a: "가입기간이 10년 이상이어야 노령연금을 받을 수 있습니다. 10년을 채우지 못하면 60세가 됐을 때 그동안 낸 보험료에 이자를 더한 반환일시금을 받습니다. 임의계속가입으로 60세 이후에도 납부를 이어가 10년을 채우는 방법도 있습니다.",
  },
  {
    q: "조기노령연금과 연기연금 중 무엇이 유리한가요?",
    a: "정답은 없습니다. 조기노령연금은 최대 5년 일찍 받는 대신 연 6%씩 감액된 금액을 평생 받고, 연기연금은 최대 5년 늦게 받는 대신 연 7.2%씩 늘어난 금액을 평생 받습니다. 건강 상태, 은퇴 후 소득, 기대수명을 함께 따져야 합니다. 다만 감액·가산은 평생 유지된다는 점을 꼭 기억하세요.",
  },
  {
    q: "연금을 받으면서 일하면 감액되나요?",
    a: "지급개시연령부터 5년 동안 월평균 소득금액이 A값 + 200만원(2026년 기준 519만 3,511원) 이상이면 소득 수준에 따라 연금 일부가 감액됩니다. 감액 한도는 노령연금의 1/2입니다. 5년이 지나면 소득과 관계없이 전액 받습니다.",
  },
  {
    q: "국민연금에도 세금이 붙나요?",
    a: "네. 연금소득은 과세 대상이지만 세율이 낮습니다. 연간 사적연금을 합쳐 1,500만원 이하면 나이에 따라 3~5%의 연금소득세(지방세 포함 3.3~5.5%)로 분리과세되고, 1,500만원을 넘으면 종합과세 또는 16.5% 분리과세를 선택할 수 있습니다.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="국민연금 수령액과 조기·연기 선택"
      description="내 연금이 얼마인지, 언제 받는 게 유리한지 숫자로 따져 봅니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "국민연금 수령액", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">2026년 국민연금 기준부터 정리하면</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5 mb-3">
          <li><b>보험료율 9.5%</b> — 근로자 4.75%, 사업주 4.75%. 월급 300만원이면 매달 142,500원이 빠집니다.</li>
          <li><b>기준소득월액 상한 659만원·하한 41만원</b> — 2026년 7월부터 2027년 6월까지 적용됩니다. 월급이 1,000만원이어도 659만원 기준으로만 보험료가 매겨집니다.</li>
          <li><b>A값 3,193,511원</b> — 연금 수급 전 3년간 전체 가입자 평균소득월액의 평균입니다. 연금액 계산에 함께 쓰입니다.</li>
          <li><b>보험료율 인상 예고</b> — 2026년 9.5%에서 매년 0.5%p씩 올라 2033년 13%가 됩니다. 대신 소득대체율은 42%에서 43%로 올라가고, 기금 소진 시점은 2064년으로 늦춰졌습니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          국민연금은 낸 만큼 그대로 돌려받는 저축이 아니라, 저소득 가입자에게 유리한 소득재분배 구조를 갖고 있습니다.
          내 월급에서 빠지는 금액은 <SeoLink href="/salary/insurance">4대보험 계산기</SeoLink>에서 바로 확인할 수 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">예상 연금액은 이렇게 계산합니다</h2>
        <SeoFormula>
          <div>기본연금액 = 1.29 × (A값 + 본인 기준소득월액) × 가입기간별 지급률 ÷ 12</div>
          <div>지급률: 10년 50%, 20년 100%. 20년을 넘은 해마다 5%씩 가산(40년이면 200%)</div>
          <div>가입기간 20년 미만은 10년 50%에서 20년 100%까지 1년마다 5%p씩 올라갑니다</div>
        </SeoFormula>
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>나이 · 월 소득 · 가입기간</th>
                <th className="text-right p-2 font-bold">기준소득월액</th>
                <th className="text-right p-2 font-bold">예상 월 연금</th>
                <th className="text-right p-2 font-bold">소득 대비</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>35세 · 300만원 · 30년</td><td className="p-2 text-right">3,000,000원</td><td className="p-2 text-right font-bold">998,704원</td><td className="p-2 text-right">33.3%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>45세 · 500만원 · 25년</td><td className="p-2 text-right">5,000,000원</td><td className="p-2 text-right font-bold">1,101,003원</td><td className="p-2 text-right">22.0%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>30세 · 659만원 · 20년 <span className="text-[12px] text-[var(--sub)]">(상한 소득)</span></td><td className="p-2 text-right">6,590,000원</td><td className="p-2 text-right font-bold">1,051,727원</td><td className="p-2 text-right">16.0%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>55세 · 300만원 · 10년</td><td className="p-2 text-right">3,000,000원</td><td className="p-2 text-right font-bold">332,901원</td><td className="p-2 text-right">11.1%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          <SeoLink href="/pension/nps">국민연금 수령액 계산기</SeoLink>에 나이·월 소득·가입기간을 넣어 나온 값입니다.
          월 소득이 2배가 되어도 연금은 2배가 되지 않습니다. A값과 합산하는 구조 때문입니다.
          반면 가입기간은 연금액에 거의 비례해서, 10년 가입자 33만원과 30년 가입자 99만원은 3배 차이가 납니다.
          <b> 가입기간을 1년이라도 더 채우는 것</b>이 연금액을 늘리는 가장 확실한 방법입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">조기노령연금 — 5년 앞당기면 평생 30% 감액</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          출생연도별 조기노령연금 개시 연령(1969년생 이후는 60세)부터 노령연금 지급개시 연령 전까지,
          최대 5년 일찍 받을 수 있습니다. 조건은 가입기간 10년 이상이고 <b>소득이 있는 업무에 종사하지 않는 것</b>입니다.
          월평균 소득금액이 A값(2026년 3,193,511원) 이하여야 합니다. 이자·배당 같은 금융소득은 이 소득에 들어가지 않습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>받기 시작하는 나이 (1966년생 예시)</th>
                <th className="text-right p-2 font-bold">59세</th>
                <th className="text-right p-2 font-bold">60세</th>
                <th className="text-right p-2 font-bold">61세</th>
                <th className="text-right p-2 font-bold">62세</th>
                <th className="text-right p-2 font-bold">63세</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>지급률</td>
                <td className="p-2 text-right">70%</td>
                <td className="p-2 text-right">76%</td>
                <td className="p-2 text-right">82%</td>
                <td className="p-2 text-right">88%</td>
                <td className="p-2 text-right">94%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          1년 앞당길 때마다 월 0.5%, 연 6%씩 깎입니다. 5년 앞당기면 30%가 깎인 금액을 <b>평생</b> 받습니다.
          월 100만원을 받을 사람이면 월 70만원이 됩니다. 감액 폭이 크고 평생 유지되므로,
          당장 소득이 없어 생활비가 급한 경우가 아니라면 신중하게 판단하세요.
          조기연금을 받다가 소득이 있는 일을 시작하면 그 기간에는 지급이 정지됩니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">연기연금 — 5년 늦추면 평생 36% 가산</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          노령연금 수급자가 원하면 지급개시 연령부터 최대 5년까지 연금의 전부 또는 일부(50~90%)를 미룰 수 있습니다.
          미룬 기간에 대해 1년마다 7.2%(월 0.6%)를 더해 평생 받습니다. 5년을 미루면 36%가 늘어납니다.
          월 100만원이면 월 136만원이 됩니다. 연금이 늘면 연금소득세와 건강보험료도 함께 올라갈 수 있습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>미룬 기간</th>
                <th className="text-right p-2 font-bold">가산율</th>
                <th className="text-right p-2 font-bold">기본 100만원일 때</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1년</td><td className="p-2 text-right">7.2%</td><td className="p-2 text-right">107만 2,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>3년</td><td className="p-2 text-right">21.6%</td><td className="p-2 text-right">121만 6,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>5년</td><td className="p-2 text-right">36.0%</td><td className="p-2 text-right font-bold">136만원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          계속 일할 수 있고 건강에 자신이 있다면 연기연금이 유리할 수 있습니다.
          다만 연기 기간에는 연금을 한 푼도 받지 못하므로, 그동안의 생활비를 다른 소득이나 저축으로 버틸 수 있어야 합니다.
          수령 연령은 출생연도별로 다릅니다. 1965~1968년생은 64세, 1969년생 이후는 65세입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">알아두면 챙길 수 있는 것들</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>소득활동 감액</b> — 지급개시연령부터 5년간 월평균 소득금액이 A값 + 200만원(519만 3,511원) 이상이면 소득 구간에 따라 감액됩니다. 최대 50%까지 줄 수 있습니다.</li>
          <li><b>10년 미만 반환일시금</b> — 60세에 가입기간이 10년이 안 되면 그동안 낸 보험료와 이자를 반환일시금으로 받습니다.</li>
          <li><b>임의계속가입</b> — 60세 이후에도 보험료를 납부해 가입기간을 채울 수 있습니다. 10년을 채우면 노령연금으로 돌아옵니다.</li>
          <li><b>연금소득세</b> — 사적연금 합계가 연 1,500만원 이하이면 나이에 따라 3~5%로 분리과세됩니다. 초과하면 종합과세 또는 16.5% 분리과세를 선택합니다.</li>
          <li><b>퇴직연금과 비교</b> — 국민연금과 함께 받을 퇴직연금·IRP는 <SeoLink href="/guide/retirement-pension-tax">퇴직금·IRP 세금 가이드</SeoLink>에서 다룹니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          정확한 내 연금액은 국민연금공단의 &lsquo;내 연금 알아보기&rsquo;에서 확인하세요.
          노후 자산 전체 계획은 <SeoLink href="/guide/fire-retirement">FIRE 조기 은퇴 가이드</SeoLink>,
          은퇴 후 건강보험료는 <SeoLink href="/guide/regional-health-insurance">지역가입자 건강보험료 가이드</SeoLink>를 참고하세요.
        </p>
      </Card>

      <SeoFaq title="국민연금, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

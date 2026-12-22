import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/retirement-pension-tax";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "퇴직금 IRP 이체와 연금 수령 세금 비교 (2026)";
const DESC =
  "퇴직금을 한 번에 받을지, IRP로 옮겨 연금으로 받을지에 따라 세금이 어떻게 달라지는지. 퇴직소득세 30~50% 감면, 연금수령한도, 중도해지 시 불이익까지 정리했습니다.";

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
    q: "퇴직금을 꼭 IRP로 받아야 하나요?",
    a: "DC·DB 퇴직연금에 가입돼 있었다면 퇴직금은 원칙적으로 IRP 계좌로 받습니다. 다만 퇴직 당시 55세 이상이거나 퇴직금이 300만원 이하이면 일반 계좌로 받을 수 있습니다. IRP로 받으면 당장 퇴직소득세를 내지 않고 연금으로 받을 때까지 과세가 미뤄집니다.",
  },
  {
    q: "연금으로 받으면 세금이 얼마나 줄어드나요?",
    a: "이연퇴직소득을 연금으로 받으면 1~10년차에는 퇴직소득세의 70%(30% 감면), 11~20년차에는 60%(40% 감면), 21년차부터는 50%(50% 감면)만 부과됩니다. 퇴직소득세가 500만원이라면 일시금으로 받 때 500만원, 연금으로 받으면 350만원부터 시작한다는 뜻입니다.",
  },
  {
    q: "연금을 한 번에 많이 인출하면 어떻게 되나요?",
    a: "연금수령한도를 넘는 금액은 연금 외 수령으로 보아 감면 없이 퇴직소득세가 과세됩니다. 연금수령한도는 전년도 말 연금계좌 평가액을 (11 − 연금수령연차)로 나눈 뒤 120%를 곱해 계산하고, 11년차부터는 한도 제한이 없어집니다.",
  },
  {
    q: "55세 전에 IRP를 해지하면 손해인가요?",
    a: "퇴직금에서 나온 이연퇴직소득은 감면 없이 퇴직소득세가 전부 과세되고, 개인이 세액공제 받으며 넣은 돈과 운용수익은 기타소득세 16.5%가 붙습니다. 급하게 쓸 돈이라면 해지 전에 부득이한 사유 인출 요건에 해당하는지 먼저 확인하세요.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="퇴직금 IRP 이체와 연금 수령 세금"
      description="일시금과 IRP 연금 수령의 세금 차이를 숫자로 비교합니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "퇴직금·IRP 세금", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">퇴직금은 일시금과 연금, 두 갈래입니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          퇴직금은 받는 방법에 따라 세금이 크게 달라집니다. 한 번에 받으면 그해 퇴직소득세를 내고 끝나고,
          IRP(개인형 퇴직연금) 계좌로 옮겨 55세 이후 연금으로 받으면 <b>퇴직소득세를 나중으로 미루고</b>
          연금 수령 기간에 따라 세금을 깎아 줍니다.
        </p>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>일시금</b> — 퇴직소득세를 바로 냅니다. 퇴직 당시 55세 이상이거나 퇴직금이 300만원 이하여야 IRP가 아닌 일반 계좌로 받을 수 있습니다.</li>
          <li><b>IRP 이체</b> — 과세이연. 퇴직금과 퇴직소득세에 해당하는 돈까지 IRP 안에서 운용할 수 있습니다.</li>
          <li><b>연금 수령</b> — 55세 이후, 가입기간 5년 경과(직접 받은 이연퇴직소득은 5년 요건 제외), 연금수령한도 이내라는 조건을 갖춰 인출하면 연금소득으로 과세됩니다.</li>
        </ul>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">연금으로 받을 때 퇴직소득세 감면</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>연금 실제 수령 연차</th>
                <th className="text-right p-2 font-bold">부과되는 퇴직소득세</th>
                <th className="text-right p-2 font-bold">감면율</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1~10년차</td><td className="p-2 text-right">70%</td><td className="p-2 text-right font-bold">30%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>11~20년차</td><td className="p-2 text-right">60%</td><td className="p-2 text-right font-bold">40%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>21년차부터</td><td className="p-2 text-right">50%</td><td className="p-2 text-right font-bold">50%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[var(--sub)] leading-relaxed mt-2">
          11년차부터 40%, 21년차부터 50% 감면은 2026년 1월 1일 이후 연금 수령분부터 적용됩니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          예를 들어 퇴직금 1억원에 붙는 퇴직소득세가 500만원이라고 해 보겠습니다.
          일시금으로 받으면 500만원을 그해 내고 끝입니다. IRP로 옮겨 연금으로 받으면,
          1~10년차에는 350만원(30% 감면), 11~20년차에는 300만원(40% 감면), 21년차부터는 250만원으로 줄어듭니다.
          오래 나눠 받을수록 세금이 줄어드는 구조라, 당장 급한 돈이 아니라면 연금으로 받는 편이 유리합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">연금수령한도 — 한 번에 많이 빼면 불리합니다</h2>
        <SeoFormula>
          <div>연금수령한도 = 전년도 말 연금계좌 평가액 ÷ (11 − 연금수령연차) × 120%</div>
          <div>11년차 이상이면 한도 제한 없음</div>
          <div>한도 초과 인출분은 연금 외 수령 → 퇴직소득세 100% 부과</div>
        </SeoFormula>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          적립금이 1억원이고 첫해라면 한도는 1억원 ÷ (11 − 1) × 120% = <b>1,200만원</b>입니다.
          이 해에 2,000만원을 꺼내면 1,200만원은 연금소득으로 감면을 받고, 나머지 800만원은 연금 외 수령으로 보아
          퇴직소득세가 전부 부과됩니다. 쓰기 전에 그해 한도를 먼저 계산해 보는 것이 안전합니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          인출 순서도 중요합니다. 세액공제 받지 않은 금액, 이연퇴직소득, 세액공제 받은 금액·운용수익 순으로
          먼저 빠져나가는 구조라, 계좌에 어떤 재원이 얼마나 들어 있는지 확인해 두면 계획을 세우기 쉽습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">IRP에 직접 넣는 돈은 세액공제 대상</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          퇴직금으로 들어온 돈과 별개로, 개인이 연금저축·IRP에 납입한 금액은 연 900만원 한도(연금저축 600만원 + IRP 300만원)로
          세액공제를 받습니다. 총급여 5,500만원 이하는 16.5%, 초과는 13.2%입니다.
          이 돈과 운용수익은 연금으로 받을 때 나이에 따라 3.3~5.5%의 연금소득세가 붙습니다.
        </p>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>연간 1,500만원 이하</b> — 연금소득세 3.3~5.5%(70세 미만 5.5%, 70~80세 4.4%, 80세 이상 3.3%)로 분리과세됩니다.</li>
          <li><b>연간 1,500만원 초과</b> — 다른 소득과 합산해 종합과세하거나 16.5% 분리과세를 선택합니다.</li>
          <li><b>55세 전 해지</b> — 세액공제 받은 원금과 운용수익에 기타소득세 16.5%가 붙습니다.</li>
          <li><b>부득이한 인출</b> — 무주택자의 주택 구입·전세보증금, 6개월 이상 요양, 천재지변, 파산·개인회생 등 사유가 있으면 중도인출이 가능할 수 있습니다. 요건과 과세는 인출 전에 금융사에 확인하세요.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          퇴직금 자체의 계산과 지급 기한은 <SeoLink href="/salary/severance">퇴직금 계산기</SeoLink>와
          <SeoLink href="/guide/severance-pay">퇴직금 계산법 정리</SeoLink>에서 다룹니다.
          국민연금과 함께 노후를 설계하려면 <SeoLink href="/guide/national-pension">국민연금 가이드</SeoLink>,
          은퇴 자금 전체 시뮬레이션은 <SeoLink href="/guide/fire-retirement">FIRE 조기 은퇴 가이드</SeoLink>를 보세요.
          IRP 계좌 수수료와 상품은 금융사마다 다르니 비교 후 선택하는 편이 좋습니다.
        </p>
      </Card>


      <Card>
        <h2 className="text-base font-extrabold mb-3">IRP 이체와 연금 수령, 이 순서로 하세요</h2>
        <ol className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-decimal pl-5">
          <li><b>IRP 계좌 확인</b> — 퇴직 전에 미리 IRP 계좌를 열어 두면 퇴직금 입금이 빨라집니다. 이미 있으면 계좌번호를 회사에 알려 주세요.</li>
          <li><b>회사가 IRP로 퇴직금 입금</b> — DC·DB 퇴직연금에 가입돼 있었다면 퇴직금은 IRP로 받습니다. 퇴직 당시 55세 이상이거나 퇴직금이 300만원 이하면 일반 계좌로 받을 수 있습니다.</li>
          <li><b>과세이연 확인</b> — IRP로 들어온 퇴직금은 이연퇴직소득으로 기록되고, 당장 퇴직소득세를 떼지 않습니다. 퇴직금과 퇴직소득세에 해당하는 돈까지 운용할 수 있습니다.</li>
          <li><b>55세 전까지 운용</b> — 예금·펀드·ETF 등 계좌에서 선택한 상품으로 굴립니다. 중도에 꺼내면 감면 없이 세금이 붙으므로 급할 때를 대비한 비상금은 밖에 두세요.</li>
          <li><b>55세 이후 연금 개시</b> — 연금수령 개시를 신청하고, 매년 연금수령한도 안에서 인출합니다. 처음 10년은 퇴직소득세 30%, 11~20년은 40%, 21년차부터는 50%를 감면받습니다.</li>
        </ol>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          DC형(확정기여형)은 근로자가 직접 운용 지시를 하고, DB형(확정급여형)은 회사가 운용하며 퇴직금이
          근속연수와 평균임금으로 정해집니다. 어느 쪽이든 퇴직 후 받은 퇴직금은 IRP 계좌에서 연금으로 받으면
          같은 세금 감면을 받을 수 있습니다.
        </p>
      </Card>

      <SeoFaq title="퇴직금·IRP, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

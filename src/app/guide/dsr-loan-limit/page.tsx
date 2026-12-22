import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/dsr-loan-limit";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "DSR 3단계와 주담대 한도 계산 (2026)";
const DESC =
  "2026년 스트레스 DSR 3단계가 주담대 한도를 어떻게 줄이는지. DSR 계산식, 40%·50% 기준, 스트레스 금리 적용 방식과 한도를 늘리는 방법을 실제 숫자로 정리했습니다.";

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
    q: "DSR 40%와 50%는 어떻게 다른가요?",
    a: "은행권(제1금융권) 가계대출에는 통상 DSR 40%가 적용되고, 저축은행·상호금융 같은 제2금융권에는 50%가 적용됩니다. 기준이 높을수록 빌릴 수 있는 금액은 늘지만 금리도 높은 경우가 많아, 50% 기준으로 빌려도 총이자가 더 커질 수 있습니다.",
  },
  {
    q: "왜 스트레스 DSR을 적용하나요?",
    a: "변동금리 대출을 받은 뒤 금리가 오르면 갚아야 할 돈이 늘어나는데, 현재 금리만 보고 한도를 계산하면 과도한 대출이 될 수 있습니다. 그래서 심사할 때 일정 폭의 가산금리(스트레스 금리)를 더해 미래 상환 부담까지 반영합니다. 실제 대출 금리에 더해지는 돈이 아니라 한도 계산에만 쓰입니다.",
  },
  {
    q: "마이너스통장을 안 쓰는데 왜 DSR이 높게 나오나요?",
    a: "마이너스통장은 잔액이 0원이어도 한도 전액을 대출한 것으로 보고 연간 이자 상환액을 계산합니다. 쓰지 않는 통장이라면 해지하거나 한도를 줄이는 것만으로도 DSR이 눈에 띄게 내려갑니다.",
  },
  {
    q: "전세자금대출도 DSR에 들어가나요?",
    a: "전세자금대출은 원금은 빠지고 이자 상환액만 DSR에 반영되는 경우가 많습니다. 다만 정책에 따라 예외 범위가 자주 바뀌므로, 실제 심사에서는 해당 은행이나 금융감독원 안내를 확인하는 편이 정확합니다.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="DSR 3단계와 주택담보대출 한도"
      description="스트레스 금리까지 반영된 DSR을 내 조건으로 계산해 봅니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "DSR와 주담대 한도", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">DSR은 연소득 대비 원리금 비율입니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          DSR(총부채원리금상환비율, Debt Service Ratio)은 <b>1년 동안 갚아야 할 원금과 이자를 연소득으로 나눈 비율</b>입니다.
          주택담보대출뿐 아니라 신용대출, 카드론, 자동차 할부, 마이너스통장, 학자금대출까지 거의 모든 빚을 함께 계산하기 때문에
          지금 가장 강하게 작동하는 대출 규제입니다.
        </p>
        <SeoFormula>
          <div>DSR(%) = (기존 대출 연간 원리금 + 신규 대출 연간 원리금) ÷ 연소득 × 100</div>
          <div>신규 대출 연간 원리금 = 월 상환액 × 12</div>
          <div>대출 한도 ← (연소득 × DSR 한도 − 기존 연간 원리금)을 월 상환액으로 바꿔 역산</div>
        </SeoFormula>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-1.5 list-disc pl-5 mt-3">
          <li><b>DSR 40%</b> — 은행권 가계대출의 기본 기준선입니다.</li>
          <li><b>DSR 50%</b> — 저축은행·상호금융 등 제2금융권 기준입니다.</li>
          <li><b>DSR 60%</b> — 일부 예외 상품이나 특례 대출에서 참고하는 상한선입니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          LTV(담보가치 대비 대출), DTI(소득 대비 부채), DSR 세 규제가 함께 적용될 때 <b>가장 낮게 계산된 금액</b>이 실제 한도가 됩니다.
          집값이 충분해도 소득이 뒷받침되지 않으면 원하는 금액을 빌리지 못하는 이유입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">2026년 스트레스 DSR 3단계, 어디에 적용되나</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          2026년 하반기에는 스트레스 DSR 3단계가 시행 중입니다. 금융위원회는 2026년 12월 18일
          지방 비규제 지역 주택담보대출의 완화 조치를 <b>2027년 6월 30일까지 연장</b>하는 변경 시행안을 공고했습니다.
          지역과 대출 조건에 따라 적용 폭이 다릅니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>구분</th>
                <th className="text-left p-2 font-bold">스트레스 금리 적용</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>수도권·규제지역 주담대</td>
                <td className="p-2">최소 <b>3.0%p</b>를 더해 DSR 계산 (변동형 100%, 혼합·주기형은 비중에 따라 차등)</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>그 밖의 주담대</td>
                <td className="p-2">1.5~3.0%p 범위에서 산정한 스트레스 금리. 2026.12.31까지(2027.6.30 연장) 비수도권·비규제 지역은 그 절반만 적용</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>신용대출</td>
                <td className="p-2">총 잔액 <b>1억원 초과</b>인 경우에만 적용. 만기 5년 이상 고정금리는 미적용, 3~5년 고정금리는 60%만 적용</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          스트레스 금리는 매년 6월과 12월 두 차례 다시 산정합니다. 과거 5년간 예금은행 가계대출 신규 취급 가중평균금리의
          최고 수준과 현재 금리의 차이를 기준으로 하되, 하한 1.5%·상한 3.0% 안에서 정해집니다.
          같은 소득이라도 변동금리 대출과 고정금리 대출의 한도가 달라지는 이유가 여기에 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">3억원을 빌리면 실제로 얼마나 차이 나나</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          아래 값은 <SeoLink href="/loan/dsr">DSR 계산기</SeoLink>에 조건을 그대로 넣어 나온 결과입니다.
          기존 대출의 연간 원리금은 500만원으로 잡았습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>소득 · 대출 조건</th>
                <th className="text-right p-2 font-bold">월 상환액</th>
                <th className="text-right p-2 font-bold">DSR</th>
                <th className="text-right p-2 font-bold">40% 한도</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>연소득 5,000만 · 기존 500만<br /><span className="text-[12px] text-[var(--sub)]">3억 · 4.0% · 30년 원리금균등</span></td>
                <td className="p-2 text-right">1,432,246원</td>
                <td className="p-2 text-right">44.4%</td>
                <td className="p-2 text-right font-bold">261,826,551원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>연소득 7,000만 · 기존 없음<br /><span className="text-[12px] text-[var(--sub)]">4억 · 4.5% · 30년 원리금균등</span></td>
                <td className="p-2 text-right">2,026,741원</td>
                <td className="p-2 text-right">34.7%</td>
                <td className="p-2 text-right font-bold">460,509,371원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>연소득 5,000만 · 기존 500만<br /><span className="text-[12px] text-[var(--sub)]">3억 · 4.0% · 30년 원금균등</span></td>
                <td className="p-2 text-right">1,833,333원</td>
                <td className="p-2 text-right">54.0%</td>
                <td className="p-2 text-right font-bold">204,545,455원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          첫 줄과 셋째 줄은 금액·금리·기간이 같고 <b>상환 방식만 다릅니다</b>.
          원금균등은 초기에 원금을 많이 갚아 월 상환액이 약 40만원 높고, 그만큼 DSR이 44.4%에서 54.0%로 올라
          은행권 40% 기준을 넘습니다. 같은 조건이라도 상환 방식을 바꾸면 한도가 달라집니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          여기에 스트레스 금리 3.0%p를 더하면 어떻게 될까요. 같은 3억원·30년 원리금균등을 7.0%로 계산하면
          월 상환액이 <b>1,995,907원</b>으로 오르고, 기존 대출 500만원을 합한 DSR은 <b>57.9%</b>까지 치솟습니다.
          스트레스 DSR 기준 40%를 맞추는 한도는 <b>약 1억 8,800만원</b>(187,884,460원)으로,
          스트레스 금리 없이 계산한 2억 6,200만원보다 7,400만원 가까이 줄어듭니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">DSR을 낮추는 실전 순서</h2>
        <ol className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-decimal pl-5">
          <li><b>쓰지 않는 마이너스통장 해지</b> — 잔액이 0원이어도 한도 전액이 대출로 잡힙니다. 가장 빠르고 확실한 방법입니다.</li>
          <li><b>금리 높고 만기 짧은 대출부터 상환</b> — 카드론·신용대출은 금리도 높고 규제상 5년 만기로 계산되어 연간 원리금이 큽니다.</li>
          <li><b>신규 대출 만기 늘리기</b> — 30년에서 40년으로 늘리면 월 상환액이 줄어 DSR이 내려갑니다. 총이자는 늘어납니다.</li>
          <li><b>고정금리·혼합형 선택</b> — 고정금리 기간이 길수록 스트레스 금리 적용 비중이 낮아져 한도가 덜 깎입니다.</li>
          <li><b>소득 증빙 정비</b> — 근로자는 원천징수영수증·건강보험료 납부확인서, 사업자는 종합소득세 신고 소득금액이 기준입니다. 프리랜서는 소득이 낮게 인정될 수 있으니 미리 확인하세요.</li>
        </ol>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          한도를 확인했다면 <SeoLink href="/loan">대출 이자 계산기</SeoLink>에서 상환 방식별 총이자를 비교해 보세요.
          상환 방식 차이는 <SeoLink href="/guide/loan-comparison">원리금균등·원금균등 비교 가이드</SeoLink>에 정리했습니다.
          집을 산다면 <SeoLink href="/realestate/acqtax">취득세 계산기</SeoLink>,
          중개보수는 <SeoLink href="/realestate/commission">중개보수 계산기</SeoLink>로 함께 잡아 두세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 틀리는 부분</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>실제 만기로 계산</b> — 규제에서는 신용대출을 통상 5년, 마이너스통장은 한도 전액으로 봅니다. 실제 대출 기간과 달라 DSR 계산기 결과와 차이가 날 수 있습니다.</li>
          <li><b>연소득 기준 착각</b> — 세전 연소득이 아니라 서류로 증빙되는 소득이 기준입니다. 상여나 부수입은 증빙 방식에 따라 반영 정도가 다릅니다.</li>
          <li><b>제외 대출 오해</b> — 서민금융 상품, 300만원 이하 소액 신용대출, 전세자금대출 원금 등은 제외되거나 일부만 반영됩니다. 예외 범위는 정책에 따라 자주 바뀝니다.</li>
          <li><b>금리만 보고 비교</b> — 한도가 남아도 금리가 높으면 총이자가 크게 늘어납니다. 월 상환액과 총이자를 함께 비교하세요.</li>
        </ul>
      </Card>

      <SeoFaq title="DSR, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

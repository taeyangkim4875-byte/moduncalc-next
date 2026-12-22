import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/vat-simplified";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "부가가치세 간이과세 vs 일반과세 계산 (2026)";
const DESC =
  "간이과세 기준이 1억 400만원으로 올라갔다는 사실을 아시나요? 간이과세와 일반과세의 차이, 업종별 부가가치율, 세금 비교 예시와 과세유형 전환 시점까지 정리했습니다.";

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
    q: "매출이 8,000만원이면 간이과세자인가요?",
    a: "예전 기준(8,000만원)으로 알고 있는 분이 많은데, 지금은 직전 연도 공급대가(부가세 포함 매출) 1억 400만원 미만이 간이과세 기준입니다. 부동산임대업과 과세유흥장소는 4,800만원 미만이 기준입니다. 매출이 기준을 넘으면 다음 해 7월 1일부터 일반과세자로 바뀝니다.",
  },
  {
    q: "간이과세자가 세금계산서를 못 끊나요?",
    a: "아니요. 직전 연도 공급대가 4,800만원 이상인 간이과세자는 세금계산서를 발급할 수 있고, 사업자 거래처가 요구하면 발급해야 합니다. 세금계산서 대신 영수증만 발급하는 경우는 직전 연도 공급대가 4,800만원 미만인 간이과세자(또는 첫 과세기간 신규 간이과세자)입니다.",
  },
  {
    q: "간이과세자가 무조건 유리한가요?",
    a: "매출이 크지 않고 매입이 적은 소매·음식점·서비스업이라면 간이가 유리할 수 있습니다. 반대로 인테리어·설비처럼 초기 매입이 크거나 매입세액을 환급받아야 하는 업종은 일반과세가 유리합니다. 거래처가 세금계산서를 요구하는 비중도 함께 따져 보세요.",
  },
  {
    q: "합계금액에서 부가세를 뺄 때 10%를 빼면 안 되나요?",
    a: "안 됩니다. 부가세는 공급가액의 10%이지 합계금액의 10%가 아닙니다. 합계금액 110,000원의 부가세는 110,000 ÷ 11 = 10,000원이고 공급가액은 100,000원입니다. 합계금액에서 10%인 11,000원을 빼면 틀립니다.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="부가가치세 간이과세와 일반과세"
      description="내 기준이 어느 쪽인지, 세금은 얼마 차이 나는지 숫자로 비교합니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "간이과세 vs 일반과세", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">기준은 매출 1억 400만원입니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          부가가치세는 재화나 용역이 거래될 때 창출된 부가가치에 10%를 매기는 세금입니다.
          사업자가 신고·납부하지만 실제 부담자는 최종 소비자라서, 사업자는 받아 둔 부가세를 대신 내주는
          징수 대리인 역할을 합니다. 개인사업자는 매출 규모에 따라 일반과세자와 간이과세자로 나뉩니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>구분</th>
                <th className="text-left p-2 font-bold">일반과세자</th>
                <th className="text-left p-2 font-bold">간이과세자</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>기준</td>
                <td className="p-2">직전 연도 공급대가 <b>1억 400만원 이상</b></td>
                <td className="p-2">직전 연도 공급대가 <b>1억 400만원 미만</b> 개인사업자 (부동산임대업·과세유흥장소는 4,800만원 미만)</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>세액 계산</td>
                <td className="p-2">매출세액 − 매입세액 (실제 10%, 전액 공제)</td>
                <td className="p-2">공급대가 × 업종별 부가가치율(15~40%) × 10% − 매입액 × 0.5%</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>신고</td>
                <td className="p-2">개인은 연 2회(1월·7월)</td>
                <td className="p-2">연 1회(다음 해 1월 25일까지)</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>세금계산서</td>
                <td className="p-2">발급 의무</td>
                <td className="p-2">4,800만원 이상은 발급, 4,800만원 미만은 영수증만 발급·납부 면제</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          공급대가는 부가세가 포함된 금액입니다. 장부에 부가세를 뺀 1억원만 적어 두었다면 공급대가는 1억 1,000만원이어서
          이미 기준을 넘은 셈입니다. 법인은 매출과 관계없이 처음부터 일반과세 대상입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">업종별 부가가치율과 계산 공식</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>업종</th>
                <th className="text-right p-2 font-bold">부가가치율</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>소매업·음식점업·재생용 재료 수집판매업</td><td className="p-2 text-right">15%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>제조업·농림어업·소화물 전문 운송업</td><td className="p-2 text-right">20%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>숙박업</td><td className="p-2 text-right">25%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>건설업·운수창고업·정보통신업·그 밖의 서비스업</td><td className="p-2 text-right">30%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>부동산임대업·전문·과학·기술서비스업·사업지원서비스업</td><td className="p-2 text-right">40%</td></tr>
            </tbody>
          </table>
        </div>
        <SeoFormula>
          <div>간이과세 납부세액 = 공급대가 × 부가가치율 × 10% − 세금계산서 등 매입 공급대가 × 0.5%</div>
          <div>일반과세 납부세액 = 매출세액(공급가액 × 10%) − 매입세액(매입 공급가액 × 10%)</div>
          <div>합계금액 역산: 공급가액 = 합계금액 ÷ 1.1, 부가세 = 합계금액 ÷ 11</div>
        </SeoFormula>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          간이과세자는 매입세액을 전액 공제받지 못하고, 세금계산서 등을 받은 매입액의 <b>0.5%</b>만 빼 줍니다.
          공제할 금액이 납부세액보다 커도 환급은 없습니다. 반면 일반과세자는 매입세액이 매출세액보다 크면 환급을 받습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">같은 매출이라도 세금이 이렇게 다릅니다</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>사례</th>
                <th className="text-right p-2 font-bold">계산</th>
                <th className="text-right p-2 font-bold">납부세액</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>소매업 (15%)<br /><span className="text-[12px] text-[var(--sub)]">공급대가 1억 1,000만원 · 매입 4,400만원</span></td>
                <td className="p-2 text-right">1억 1,000만 × 15% × 10% − 4,400만 × 0.5%</td>
                <td className="p-2 text-right font-bold">1,430,000원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>서비스업 (30%)<br /><span className="text-[12px] text-[var(--sub)]">공급대가 6,000만원 · 매입 1,000만원</span></td>
                <td className="p-2 text-right">6,000만 × 30% × 10% − 1,000만 × 0.5%</td>
                <td className="p-2 text-right font-bold">1,750,000원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>일반과세 예시<br /><span className="text-[12px] text-[var(--sub)]">매출 5,500만(부가세 500만) · 매입 3,300만(부가세 300만)</span></td>
                <td className="p-2 text-right">500만 − 300만</td>
                <td className="p-2 text-right font-bold">2,000,000원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          소매업 사례를 보면 공급대가 1억 1,000만원에 부가세율은 10%지만, 부가가치율 15%를 곱하기 때문에
          실제 납부세액은 1,430,000원으로 매출의 약 1.3% 수준입니다.
          같은 매출이라도 업종별 부가가치율이 15%에서 40%까지 차이 나므로, 내 업종의 비율을 먼저 확인해야 합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">언제 일반과세로 바뀌나</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          올해 매출이 기준을 넘었다고 바로 1월 1일부터 바뀌지는 않습니다.
          <b> 다음 해 7월 1일</b>부터 다음다음 해 6월 30일까지 일반과세자가 됩니다.
          예를 들어 2026년 공급대가가 1억 400만원 이상이면 2027년 7월 1일부터 일반과세자입니다.
          2027년 1~6월은 간이과세자로 남아 2027년 7월 25일까지 신고합니다.
          신규사업자는 사업기간 매출을 12개월로 환산해 판정하므로, 몇 달 장사해도 기준을 넘길 수 있습니다.
        </p>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>배제 업종</b> — 변호사·세무사·회계사·의사 같은 전문직, 도매업, 부동산매매업 등은 매출과 관계없이 간이과세 대상이 아닙니다.</li>
          <li><b>간이→일반 전환 시 재고</b> — 전환일 현재 남은 재고에 대해 일부를 매입세액으로 돌려받을 수 있으니 증빙을 챙겨 두세요.</li>
          <li><b>전환 통지</b> — 세무서가 전환 사실을 통지합니다. 통지를 받은 날이 속한 과세기간까지는 간이과세가 유지되는 경우도 있습니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          부가세 역산과 신고 일정은 <SeoLink href="/tax/vat">부가세 계산기</SeoLink>에서 확인할 수 있습니다.
          사업소득 5월 신고는 <SeoLink href="/guide/freelancer-tax">프리랜서·종합소득세 가이드</SeoLink>에,
          사업주 부담 4대보험은 <SeoLink href="/guide/4-insurance">4대보험 가이드</SeoLink>에 정리했습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 틀리는 부분</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>합계금액의 10%를 부가세로 착각</b> — 110,000원에서 부가세는 10,000원입니다. 계산기로 역산하면 실수하지 않습니다.</li>
          <li><b>옛 기준 8,000만원</b> — 2024년부터 간이과세 기준이 1억 400만원으로 바뀌었습니다. 같은 기준으로 과세 유형을 판단하세요.</li>
          <li><b>받은 부가세를 운영 자금으로 사용</b> — 매출에 포함된 부가세는 내 돈이 아닙니다. 합계금액의 1/11을 별도 계좌에 떼어 두는 습관이 안전합니다.</li>
          <li><b>매입세액 공제 증빙 누락</b> — 세금계산서·카드매출전표·현금영수증(지출증빙)이 있어야 합니다. 접대비, 비영업용 승용차 관련 지출, 면세사업 관련 매입은 증빙이 있어도 공제되지 않습니다.</li>
          <li><b>신고 기한 착각</b> — 개인 일반과세자는 1월 25일·7월 25일, 간이과세자는 다음 해 1월 25일까지입니다. 기한이 주말이면 다음 평일까지입니다.</li>
        </ul>
      </Card>

      <SeoFaq title="부가가치세, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

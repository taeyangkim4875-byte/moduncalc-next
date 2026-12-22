import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/regional-health-insurance";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "건강보험료 지역가입자 계산·줄이는 방법 (2026)";
const DESC =
  "소득이 없어도 나오는 지역가입자 건강보험료. 2026년 보험료율 7.19%, 재산 점수 계산 방식, 피부양자 기준과 보험료를 줄이는 방법을 실제 금액 예시로 정리했습니다.";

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
    q: "소득이 없는데도 건강보험료가 나오나요?",
    a: "네. 지역가입자는 세대 단위로 소득과 재산을 함께 봅니다. 소득이 없어도 재산이 있으면 재산 점수만큼 보험료가 붙고, 소득도 재산도 없으면 소득월액 28만원 이하 세대에 적용되는 최저보험료(2026년 월 20,160원)에 장기요양보험료가 더해집니다.",
  },
  {
    q: "직장을 그만두면 바로 지역가입자로 바뀌나요?",
    a: "퇴직한 다음 날부터 지역가입자 자격이 생길 수 있습니다. 다만 직장가입자의 가족으로 피부양자 등록 요건(소득 연 2,000만원 이하, 재산세 과세표준 5.4억원 이하 등)을 충족하면 피부양자로 남을 수 있고, 조건이 안 되면 지역가입자로 전환됩니다. 65세 미만이고 퇴직 전 보험료가 더 낮았다면 임의계속가입도 검토해 보세요.",
  },
  {
    q: "피부양자 기준은 무엇인가요?",
    a: "소득 합계가 연간 2,000만원 이하여야 하고, 사업소득이 없거나(사업자등록이 없고 사업소득 500만원 이하) 장애인 등 예외에 해당해야 합니다. 재산은 재산세 과세표준 합이 5.4억원 이하여야 하고, 5.4억원을 넘고 9억원 이하라면 연 소득 1,000만원 이하일 때만 인정됩니다. 기혼자는 부부 모두 소득 요건을 충족해야 합니다.",
  },
  {
    q: "보험료가 갑자기 올랐는데 왜 그런가요?",
    a: "소득과 재산은 반영 시점이 다릅니다. 연금소득을 제외한 소득(이자·배당·사업·근로·기타)은 해당 연도 11월부터 다음 해 10월까지, 재산은 6월 1일 기준 과세표준이 그해 11월부터 다음 해 10월까지 반영됩니다. 작년 소득이 늘었거나 재산 과표가 올랐다면 올해 보험료가 오를 수 있습니다.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="지역가입자 건강보험료 계산과 절감"
      description="소득·재산으로 보험료가 어떻게 정해지는지, 줄일 수 있는 제도는 무엇인지 정리합니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "지역가입자 건강보험료", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">지역가입자 보험료는 이렇게 매깁니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          직장가입자는 월급의 7.19%를 회사와 절반씩 나눠 냅니다. 반면 지역가입자는
          <b> 소득 보험료 + 재산 보험료</b>를 전액 본인이 부담합니다. 직장을 그만두거나 프리랜서로 일하면
          소득이 줄어도 재산 때문에 고지액이 생각보다 크게 나오는 경우가 많습니다.
        </p>
        <SeoFormula>
          <div>건강보험료 = 소득월액 × 7.19% + 재산점수 × 211.5원</div>
          <div>소득월액이 28만원 이하이면 소득 부분은 최저보험료 20,160원</div>
          <div>장기요양보험료 = 건강보험료 × 0.9448% ÷ 7.19% (약 13.14%)</div>
          <div>재산점수 = (재산세 과세표준 + 전월세 평가액 − 1억원)을 60등급 점수표로 환산</div>
        </SeoFormula>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-1.5 list-disc pl-5 mt-3">
          <li><b>소득</b> — 사업·이자·배당·기타소득은 100% 반영하고, 근로·연금소득은 50%만 반영합니다. 이자·배당소득은 연 1,000만원을 넘을 때 합산됩니다.</li>
          <li><b>재산</b> — 토지·주택·건축물·선박·항공기의 재산세 과세표준과, 무주택 세대의 전월세 평가액이 <b>(보증금 + 월세 × 40) × 30%</b>로 더해집니다. 자동차는 2024년 2월분부터 빠졌습니다.</li>
          <li><b>기본공제</b> — 재산 합산액에서 <b>1억원</b>을 먼저 뺍니다. 공제 후 0원이면 재산점수도 0점입니다.</li>
          <li><b>상한·하한</b> — 2026년 월 보험료 하한은 20,160원, 상한은 4,591,740원입니다.</li>
        </ul>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">소득·재산별 월 보험료 예시</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          국민건강보험공단의 2026년 부과 기준으로 계산한 예시입니다. 실제 고지액은 세대 합산, 경감, 주택금융부채 공제 등에 따라 달라질 수 있습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>조건</th>
                <th className="text-right p-2 font-bold">소득보험료</th>
                <th className="text-right p-2 font-bold">재산보험료</th>
                <th className="text-right p-2 font-bold">장기요양</th>
                <th className="text-right p-2 font-bold">월 합계</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>소득월 200만 · 재산 과표 1억 5,000만</td>
                <td className="p-2 text-right">143,800원</td>
                <td className="p-2 text-right">56,682원<br /><span className="text-[12px] text-[var(--sub)]">268점</span></td>
                <td className="p-2 text-right">26,343원</td>
                <td className="p-2 text-right font-bold">226,825원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>소득월 200만 · 재산 8,000만</td>
                <td className="p-2 text-right">143,800원</td>
                <td className="p-2 text-right">0원<br /><span className="text-[12px] text-[var(--sub)]">공제로 0원</span></td>
                <td className="p-2 text-right">18,890원</td>
                <td className="p-2 text-right font-bold">162,690원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>소득월 300만 · 재산 과표 2억 8,000만</td>
                <td className="p-2 text-right">215,700원</td>
                <td className="p-2 text-right">118,220원<br /><span className="text-[12px] text-[var(--sub)]">559점</span></td>
                <td className="p-2 text-right">43,870원</td>
                <td className="p-2 text-right font-bold">377,790원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>소득 없음 · 재산 1억 이하</td>
                <td className="p-2 text-right">20,160원<br /><span className="text-[12px] text-[var(--sub)]">최저보험료</span></td>
                <td className="p-2 text-right">0원</td>
                <td className="p-2 text-right">2,640원</td>
                <td className="p-2 text-right font-bold">22,800원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          첫 줄을 직접 따라가 보면, 소득월 200만원 × 7.19% = 143,800원이고 재산 과표 1억 5,000만원에서 1억원을 빼면
          5,000만원이 남아 11등급 268점, 268 × 211.5원 = 56,682원입니다. 둘을 합친 200,482원에 13.14%를 더해
          월 226,825원이 됩니다. 같은 소득이라도 재산 과표가 1억원을 넘느냐에 따라 월 6만원 이상 차이가 납니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">보험료를 줄이는 방법</h2>
        <ol className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-decimal pl-5 mb-3">
          <li><b>피부양자 등록 확인</b> — 직장가입자인 가족이 있다면 피부양자 요건을 확인해 보세요. 소득 합계 연 2,000만원 이하, 재산세 과세표준 5.4억원 이하가 기본이고, 5.4억~9억원 구간은 연 소득 1,000만원 이하여야 합니다.</li>
          <li><b>주택금융부채 공제 신청</b> — 실거주 목적 주택 구입·임차 대출은 공단에 통보하면 재산점수에서 빠집니다. 구입은 공제 한도 5,000만원, 임차는 전월세 평가액 1억 8,000만원 안에서 한도가 없습니다. 신청하지 않으면 자동으로 적용되지 않습니다.</li>
          <li><b>소득 감소 반영</b> — 소득이 크게 줄었다면 공단에 소득 조정을 신청해 반영 시점을 앞당길 수 있습니다. 다음 해 11월을 기다리지 마세요.</li>
          <li><b>세대 분리</b> — 가계와 생계를 달리하면 세대 분리를 신청할 수 있습니다. 다만 조건이 까다로워 실제로 소득·재산을 따로 관리하는 경우가 아니라면 효과가 제한적입니다.</li>
          <li><b>경감 제도</b> — 농어촌 22% 경감, 65세 이상 노인·장애인·한부모 등 경감 고시에 해당하면 신청하세요.</li>
          <li><b>임의계속가입</b> — 퇴직 후 지역가입자 보험료가 퇴직 전 직장보험료보다 높다면, 요건을 갖춘 경우 최대 3년간 퇴직 전 기준으로 납부할 수 있습니다.</li>
        </ol>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          직장가입자로 일할 때 빠지는 4대보험료는 <SeoLink href="/salary/insurance">4대보험 계산기</SeoLink>와
          <SeoLink href="/guide/4-insurance">4대보험 가이드</SeoLink>에서 확인할 수 있습니다.
          프리랜서 소득세는 <SeoLink href="/guide/freelancer-tax">프리랜서 세금 가이드</SeoLink>,
          노후 연금은 <SeoLink href="/guide/national-pension">국민연금 가이드</SeoLink>에 정리했습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 틀리는 부분</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>과세표준과 시세를 혼동</b> — 재산은 집값(시세)이나 공시가격이 아니라 <b>재산세 과세표준</b>으로 계산합니다. 재산세 고지서나 정부24에서 확인하세요.</li>
          <li><b>매출을 소득으로 입력</b> — 사업소득은 매출이 아니라 필요경비를 뺀 소득금액 기준입니다.</li>
          <li><b>세대 합산</b> — 같은 세대에 사는 가족의 소득·재산이 합산됩니다. 자녀 소득이 있으면 보험료가 오릅니다.</li>
          <li><b>피부양자 소급 상실</b> — 소득이 기준을 넘었는데 신고하지 않으면 나중에 자격이 소급 취소되고 보험료를 한꺼번에 물 수 있습니다.</li>
          <li><b>전월세 평가 누락</b> — 무주택 세대도 전월세 금액이 재산으로 평가됩니다. 계약 내용이 실제와 다르면 조정 신청을 하세요.</li>
        </ul>
      </Card>

      <SeoFaq title="지역가입자 건강보험료, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

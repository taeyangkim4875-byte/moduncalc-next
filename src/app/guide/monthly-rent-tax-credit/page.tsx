import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/monthly-rent-tax-credit";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "전월세 전환율 계산과 월세 세액공제 실전 (2026)";
const DESC =
  "전세를 월세로 바꿀 때 법정 전환율은 얼마인지, 월세 세액공제 15~17%를 받으려면 무엇을 챙겨야 하는지. 실제 금액 예시와 조건을 정리했습니다.";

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
    q: "집주인이 법정 전환율보다 높게 월세를 부르면 어떻게 하나요?",
    a: "주택임대차보호법상 법정 전환율을 넘어서 전환한 부분은 효력이 없습니다. 초과분에 대해 반환을 요구할 수 있고, 다투게 되면 주택임대차분쟁조정위원회에 조정을 신청하면 됩니다. 계약서 특약에 '법정 전환율을 적용한다'는 문구를 넣어 두면 분쟁을 줄일 수 있습니다.",
  },
  {
    q: "월세 세액공제는 누구나 받을 수 있나요?",
    a: "총급여 8,000만원 이하(종합소득금액 7,000만원 이하) 무주택 세대주이고, 전용면적 85㎡ 이하 또는 기준시가 4억원 이하 주택에 살아야 합니다. 계약자는 세대주와 같아야 하고, 월세를 실제로 낸 이체 내역이 있어야 합니다.",
  },
  {
    q: "월세 세액공제와 전세자금대출 이자 소득공제를 같이 받을 수 있나요?",
    a: "같은 기간에 두 가지를 중복해서 받을 수 없습니다. 다만 전세를 월세로 바꾸거나 주거를 옮기면서 기간이 겹치지 않으면 각각 받을 수 있으니, 그 해에 어떤 유형을 받는 게 유리한지 비교해 보세요.",
  },
  {
    q: "월세를 현금으로 냈는데 공제받을 수 있나요?",
    a: "월세액을 계좌이체로 낸 내역이나 현금영수증이 있어야 공제받을 수 있습니다. 현금으로 주고 영수증을 받지 않았다면 공제 증빙이 어렵습니다. 집주인 계좌로 이체하고 받은 내용을 남겨 두는 것이 가장 안전합니다.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="전월세 전환율과 월세 세액공제"
      description="전세를 월세로 바꿀 때의 기준과, 월세로 내는 돈의 15~17%를 돌려받는 방법입니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "전월세 전환·월세 세액공제", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">법정 전월세 전환율은 기준금리 + 2%p</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          전세 계약을 월세로 바꾸거나 보증금을 조정할 때 임대인이 적용할 수 있는 비율의 상한은
          <b> 한국은행 기준금리 + 2%p</b>와 <b>연 10%</b> 중 낮은 값입니다.
          한국은행 기준금리가 3.25%(2026년 11월 기준)라면 지금 계약의 상한은 <b>5.25%</b>입니다.
          기준금리가 바뀌면 상한도 함께 바뀌므로, 계약할 때 한국은행 발표를 확인하세요.
        </p>
        <SeoFormula>
          <div>줄어든 보증금 → 월세 = 줄어든 보증금 × 전환율 ÷ 12</div>
          <div>월세 → 전세 환산 = 보증금 + (월세 × 12 ÷ 전환율)</div>
        </SeoFormula>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          예를 들어 전세 3억원을 보증금 1억원으로 낮추면 줄어든 보증금 2억원에 월세가 붙습니다.
          5.25%를 적용하면 2억 × 5.25% ÷ 12 = <b>월 875,000원</b>입니다.
          반대로 보증금 5,000만원에 월 50만원을 받는 반전세는 5,000만원 + (50만 × 12 ÷ 5.25%) = 약 <b>1억 6,429만원</b>의 전세와 같은 조건입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">보증금을 낮추면 월세가 얼마나 오르나</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <SeoLink href="/realestate/convert">전월세 전환 계산기</SeoLink>에 조건을 넣어 나온 값입니다. 법정 상한 5.25%를 적용했습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>전세 → 보증금</th>
                <th className="text-right p-2 font-bold">줄어든 보증금</th>
                <th className="text-right p-2 font-bold">월세 (5.25%)</th>
                <th className="text-right p-2 font-bold">연 환산</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>3억 → 1억</td><td className="p-2 text-right">2억원</td><td className="p-2 text-right font-bold">875,000원</td><td className="p-2 text-right">10,500,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>3억 → 5,000만원</td><td className="p-2 text-right">2억 5,000만원</td><td className="p-2 text-right font-bold">1,093,750원</td><td className="p-2 text-right">13,125,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>4억 → 1억</td><td className="p-2 text-right">3억원</td><td className="p-2 text-right font-bold">1,312,500원</td><td className="p-2 text-right">15,750,000원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          전세 3억원에서 보증금을 1억원으로 낮추면 월세가 87만 5,000원까지 붙습니다.
          월세 부담이 크면 보증금을 높게 유지하는 편이 낫고, 줄어든 보증금으로 연 5.25% 이상 수익을 낼 자신이 있으면
          보증금을 낮추는 선택도 비교해 볼 만합니다. 갱신 때는 직전 임대료의 5% 인상 제한과 법정 전환율이 함께 적용됩니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">월세 세액공제 — 조건과 공제율</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5 mb-3">
          <li><b>소득</b> — 총급여 8,000만원 이하(종합소득금액 7,000만원 이하).</li>
          <li><b>주택</b> — 무주택 세대주. 전용면적 85㎡ 이하 또는 기준시가 4억원 이하.</li>
          <li><b>계약</b> — 임대차계약서의 임차인이 본인이어야 하고, 주민등록상 세대주여야 합니다.</li>
          <li><b>증빙</b> — 월세액을 계좌이체로 낸 내역, 현금영수증, 임대차계약서, 주민등록등본.</li>
        </ul>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>총급여</th>
                <th className="text-right p-2 font-bold">공제율</th>
                <th className="text-right p-2 font-bold">연 한도</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>5,500만원 이하</td><td className="p-2 text-right font-bold">17%</td><td className="p-2 text-right">월세액 1,000만원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>5,500만원 초과 ~ 8,000만원</td><td className="p-2 text-right font-bold">15%</td><td className="p-2 text-right">월세액 1,000만원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          예를 들어 월세 70만원(연 840만원)을 내면 총급여 5,500만원 이하는 840만 × 17% = <b>1,428,000원</b>,
          5,500만원 초과는 840만 × 15% = <b>1,260,000원</b>을 세액공제 받습니다.
          월세가 100만원(연 1,200만원)이면 1,000만원이 한도라 각각 1,700,000원, 1,500,000원입니다.
          월세 세액공제는 낸 세금에서 직접 빼 주므로, 소득세 신고·연말정산 때 빠뜨리면 그대로 손해입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">놓치기 쉬운 부분</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>세대주 요건</b> — 부모와 함께 사는 경우라도 내가 세대주로 등록되어 있어야 합니다. 전입신고를 늦게 하면 공제 기간이 줄어듭니다.</li>
          <li><b>면적·기준시가</b> — 전용 85㎡를 넘으면 기준시가 4억원 이하 요건을 따로 확인해야 합니다.</li>
          <li><b>보증금은 제외</b> — 공제 대상은 월세액뿐입니다. 보증금은 포함되지 않습니다.</li>
          <li><b>중복 불가</b> — 같은 기간 전세자금대출 이자에 대한 소득공제와는 함께 받을 수 없습니다.</li>
          <li><b>계약서 특약</b> — 전환율을 적용한다는 문구를 계약서에 적어 두면 나중에 분쟁을 줄일 수 있습니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          전세 계약 자체의 안전 점검은 <SeoLink href="/guide/jeonse">전세 계약 가이드</SeoLink>에 정리했습니다.
          연말정산 전체 공제 항목은 <SeoLink href="/guide/year-end-tax">연말정산 가이드</SeoLink>,
          내 월급 기준 공제 한도는 <SeoLink href="/salary">연봉 실수령액 계산기</SeoLink>에서 확인하세요.
        </p>
      </Card>


      <Card>
        <h2 className="text-base font-extrabold mb-3">보증금을 올리면 월세를 얼마나 깎아야 하나</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          협상할 때는 <b>법정 전환율 5.25%</b>를 기준으로 계산하면 감이 잡힙니다. 보증금을 1,000만원 올릴 때마다
          월세는 1,000만 × 5.25% ÷ 12 = <b>43,750원</b>씩 줄어드는 것이 기준선입니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>보증금 증액</th>
                <th className="text-right p-2 font-bold">기준 월세 인하액 (5.25%)</th>
                <th className="text-right p-2 font-bold">연 환산</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1,000만원</td><td className="p-2 text-right">43,750원</td><td className="p-2 text-right">525,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>3,000만원</td><td className="p-2 text-right">131,250원</td><td className="p-2 text-right">1,575,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>5,000만원</td><td className="p-2 text-right font-bold">218,750원</td><td className="p-2 text-right">2,625,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1억원</td><td className="p-2 text-right">437,500원</td><td className="p-2 text-right">5,250,000원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          집주인이 &ldquo;보증금 5,000만원 올리는 대신 월세 20만원만 깎아 주겠다&rdquo;고 하면, 법정 기준 218,750원보다
          적게 깎아 주는 것이니 세입자에게 조금 불리합니다. 25만원을 깎아 주겠다면 기준보다 유리합니다.
          이런 비교를 해 두면 협상에서 휘둘리지 않습니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          반대로 보증금을 낮추는 쪽이라면 <SeoLink href="/realestate/convert">전월세 전환 계산기</SeoLink>에서
          양쪽 금액을 나란히 놓고 비교해 보세요. 기준금리가 바뀌면 전환율 상한도 달라지므로
          계약 시점의 한국은행 기준금리를 꼭 확인하세요.
        </p>
      </Card>

      <SeoFaq title="전월세·월세 공제, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

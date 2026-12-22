import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/property-tax";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "재산세·종합부동산세 계산과 절약 (2026)";
const DESC =
  "집을 보유하면 매년 나오는 재산세와 종합부동산세. 2026년 공정시장가액비율, 1세대 1주택 특례세율, 종부세 공제 12억원과 세율표를 실제 예시로 정리했습니다.";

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
    q: "재산세와 종합부동산세는 어떻게 다른가요?",
    a: "재산세는 모든 부동산 소유자에게 부과되는 지방세이고, 종합부동산세는 공제 금액을 초과하는 고가 부동산 소유자에게만 부과되는 국세입니다. 재산세는 7월과 9월에 나눠 내고, 종부세는 12월 1~15일에 냅니다. 종부세를 낼 때 이미 낸 재산세 중 일정액이 공제됩니다.",
  },
  {
    q: "공시가격은 어디서 확인하나요?",
    a: "국토교통부 부동산공시가격 알리미(realtyprice.kr)에서 확인할 수 있습니다. 아파트 등 공동주택 공시가격은 보통 4월경, 단독주택·토지는 5~6월경 발표됩니다. 공시가격에 이의가 있으면 이의신청 기간 안에 신청하세요.",
  },
  {
    q: "1세대 1주택 특례세율은 언제까지 적용되나요?",
    a: "지방세법 제111조의2에 따른 1세대 1주택 특례세율은 2026년 12월 28일까지 성립한 납세의무에 한정된 한시 규정입니다. 재산세 납세의무는 과세기준일인 6월 1일에 성립하므로 2026년분까지는 적용됩니다. 2027년분부터는 연장 입법 여부를 확인해야 합니다.",
  },
  {
    q: "종부세를 한 번에 못 내면 어떻게 하나요?",
    a: "납부세액이 300만원을 초과하면 최대 6개월까지 분납할 수 있습니다. 300만~600만원이면 300만원 초과분을, 600만원 이상이면 50%를 나눠 낼 수 있습니다. 분납 기간에 별도 이자는 붙지 않으니 자금 계획이 어려우면 활용해 보세요.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="재산세와 종합부동산세"
      description="보유한 집에 매년 붙는 두 세금을 공시가격에서 출발해 계산합니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "재산세·종합부동산세", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">재산세 — 과세표준은 공시가격 × 비율</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          재산세는 <b>6월 1일 기준</b>으로 집을 소유한 사람에게 부과됩니다. 과세표준은 시가표준액(공시가격)에
          공정시장가액비율을 곱해 정하고, 주택은 7월과 9월에 절반씩 나눠 냅니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>주택 구분</th>
                <th className="text-left p-2 font-bold">2026년 공정시장가액비율</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>일반 주택(다주택·법인·고가 등)</td><td className="p-2">공시가격의 60%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1세대 1주택 · 공시가격 3억원 이하</td><td className="p-2">43%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1세대 1주택 · 3억원 초과 ~ 6억원 이하</td><td className="p-2">44%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1세대 1주택 · 6억원 초과</td><td className="p-2">45%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          세율은 과세표준 구간에 따라 주택 표준세율 0.1~0.4%가 적용되고,
          공시가격 9억원 이하 1세대 1주택에는 구간별로 0.05%p 낮은 특례세율이 적용됩니다(2026년 성립분까지 한시).
          여기에 세액의 20%인 지방교육세와, 도시지역이면 과세표준의 0.14%인 도시지역분이 함께 붙습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">공시가격 6억원 아파트라면</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          같은 6억원 공시가격이라도 1세대 1주택인지 여부에 따라 이렇게 차이가 납니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>구분</th>
                <th className="text-right p-2 font-bold">1세대 1주택</th>
                <th className="text-right p-2 font-bold">일반(다주택·법인)</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>공정시장가액비율</td><td className="p-2 text-right">44%</td><td className="p-2 text-right">60%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>과세표준</td><td className="p-2 text-right">2억 6,400만원</td><td className="p-2 text-right">3억 6,000만원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>재산세</td><td className="p-2 text-right font-bold">348,000원</td><td className="p-2 text-right font-bold">810,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>지방교육세(20%)</td><td className="p-2 text-right">69,600원</td><td className="p-2 text-right">162,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>도시지역분(0.14%)</td><td className="p-2 text-right">369,600원</td><td className="p-2 text-right">504,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}><b>합계</b></td><td className="p-2 text-right font-bold">787,200원</td><td className="p-2 text-right font-bold">1,476,000원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          1세대 1주택은 공정시장가액비율 44%와 특례세율 덕에 같은 집이라도 재산세 부담이 절반 수준입니다.
          여기서 세액은 지방자치단체 조례에 따라 조금 달라질 수 있습니다.
          1세대 1주택 여부는 신탁된 주택도 위탁자의 주택 수에 가산되는 등 판정 기준이 있으니,
          특례를 받으려면 주민센터나 지자체 세무 부서에 확인하는 편이 확실합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">종합부동산세 — 공시가격 합계가 기준입니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          종부세는 매년 6월 1일 기준으로 보유한 주택의 공시가격 합계가 일정 금액을 넘을 때 부과되는 국세입니다.
          재산세와 별도로 내고, 12월 1~15일에 납부합니다.
        </p>
        <SeoFormula>
          <div>과세표준 = (공시가격 합계 − 공제금액) × 공정시장가액비율 60%</div>
          <div>종부세 = 과세표준 × 누진세율 − 세액공제</div>
          <div>농어촌특별세 = 종부세 × 20%</div>
          <div>납부액 = 종부세 + 농어촌특별세</div>
        </SeoFormula>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-1.5 list-disc pl-5 mt-3">
          <li><b>공제</b> — 1세대 1주택자 12억원, 일반(다주택·법인 등) 9억원.</li>
          <li><b>세율</b> — 과세표준 3억원 이하 0.5%, 3~6억원 0.7%, 6~12억원 1.0%, 12~25억원 1.3%. 그 이상은 1주택과 일반이 갈립니다(25~50억원 1주택 1.5%·일반 2.0%, 50~94억원 2.0%·3.0%, 94억원 초과 2.7%·5.0%).</li>
          <li><b>고령자·장기보유 공제</b> — 만 60세 이상·5년 이상 보유 요건을 갖춘 1세대 1주택자는 두 공제를 합쳐 최대 80%까지 세액을 줄일 수 있습니다.</li>
          <li><b>세부담 상한</b> — 전년보다 1세대 1주택자는 150%, 일반은 300%를 넘지 않습니다.</li>
        </ul>
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>보유 형태 · 공시가격</th>
                <th className="text-right p-2 font-bold">과세표준</th>
                <th className="text-right p-2 font-bold">종부세</th>
                <th className="text-right p-2 font-bold">농특세</th>
                <th className="text-right p-2 font-bold">합계</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1세대 1주택 15억원</td><td className="p-2 text-right">1억 8,000만원</td><td className="p-2 text-right">900,000원</td><td className="p-2 text-right">180,000원</td><td className="p-2 text-right font-bold">1,080,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1세대 1주택 25억원</td><td className="p-2 text-right">7억 8,000만원</td><td className="p-2 text-right">5,400,000원</td><td className="p-2 text-right">1,080,000원</td><td className="p-2 text-right font-bold">6,480,000원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>일반 30억원 <span className="text-[12px] text-[var(--sub)]">(다주택·법인)</span></td><td className="p-2 text-right">12억 6,000만원</td><td className="p-2 text-right">10,380,000원</td><td className="p-2 text-right">2,076,000원</td><td className="p-2 text-right font-bold">12,456,000원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          <SeoLink href="/tax/property">종합부동산세 계산기</SeoLink>에 공시가격 합계를 넣어 나온 결과입니다.
          고령자·장기보유 세액공제와 세부담 상한, 이미 낸 재산세 공제는 반영하지 않았으므로 실제 고지액은 더 낮을 수 있습니다.
          같은 15억원이라도 1주택이면 12억원이 공제되어 108만원이지만, 일반으로 9억원만 공제되면 세액이 230만원을 넘습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">놓치면 손해인 것들</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>합산배제 신고</b> — 등록 임대주택, 사원용 주택, 기숙사 등은 합산배제 신고를 해야 종부세에서 빠집니다. 신고 기간은 매년 9월 16~30일입니다.</li>
          <li><b>공시가격 이의신청</b> — 공시가격이 실제보다 높게 평가됐다고 보면 이의신청 기간에 근거 자료와 함께 신청하세요.</li>
          <li><b>6월 1일 보유 기준</b> — 6월 1일에 잠깐이라도 소유하고 있으면 그해 재산세·종부세 대상입니다. 매매 계획이 있다면 잔금일을 조정하면 세금이 달라집니다.</li>
          <li><b>분납</b> — 종부세가 300만원을 넘으면 최대 6개월 분납이 가능합니다.</li>
          <li><b>양도·증여와 함께</b> — 집을 팔 때 양도세는 <SeoLink href="/guide/capital-gains-tax">양도소득세 가이드</SeoLink>, 넘길 때 증여세는 <SeoLink href="/guide/gift-tax">증여세 가이드</SeoLink>에서 확인하세요.</li>
        </ul>
      </Card>

      <SeoFaq title="보유세, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

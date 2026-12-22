import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/gift-tax";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "증여세 면제한도·세율·신고 절차 완전 정리 (2026)";
const DESC =
  "부모가 자녀에게 얼마까지 세금 없이 줄 수 있는지, 10년 합산 공제 한도와 혼인·출산 공제, 증여세율과 신고 기한, 자주 틀리는 부분을 실제 계산 예시로 정리했습니다.";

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
    q: "10년 합산은 누구를 기준으로 하나요?",
    a: "증여자별로 증여일 소급 10년 안에 같은 사람에게서 받은 재산을 합산합니다. 부모는 한 사람으로 보기 때문에 아버지에게 5,000만원, 어머니에게 5,000만원을 받아도 합산 5,000만원까지만 공제됩니다. 반대로 10년이 지나면 한도가 다시 살아나니, 10년 주기로 나눠 증여하는 방식이 절세에 쓰입니다.",
  },
  {
    q: "혼인·출산 공제는 조건이 무엇인가요?",
    a: "혼인신고일 전후 2년 이내이거나, 자녀의 출생·입양일부터 2년 이내에 직계존속에게 증여받으면 1억원을 추가로 공제받습니다. 성인 자녀라면 기본공제 5,000만원과 합쳐 1억 5,000만원까지 세금 없이 받을 수 있습니다.",
  },
  {
    q: "증여세 신고를 안 하면 어떻게 되나요?",
    a: "증여받은 달의 말일부터 3개월 안에 신고해야 합니다. 기한을 넘기면 기한 내 신고 때 받는 3% 세액공제를 못 받고, 무신고가산세 20%(부정행위는 40%)와 납부지연가산세(1일 0.022%)가 붙습니다. 부동산 취득이나 전세 계약처럼 자금 출처 조사가 따르는 거래에서 적발되는 경우가 많습니다.",
  },
  {
    q: "자녀에게 돈을 빌려주면 증여인가요?",
    a: "가족 간 금전 거래는 원칙적으로 증여로 추정됩니다. 대여로 인정받으려면 차용증을 쓰고 확정일자를 받아 두는 한편, 이자와 원금을 실제로 계좌이체로 주고받은 기록을 남겨야 합니다. 세법상 적정 이자율(2026년 기준 연 4.6%)보다 낮은 이자를 받으면 그 차액이 연 1,000만원을 넘을 때 증여로 보아 과세합니다.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="증여세 면제한도와 신고 절차"
      description="얼마까지 세금 없이 넘길 수 있는지, 넘으면 얼마를 내는지 정리했습니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "증여세 면제한도", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">증여세는 받는 사람이 냅니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          증여세는 재산을 무상으로 받은 <b>수증자</b>가 내는 세금입니다. 다만 가족 간 증여에는 공제 한도가 있어
          그 금액 안에서는 세금이 없습니다. 중요한 건 이 한도가 <b>10년 동안 합산</b>된다는 점입니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>증여자 → 수증자</th>
                <th className="text-right p-2 font-bold">10년 합산 공제 한도</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>배우자 → 배우자</td><td className="p-2 text-right font-bold">6억원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>부모 → 성인 자녀</td><td className="p-2 text-right font-bold">5,000만원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>부모 → 미성년 자녀</td><td className="p-2 text-right font-bold">2,000만원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>기타 친족(형제자매·며느리·사위 등)</td><td className="p-2 text-right font-bold">1,000만원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>혼인·출산 공제(직계존속 → 자녀)</td><td className="p-2 text-right font-bold">1억원 추가</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          혼인·출산 공제를 더하면 성인 자녀가 부모에게서 <b>1억 5,000만원</b>까지 세금 없이 받을 수 있습니다.
          신혼부부가 양가 부모에게서 각자 받으면 최대 3억원까지 비과세 증여가 가능하다는 계산이 나옵니다.
          다만 부모 각자는 별개의 납세의무자여서 공제 한도가 따로 적용됩니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">증여세 계산 공식과 세율</h2>
        <SeoFormula>
          <div>① 과세표준 = 증여재산가액 − 증여재산공제</div>
          <div>② 산출세액 = 과세표준 × 세율 − 누진공제</div>
          <div>③ 신고세액공제 = 산출세액 × 3% (기한 내 신고 시)</div>
          <div>④ 납부세액 = 산출세액 − 신고세액공제</div>
        </SeoFormula>
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>과세표준</th>
                <th className="text-right p-2 font-bold">세율</th>
                <th className="text-right p-2 font-bold">누진공제</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1억원 이하</td><td className="p-2 text-right">10%</td><td className="p-2 text-right">—</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1억~5억원</td><td className="p-2 text-right">20%</td><td className="p-2 text-right">1,000만원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>5억~10억원</td><td className="p-2 text-right">30%</td><td className="p-2 text-right">6,000만원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>10억~30억원</td><td className="p-2 text-right">40%</td><td className="p-2 text-right">1억 6,000만원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>30억원 초과</td><td className="p-2 text-right">50%</td><td className="p-2 text-right">4억 6,000만원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          성인 자녀에게 3억원을 증여하면 공제 5,000만원을 뺀 과세표준이 2억 5,000만원입니다.
          산출세액은 2억 5,000만 × 20% − 1,000만 = 4,000만원, 여기서 신고세액공제 3%(120만원)를 빼면
          최종 납부세액은 <b>3,880만원</b>입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">관계별 계산 예시</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <SeoLink href="/tax/gift">증여세 계산기</SeoLink>에 금액과 관계를 그대로 넣어 나온 결과입니다.
          기한 내 신고 때 받는 신고세액공제 3%까지 반영했습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>증여 관계 · 금액</th>
                <th className="text-right p-2 font-bold">공제</th>
                <th className="text-right p-2 font-bold">과세표준</th>
                <th className="text-right p-2 font-bold">산출세액</th>
                <th className="text-right p-2 font-bold">납부세액</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>성인 자녀 3억원</td>
                <td className="p-2 text-right">5,000만원</td>
                <td className="p-2 text-right">2억 5,000만원</td>
                <td className="p-2 text-right">4,000만원</td>
                <td className="p-2 text-right font-bold">3,880만원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>성인 자녀 1억 5,000만원<br /><span className="text-[12px] text-[var(--sub)]">혼인·출산 공제 적용</span></td>
                <td className="p-2 text-right">1억 5,000만원</td>
                <td className="p-2 text-right">0원</td>
                <td className="p-2 text-right">0원</td>
                <td className="p-2 text-right font-bold">0원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>배우자 9억원</td>
                <td className="p-2 text-right">6억원</td>
                <td className="p-2 text-right">3억원</td>
                <td className="p-2 text-right">5,000만원</td>
                <td className="p-2 text-right font-bold">4,850만원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>미성년 자녀 5,000만원</td>
                <td className="p-2 text-right">2,000만원</td>
                <td className="p-2 text-right">3,000만원</td>
                <td className="p-2 text-right">300만원</td>
                <td className="p-2 text-right font-bold">291만원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          같은 금액이라도 관계와 혼인·출산 여부에 따라 세금이 0원이 되기도 하고 수천만원이 되기도 합니다.
          공제 한도 안이면 신고를 안 해도 되느냐고 묻지만, 나중에 자금 출처를 설명하기 위해
          <b> 한도 이내라도 신고해 두는 편</b>이 안전합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">신고 절차와 자주 틀리는 부분</h2>
        <ol className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-decimal pl-5 mb-3">
          <li><b>기한</b> — 증여받은 달의 말일부터 3개월 이내에 국세청 홈택스에서 신고·납부합니다.</li>
          <li><b>준비 서류</b> — 증여계약서(또는 사실관계 확인서), 이체 내역, 부동산이면 등기사항증명서·감정평가서 등 평가 자료.</li>
          <li><b>신고세액공제</b> — 기한 안에 신고하면 산출세액의 3%를 깎아 줍니다.</li>
          <li><b>납부</b> — 납부세액이 2,000만원을 넘으면 2개월 이내 분납이 가능합니다.</li>
        </ol>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>부모는 한 사람으로 봅니다</b> — 아버지·어머니에게 나눠 받아도 공제는 합산 5,000만원까지입니다.</li>
          <li><b>부동산 증여는 취득세 별도</b> — 증여세와는 별개로 취득세(무상취득 3.5%)가 붙습니다. <SeoLink href="/realestate/acqtax">취득세 계산기</SeoLink>로 확인하세요.</li>
          <li><b>10년 지나면 다시</b> — 공제 한도는 증여일부터 10년을 기준으로 다시 계산됩니다. 자녀가 어릴 때부터 10년마다 나눠 증여하는 전략이 쓰이는 이유입니다.</li>
          <li><b>상속과 비교</b> — 상속개시일 전 10년 안에 상속인에게 증여한 재산은 상속재산에 합산됩니다. 언제 증여하는 게 나은지는 <SeoLink href="/guide/inheritance-tax">상속세 가이드</SeoLink>와 <SeoLink href="/tax/inherit">상속세 계산기</SeoLink>로 함께 비교해 보세요.</li>
        </ul>
      </Card>


      <Card>
        <h2 className="text-base font-extrabold mb-3">10년 주기로 나눠 증여한다면</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          공제 한도가 증여일부터 10년 단위로 다시 살아나기 때문에, 자녀가 어릴 때부터 10년마다 나눠 증여하는 방식이
          자주 쓰입니다. 부모 한 사람이 성인 자녀에게 줄 때를 예로 들면 이렇습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>시점</th>
                <th className="text-right p-2 font-bold">증여액</th>
                <th className="text-right p-2 font-bold">증여세</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>2026년</td><td className="p-2 text-right">5,000만원</td><td className="p-2 text-right font-bold">0원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>2036년 (10년 경과)</td><td className="p-2 text-right">5,000만원</td><td className="p-2 text-right font-bold">0원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>2046년 (10년 경과)</td><td className="p-2 text-right">5,000만원</td><td className="p-2 text-right font-bold">0원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>혼인 시점 (혼인신고 전후 2년)</td><td className="p-2 text-right">1억 5,000만원</td><td className="p-2 text-right font-bold">0원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          중요한 것은 <b>10년 안에 나눠 받으면 합산</b>된다는 점입니다. 2026년에 3,000만원, 2029년에 3,000만원을 받으면
          합계 6,000만원에서 공제 5,000만원을 뺀 1,000만원이 과세 대상입니다.
          또 부모가 한 사람으로 취급되므로 아버지와 어머니에게 나눠 받아도 합산 5,000만원까지가 한 번의 공제입니다.
          증여할 재산의 가치가 오를 것 같다면 낮을 때 미리 증여하는 편이 유리하고,
          반대로 상속으로 넘길 계획이라면 상속개시일 전 10년 안의 증여는 상속재산에 합산된다는 점을 함께 따져야 합니다.
        </p>
      </Card>

      <SeoFaq title="증여세, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

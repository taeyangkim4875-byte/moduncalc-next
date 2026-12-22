import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/inheritance-tax";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "상속세 공제·세율·신고 절차 (2026)";
const DESC =
  "상속재산이 얼마면 상속세가 나오는지, 일괄공제 5억원과 배우자상속공제, 10~50% 누진세율, 신고 기한과 사전증여 비교까지 실제 계산 예시로 정리했습니다.";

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
    q: "상속재산이 10억원이면 상속세를 얼마 내나요?",
    a: "배우자와 자녀가 있는 경우라면 일괄공제 5억원과 배우자상속공제(최소 5억원)를 합쳐 10억원이 공제되어 과세표준이 0원이 될 수 있습니다. 다만 배우자가 없으면 일괄공제 5억원만 적용되어 10억원 기준으로 약 2억 3,280만원의 세금이 나옵니다. 배우자 유무가 세액을 크게 바꿉니다.",
  },
  {
    q: "배우자상속공제는 얼마까지 받을 수 있나요?",
    a: "배우자가 실제로 상속받은 금액을 한도로 하되 최소 5억원, 최대 30억원까지 공제됩니다. 법정상속분(배우자 1.5, 자녀 1인당 1)을 넘어서는 공제는 받을 수 없고, 배우자가 상속을 포기하면 공제도 사라집니다.",
  },
  {
    q: "부모가 돌아가시기 전에 증여하면 유리한가요?",
    a: "재산 가치가 계속 오를 것으로 보이면 미리 증여하는 편이 유리할 수 있습니다. 다만 상속개시일 전 10년 안에 상속인에게 증여한 재산은 상속재산에 합산되므로, 시점과 금액을 나눠 계획해야 합니다. 상속세에는 일괄공제·배우자공제 등 공제 폭이 커서 10억원 안팎이면 상속이 유리할 수도 있습니다.",
  },
  {
    q: "상속세 신고 기한은 언제인가요?",
    a: "피상속인이 사망한 날이 속한 달의 말일부터 6개월 이내입니다. 외국에 주소를 둔 상속인이 있으면 9개월입니다. 기한 안에 신고하면 산출세액의 3%를 세액공제 받고, 넘기면 무신고가산세 20%와 납부지연가산세가 붙습니다.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="상속세 공제와 세율, 신고 절차"
      description="상속재산·배우자·자녀 수에 따라 세금이 어떻게 달라지는지 정리했습니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "상속세 공제·세율", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">상속세는 전체 재산에 한 번에 붙습니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          상속세는 돌아가신 분의 재산을 물려받은 사람들이 내는 세금입니다.
          상속재산에서 채무·장례비·공과금을 뺀 값에 공제를 적용한 뒤, 10~50%의 누진세율을 한 번에 적용합니다.
          증여세처럼 받는 사람별로 나누지 않고 <b>상속재산 전체를 합쳐</b> 계산하는 점이 다릅니다.
        </p>
        <SeoFormula>
          <div>① 상속세 과세가액 = 상속재산 − 채무·장례비·공과금</div>
          <div>② 과세표준 = 과세가액 − 각종 공제(일괄공제·배우자공제 등)</div>
          <div>③ 산출세액 = 과세표준 × 세율 − 누진공제</div>
          <div>④ 납부세액 = 산출세액 − 신고세액공제(3%) 등 세액공제</div>
        </SeoFormula>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          세율은 증여세와 같은 5단계입니다. 과세표준 1억원 이하 10%, 5억원 이하 20%(누진공제 1,000만원),
          10억원 이하 30%(6,000만원), 30억원 이하 40%(1억 6,000만원), 30억원 초과 50%(4억 6,000만원)입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">알아두면 세금이 크게 달라지는 공제</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>공제</th>
                <th className="text-left p-2 font-bold">내용</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>일괄공제</td>
                <td className="p-2"><b>5억원</b>. 기초공제 2억원 + 자녀 1인당 5,000만원과 비교해 큰 금액이 적용됩니다.</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>배우자상속공제</td>
                <td className="p-2">배우자가 실제 상속받은 금액 한도로 <b>최소 5억원, 최대 30억원</b>. 법정상속분을 넘을 수 없습니다.</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>금융재산공제</td>
                <td className="p-2">금융재산이 2,000만원 이하면 100%, 2,000만~1억원이면 20%, 1억원 초과면 2,000만원.</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>동거주택공제</td>
                <td className="p-2">10년 이상 함께 살던 무주택 자녀가 주택을 물려받으면 최대 6억원.</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>미성년자·장애인 공제</td>
                <td className="p-2">미성년자는 성년까지 연 1,000만원, 장애인은 기대여명까지 연 1,000만원(최대 30년).</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          공제 항목이 많아 보이지만 실제로 큰 차이를 만드는 건 <b>배우자 유무와 배우자가 얼마나 상속받는지</b>입니다.
          배우자상속공제는 배우자가 실제로 받은 금액까지만 인정되므로, 배우자가 포기하거나 다른 상속인에게 모두 넘기면 공제도 사라집니다.
          계산기는 배우자공제를 법정상속분 기준으로 계산하고, 금융재산공제·동거주택공제 등은 반영하지 않습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">상속재산 규모별 계산 예시</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <SeoLink href="/tax/inherit">상속세 계산기</SeoLink>에 상속재산·채무·배우자 유무·자녀 수를 그대로 넣어 나온 결과입니다.
          배우자공제는 법정상속분(배우자 1.5, 자녀 1인당 1)을 기준으로 계산하고, 기초공제와 일괄공제 중 큰 금액을 적용했습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>상속재산 · 상속인</th>
                <th className="text-right p-2 font-bold">공제 합계</th>
                <th className="text-right p-2 font-bold">과세표준</th>
                <th className="text-right p-2 font-bold">산출세액</th>
                <th className="text-right p-2 font-bold">납부세액</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>10억원<br /><span className="text-[12px] text-[var(--sub)]">배우자 + 자녀 2명</span></td>
                <td className="p-2 text-right">10억원</td>
                <td className="p-2 text-right">0원</td>
                <td className="p-2 text-right">0원</td>
                <td className="p-2 text-right font-bold">0원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>15억원<br /><span className="text-[12px] text-[var(--sub)]">배우자 없음 · 자녀 2명</span></td>
                <td className="p-2 text-right">5억원</td>
                <td className="p-2 text-right">10억원</td>
                <td className="p-2 text-right">2억 4,000만원</td>
                <td className="p-2 text-right font-bold">2억 3,280만원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>20억원<br /><span className="text-[12px] text-[var(--sub)]">배우자 + 자녀 1명</span></td>
                <td className="p-2 text-right">17억원</td>
                <td className="p-2 text-right">3억원</td>
                <td className="p-2 text-right">5,000만원</td>
                <td className="p-2 text-right font-bold">4,850만원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>15억원 · 채무 1억원<br /><span className="text-[12px] text-[var(--sub)]">배우자 + 자녀 2명</span></td>
                <td className="p-2 text-right">11억원</td>
                <td className="p-2 text-right">3억원</td>
                <td className="p-2 text-right">5,000만원</td>
                <td className="p-2 text-right font-bold">4,850만원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          첫 줄처럼 10억원이면 일괄공제 5억원과 배우자공제 5억원이 겹쳐 과세표준이 0원이 됩니다.
          반대로 배우자가 없는 15억원은 5억원만 공제되어 2억 3,280만원을 내야 합니다.
          같은 재산이라도 배우자가 있는지에 따라 세액이 수억원 단위로 달라지는 이유입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">신고와 납부, 그리고 사전증여</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5 mb-3">
          <li><b>신고 기한</b> — 사망한 날이 속한 달의 말일부터 6개월(외국 거주 상속인 있으면 9개월)입니다. 기한 내 신고하면 산출세액의 3%를 공제받습니다.</li>
          <li><b>납부 자금</b> — 부동산 비중이 높으면 현금 납부가 어렵습니다. 납부세액이 2,000만원을 넘으면 연부연납·물납 제도를 활용할 수 있으니 관할 세무서에 상담하세요.</li>
          <li><b>부동산 평가</b> — 공시가격으로 신고하더라도 세무서가 유사 매매사례가로 재평가할 수 있습니다. 10억원 이상 부동산이면 감정평가를 검토할 만합니다.</li>
          <li><b>사전증여 합산</b> — 상속개시일 전 10년 안에 상속인에게 증여한 재산은 상속재산에 합산됩니다. 반대로 그보다 이른 증여는 합산되지 않습니다.</li>
          <li><b>증여와 비교</b> — 증여세는 수증자별로 세율 구간을 나눌 수 있습니다. <SeoLink href="/guide/gift-tax">증여세 면제한도 가이드</SeoLink>와 <SeoLink href="/tax/gift">증여세 계산기</SeoLink>로 함께 비교해 보세요.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          상속받은 부동산의 취득세는 <SeoLink href="/realestate/acqtax">취득세 계산기</SeoLink>에서 확인할 수 있고,
          보유 중인 집의 재산세·종합부동산세는 <SeoLink href="/guide/property-tax">보유세 가이드</SeoLink>에 정리했습니다.
          상속세는 사안마다 금액 차이가 커서, 10억원을 넘는다면 세무사 상담을 받는 편이 안전합니다.
        </p>
      </Card>

      <SeoFaq title="상속세, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

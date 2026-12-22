import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/capital-gains-tax";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "1세대1주택 양도소득세 비과세·장기보유특별공제 실전 (2026)";
const DESC =
  "12억원 이하 1세대1주택은 세금이 0원인 이유, 12억원을 넘을 때 과세대상 차익을 계산하는 법, 보유·거주 기간별 장기보유특별공제와 양도세 신고 절차까지 정리했습니다.";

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
    q: "1세대 1주택이면 양도금액이 20억이어도 비과세인가요?",
    a: "아니요. 1세대 1주택 비과세는 양도가액이 12억원 이하일 때 전액 적용됩니다. 12억원을 넘으면 고가주택으로 보아, 양도차익 전체가 아니라 12억원 초과분에 대응하는 부분만 과세합니다. 예를 들어 15억원에 팔아 5억원의 차익이 났다면 5억원 × (15억 − 12억) ÷ 15억 = 1억원이 과세대상이 됩니다.",
  },
  {
    q: "장기보유특별공제는 얼마나 받을 수 있나요?",
    a: "일반 부동산은 3년 이상 보유 시 연 2%씩 최대 30%(15년)입니다. 1세대 1주택은 보유 기간 연 4%(최대 40%)와 거주 기간 연 4%(최대 40%)를 합쳐 최대 80%까지 공제받습니다. 거주 공제는 실제로 그 집에 거주한 기간으로 계산하므로, 오래 전세를 놓았다면 공제가 줄어듭니다.",
  },
  {
    q: "일시적 2주택도 비과세를 받을 수 있나요?",
    a: "종전 주택을 취득한 지 1년이 지난 뒤 새 주택을 취득하고, 새 주택 취득일부터 3년 안에 종전 주택을 양도하면 1세대 1주택 비과세를 적용받습니다. 다만 2026년 하반기 시행령 개정으로 조정대상지역 일시적 2주택의 요건이 일부 강화됐으니, 지역과 취득 시점을 확인해 국세청에 문의하시는 편이 안전합니다.",
  },
  {
    q: "양도세 신고 기한은 언제인가요?",
    a: "양도일(잔금 지급일과 등기접수일 중 빠른 날)이 속한 달의 말일부터 2개월 안에 예정신고·납부해야 합니다. 같은 해에 여러 건을 양도했다면 다음 해 5월에 확정신고로 합산 정산합니다. 기한을 넘기면 무신고가산세 20%와 납부지연가산세가 붙습니다.",
  },
  {
    q: "부부 공동명의는 무조건 유리한가요?",
    a: "양도세만 보면 유리한 경우가 많습니다. 기본공제 250만원이 각자 적용되고, 차익이 절반씩 나뉘어 과세표준이 낮아지기 때문입니다. 다만 공동명의로 바꾸는 과정에서 증여세와 취득세가 발생할 수 있으니, 세금을 합쳐 비교해야 합니다.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="1세대 1주택 양도소득세 비과세와 장기보유특별공제"
      description="12억원 기준, 장특공제, 단기세율, 신고 기한을 실제 숫자로 확인합니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "양도소득세 비과세", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">양도세는 팔아서 남은 차익에 붙습니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          양도소득세는 집을 판 금액 전체가 아니라 <b>사고팔아서 남은 이익</b>에 매기는 세금입니다.
          손해를 보고 팔았다면 세금이 없습니다. 세액을 좌우하는 것은 크게 네 가지입니다.
        </p>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>보유기간</b> — 2년 미만 주택은 1년 미만 70%, 1~2년 60%의 단기세율이 적용됩니다. 지방소득세를 더하면 77%, 66%입니다.</li>
          <li><b>1세대 1주택 여부</b> — 2년 이상 보유(취득 당시 조정대상지역이면 2년 거주)하고 양도가 12억원 이하이면 양도차익 전액이 비과세입니다.</li>
          <li><b>장기보유특별공제</b> — 오래 보유할수록 과세대상 차익에서 빼 주는 제도입니다.</li>
          <li><b>필요경비</b> — 취득세, 중개보수, 법무사 비용, 발코니 확장처럼 집의 가치를 높인 자본적 지출은 차익에서 뺄 수 있습니다.</li>
        </ul>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">양도세 계산 순서</h2>
        <SeoFormula>
          <div>① 양도차익 = 양도가액 − 취득가액 − 필요경비</div>
          <div>② 12억 초과 1세대1주택 과세대상 차익 = 양도차익 × (양도가액 − 12억) ÷ 양도가액</div>
          <div>③ 양도소득금액 = 과세대상 차익 − 장기보유특별공제</div>
          <div>④ 과세표준 = 양도소득금액 − 기본공제 250만원(연 1회)</div>
          <div>⑤ 산출세액 = 과세표준 × 세율(기본세율 6~45% 또는 단기세율)</div>
          <div>⑥ 총 납부세액 = 산출세액 + 지방소득세(산출세액의 10%)</div>
        </SeoFormula>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          1세대 1주택이라도 12억원을 넘기면 차익 전체가 아닌 <b>12억 초과분에 해당하는 비율만</b> 과세대상이 됩니다.
          여기에 보유·거주 기간에 따른 장기보유특별공제까지 빼면 실제 세액은 크게 줄어듭니다.
          12억원은 양도가액 기준이고, 취득가액이나 차익 기준이 아니라는 점을 헷갈리지 마세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">장기보유특별공제율</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>구분</th>
                <th className="text-left p-2 font-bold">공제율</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>일반 부동산</td>
                <td className="p-2">3년 이상 보유 시 연 2%, 최대 30%(15년)</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>1세대 1주택</td>
                <td className="p-2">보유 연 4%(최대 40%) + 거주 연 4%(최대 40%) = <b>최대 80%</b>(보유·거주 각 10년 이상)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          1세대 1주택 공제율을 실제 기간으로 보면 이렇습니다. 보유 5년·거주 5년이면 20% + 20% = 40%,
          보유 10년·거주 10년이면 40% + 40% = 80%입니다. 보유만 5년이고 거주 기간이 없으면 20%에 그칩니다.
          전세를 놓고 다른 곳에 살았다면 거주 공제가 빠지므로 세금이 예상보다 많이 나올 수 있습니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          <b>주의</b> — 2년 미만 보유 주택과 다주택자 중과 대상 주택은 장기보유특별공제를 받지 못합니다.
          다주택자 중과는 2026년 5월 9일 유예가 끝나 다시 적용 중이고, 2026년 말 소득세법 개정으로 중과 가산세율의
          한시 완화 규정이 마련되어 시행을 앞두고 있습니다. 다주택자라면 양도 전에 국세청 홈택스 모의계산과
          최신 시행령을 꼭 확인하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">조건별 계산 예시</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <SeoLink href="/realestate/transfer">양도소득세 계산기</SeoLink>에 매수가·매도가·보유기간·1세대 1주택 여부를 넣어 나온 결과입니다.
          필요경비는 반영하지 않았고, 지방소득세 10%까지 더한 금액입니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>매수 → 매도 · 조건</th>
                <th className="text-right p-2 font-bold">과세대상 차익</th>
                <th className="text-right p-2 font-bold">장특공제</th>
                <th className="text-right p-2 font-bold">과세표준</th>
                <th className="text-right p-2 font-bold">총 납부세액</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>5억 → 8억<br /><span className="text-[12px] text-[var(--sub)]">다주택 · 2년 이상 보유</span></td>
                <td className="p-2 text-right">3억원</td>
                <td className="p-2 text-right">9,000만원</td>
                <td className="p-2 text-right">2억 750만원</td>
                <td className="p-2 text-right font-bold">64,801,000원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>10억 → 15억<br /><span className="text-[12px] text-[var(--sub)]">1세대1주택 · 2년 이상 보유</span></td>
                <td className="p-2 text-right">1억원<br /><span className="text-[12px] text-[var(--sub)]">12억 초과분만</span></td>
                <td className="p-2 text-right">8,000만원</td>
                <td className="p-2 text-right">1,750만원</td>
                <td className="p-2 text-right font-bold">1,501,500원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>5억 → 8억<br /><span className="text-[12px] text-[var(--sub)]">1세대1주택 · 2년 이상 보유</span></td>
                <td className="p-2 text-right font-bold" colSpan={3}>양도가액 12억원 이하 — 비과세</td>
                <td className="p-2 text-right font-bold">0원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>5억 → 8억<br /><span className="text-[12px] text-[var(--sub)]">다주택 · 1년 미만 보유</span></td>
                <td className="p-2 text-right">3억원</td>
                <td className="p-2 text-right">0원</td>
                <td className="p-2 text-right">2억 9,750만원</td>
                <td className="p-2 text-right font-bold">147,262,500원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          같은 3억원 차익인데 2년 이상 보유하면 6,480만원, 1년 미만이면 계산기 기준 1억 4,726만원으로 두 배 넘게 차이 납니다.
          다만 계산기는 1년 미만 보유도 기본세율 최고 구간(45%)으로 계산합니다. 법정 단기세율은 70%(지방세 포함 77%)라
          실제 세액은 더 클 수 있으니, 1~2년 안에 팔 계획이라면 홈택스 모의계산으로 확인하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">신고 전에 챙길 것</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>필요경비 증빙</b> — 취득세 영수증, 중개보수 영수증, 법무사 비용, 자본적 지출(확장·새시 교체·난방시설 교체) 증빙을 모아 두세요. 도배·장판·보일러 수리 같은 수익적 지출은 인정되지 않습니다.</li>
          <li><b>취득가액 확인</b> — 실거래가로 신고한 적이 없다면 매매계약서, 계좌이체 내역, 취득세 납부서로 증명해야 합니다.</li>
          <li><b>기본공제 250만원</b> — 1년에 한 번만 적용되므로, 같은 해 두 건을 팔았다면 한쪽에만 넣을 수 있습니다.</li>
          <li><b>신고 기한</b> — 양도일이 속한 달의 말일부터 2개월 이내입니다. 잔금일이 지난 뒤 서류를 모으느라 놓치는 경우가 많습니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          매도 후 새 집을 살 때는 <SeoLink href="/realestate/acqtax">취득세 계산기</SeoLink>,
          중개보수는 <SeoLink href="/realestate/commission">중개보수 계산기</SeoLink>로 함께 확인하세요.
          증여로 주택을 넘길 계획이라면 <SeoLink href="/guide/gift-tax">증여세 가이드</SeoLink>,
          보유세는 <SeoLink href="/guide/property-tax">재산세·종합부동산세 가이드</SeoLink>에서 다룹니다.
          주식 등 다른 자산의 양도세는 <SeoLink href="/guide/investment-tax">주식·ETF 세금 가이드</SeoLink>를 참고하세요.
        </p>
      </Card>

      <SeoFaq title="양도소득세, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

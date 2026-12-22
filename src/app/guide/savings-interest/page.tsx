import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/savings-interest";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "적금·예금 이자 계산과 세금 15.4% (2026)";
const DESC =
  "월 100만원씩 1년 적금에 4% 이자를 받으면 왜 48만원이 아니라 26만원일까요. 적금과 예금의 이자 계산 차이, 이자소득세 15.4%, 비과세·세금우대와 만기 수령액 예시를 정리했습니다.";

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
    q: "적금 이자가 예금보다 적은 이유가 무엇인가요?",
    a: "은행 적금은 월 단위 단리 방식이라 납입한 돈마다 예치된 개월 수만큼만 이자가 붙습니다. 첫 달에 넣은 돈은 12개월치, 마지막 달에 넣은 돈은 1개월치만 이자를 받습니다. 연 4% 1년 적금의 체감 수익률은 표면 금리의 절반가량입니다. 같은 금리라면 목돈을 맡기는 예금이 이자가 훨씬 많습니다.",
  },
  {
    q: "이자소득세는 얼마이고 언제 떼나요?",
    a: "일반 과세 기준 이자소득세는 소득세 14%에 지방소득세 1.4%를 더해 15.4%입니다. 만기 때 이자에서 원천징수된 뒤 입금되므로, 통장에 찍히는 금액은 세전 이자보다 적습니다. 만기 전에 중도해지해도 이자에 대해 같은 세율이 붙습니다.",
  },
  {
    q: "비과세로 이자를 받을 수 있는 방법이 있나요?",
    a: "대표적으로 비과세 종합저축(만 65세 이상 등 요건을 갖춘 경우 5,000만원 한도)과 청년도약계좌 같은 정책 상품이 있습니다. ISA도 일정 한도까지 비과세 혜택이 있지만 3년 의무 가입이라 중도 해지 시 혜택이 회수됩니다. 어떤 상품에 가입할 수 있는지는 금융사와 조건을 확인하세요.",
  },
  {
    q: "이자소득이 많으면 세금이 더 붙나요?",
    a: "이자와 배당을 합친 금융소득이 연간 2,000만원을 넘으면 금융소득종합과세 대상이 되어 다른 소득과 합산해 6.6~49.5%의 누진세율로 과세됩니다. 이때 이미 원천징수된 15.4%는 기납부세액으로 빼 줍니다. 금융소득이 2,000만원을 넘어갈 것 같다면 종합소득세 계산기로 미리 확인해 보세요.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="적금·예금 이자와 세금"
      description="만기 수령액이 생각보다 적은 이유와 세금을 줄이는 방법을 정리했습니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "적금·예금 이자 계산", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">적금 이자가 절반쯤으로 느껴지는 이유</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          연 4% 적금에 매달 100만원씩 1년을 넣으면 원금 1,200만원에 이자 48만원을 기대하기 쉽습니다.
          실제 세전 이자는 <b>26만원</b> 수준입니다. 은행 적금은 <b>월 단리</b> 방식이라 납입한 돈마다
          예치된 개월 수만큼만 이자가 붙기 때문입니다.
        </p>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-1.5 list-disc pl-5">
          <li>첫 달에 넣은 100만원은 12개월치 이자를 받습니다.</li>
          <li>둘째 달에 넣은 돈은 11개월치, 셋째 달은 10개월치…</li>
          <li>마지막 달에 넣은 돈은 1개월치 이자만 받습니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          즉 표시된 금리는 평균 약 6.5개월 예치에 적용되는 셈이라 체감 수익률이 표면 금리의 절반가량이 됩니다.
          같은 금리라면 목돈을 한 번에 맡기는 예금이 적금보다 이자가 훨씬 많습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">계산 공식과 세금</h2>
        <SeoFormula>
          <div><b>적금</b> 세전 이자 = 월납입액 × (연이율 ÷ 12) × n × (n + 1) ÷ 2</div>
          <div><b>예금</b> 세전 이자 = 원금 × 연이율 × (n ÷ 12)</div>
          <div>이자소득세 = 세전 이자 × 세율 (일반 15.4% · 세금우대 9.5% · 비과세 0%)</div>
          <div>만기 수령액 = 원금 합계 + (세전 이자 − 이자소득세)</div>
        </SeoFormula>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          이자소득세 15.4%는 소득세 14%에 지방소득세 1.4%를 더한 값입니다.
          적금 12개월이면 (n × (n+1) ÷ 2) = 78이 되어 월납입액 × 월이율 × 78이 이자가 됩니다.
          월 100만원, 연 3.5%라면 1,000,000 × (0.035 ÷ 12) × 78 = 227,500원입니다.
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>상품 · 조건</th>
                <th className="text-right p-2 font-bold">원금 합계</th>
                <th className="text-right p-2 font-bold">세전 이자</th>
                <th className="text-right p-2 font-bold">이자소득세</th>
                <th className="text-right p-2 font-bold">만기 수령액</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>적금 월 100만 · 3.5% · 12개월</td><td className="p-2 text-right">12,000,000원</td><td className="p-2 text-right">227,500원</td><td className="p-2 text-right">35,035원</td><td className="p-2 text-right font-bold">12,192,465원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>예금 1,000만 · 3.5% · 12개월</td><td className="p-2 text-right">10,000,000원</td><td className="p-2 text-right">350,000원</td><td className="p-2 text-right">53,900원</td><td className="p-2 text-right font-bold">10,296,100원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>적금 월 50만 · 4.0% · 24개월<br /><span className="text-[12px] text-[var(--sub)]">세금우대(9.5%)</span></td><td className="p-2 text-right">12,000,000원</td><td className="p-2 text-right">500,000원</td><td className="p-2 text-right">47,500원</td><td className="p-2 text-right font-bold">12,452,500원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>적금 월 100만 · 3.5% · 12개월<br /><span className="text-[12px] text-[var(--sub)]">비과세</span></td><td className="p-2 text-right">12,000,000원</td><td className="p-2 text-right">227,500원</td><td className="p-2 text-right">0원</td><td className="p-2 text-right font-bold">12,227,500원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          같은 1,200만원을 1년 넣어도 적금(12,192,465원)과 예금(연 3.5% 기준 12,355,320원)의 만기 금액이 다릅니다.
          세금우대나 비과세 상품은 이 차이를 더 벌려 줍니다.
          <SeoLink href="/savings/interest">적금 이자 계산기</SeoLink>에서 납입액·금리·기간을 바꿔 가며 비교해 보세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">복리와 72의 법칙</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          1,000만원을 연 7% 복리로 10년 굴리면 약 1,970만원이 됩니다. 단리로 계산한 1,700만원보다 270만원 가까이 많습니다.
          이자에 다시 이자가 붙는 효과입니다. <b>72의 법칙</b>으로 얼마나 걸리는지 어림해 볼 수 있습니다.
        </p>
        <SeoFormula>
          <div>원금이 2배가 되는 기간 ≈ 72 ÷ 연 수익률(%)</div>
          <div>연 7% → 약 10.3년, 연 4% → 약 18년</div>
        </SeoFormula>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          목돈을 한 번에 맡기는 예금·채권은 이자에 다시 이자가 붙도록 재투자해야 복리 효과가 나옵니다.
          매달 적립하는 적금은 기간이 길어질수록 초기 납입금의 복리 효과가 커집니다.
          <SeoLink href="/daily/compound">복리 계산기</SeoLink>에서 기간별 결과를 비교해 볼 수 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">알아두면 챙기는 것들</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>예금자보호 1억원</b> — 2025년 9월 1일부터 은행·저축은행·상호금융의 예·적금은 원금과 이자를 합쳐 금융기관별 1인당 1억원까지 보호됩니다. 한 기관에 몰아 두기보다 나눠 두면 보호 한도를 넓힐 수 있습니다.</li>
          <li><b>중도해지</b> — 만기 전에 깨면 약정 금리보다 낮은 중도해지 이율이 적용됩니다. 목돈 일부만 빼는 부분해지가 가능한지 확인하세요.</li>
          <li><b>금융소득 2,000만원</b> — 이자·배당 합계가 연 2,000만원을 넘으면 종합과세됩니다. <SeoLink href="/tax/income">종합소득세 계산기</SeoLink>로 미리 확인하세요.</li>
          <li><b>청년 저축 상품</b> — 청년도약계좌·청년미래적금은 정부기여금과 비과세 혜택이 있습니다. <SeoLink href="/guide/doyak-vs-mirae">도약 vs 미래적금 가이드</SeoLink>에서 비교해 보세요.</li>
          <li><b>세후 수령액으로 비교</b> — 금리만 보고 고르지 말고, 과세 유형까지 반영한 세후 수령액으로 비교해야 합니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          노후 자금을 더 길게 운용하려면 <SeoLink href="/guide/fire-retirement">FIRE 조기 은퇴 가이드</SeoLink>를,
          퇴직금 운용은 <SeoLink href="/guide/retirement-pension-tax">퇴직금·IRP 세금 가이드</SeoLink>를 참고하세요.
          투자 수익에 붙는 세금은 <SeoLink href="/guide/investment-tax">주식·ETF 세금 가이드</SeoLink>에 정리했습니다.
        </p>
      </Card>

      <SeoFaq title="적금·예금, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

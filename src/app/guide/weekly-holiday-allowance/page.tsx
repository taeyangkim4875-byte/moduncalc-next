import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/weekly-holiday-allowance";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "주휴수당·연장근로수당 계산 실전 사례 (2026)";
const DESC =
  "2026년 최저시급 10,320원 기준으로 주휴수당 계산법과 조건, 8시간 상한, 연장·야간·휴일 가산수당 50%까지 실제 근무 시간으로 계산한 예시로 정리했습니다.";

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
    q: "주휴수당을 안 주면 어떻게 대응해야 하나요?",
    a: "주휴수당은 근로기준법에 정한 법정 수당이라 받지 않기로 합의해도 무효입니다. 사업주가 주지 않으면 임금 체불에 해당하고, 고용노동부 진정이나 노동청에 신고할 수 있습니다. 근로계약서, 출퇴근 기록, 급여명세서를 모아 두세요. 신청 기한은 3년입니다.",
  },
  {
    q: "지각이나 조퇴를 하면 주휴수당을 못 받나요?",
    a: "지각·조퇴·외출은 결근이 아닙니다. 1분이라도 출근했다면 개근으로 처리하고, 연차휴가를 쓴 날도 출근한 것으로 봅니다. 다만 결근한 주에는 주휴수당이 나오지 않습니다.",
  },
  {
    q: "주 15시간 미만으로 일하면 주휴수당이 없나요?",
    a: "네. 1주 소정근로시간이 15시간 미만이면 주휴수당뿐 아니라 연차 유급휴가와 퇴직금도 적용되지 않습니다. 반대로 15시간 이상이면 고용 형태나 사업장 규모와 관계없이 지급 대상입니다.",
  },
  {
    q: "5인 미만 사업장도 연장수당을 줘야 하나요?",
    a: "5인 미만 사업장에는 근로기준법의 연장·야간·휴일 근로 가산(제56조)이 적용되지 않습니다. 다만 주휴수당(제55조)은 5인 미만 사업장에도 적용됩니다. 최저임금과 주휴수당은 꼭 챙기세요.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="주휴수당과 연장근로수당 계산"
      description="시급과 근무 조건만 넣으면 바로 계산되는 실전 사례를 정리했습니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "주휴수당·연장수당", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">주휴수당은 두 가지만 맞으면 받습니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          근로기준법 제55조는 사용자에게 1주에 한 번 이상의 유급휴일을 주도록 합니다.
          쉬게만 하는 것이 아니라 그날의 임금까지 줘야 합니다. 지급 요건은 단순합니다.
        </p>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>1주 소정근로시간 15시간 이상</b> — 계약으로 정한 근로시간 기준입니다. 연장근로는 포함하지 않습니다.</li>
          <li><b>그 주의 소정근로일 개근</b> — 정해진 근무일에 모두 출근하면 됩니다. 지각·조퇴는 결근이 아니고, 연차를 쓴 날도 출근으로 봅니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          정규직·계약직·아르바이트·일용직, 외국인 근로자 모두 같습니다. 사업장 규모도 요건이 아니어서
          직원이 한 명뿐인 가게도 지급해야 합니다.
        </p>
        <SeoFormula>
          <div>주휴시간 = (1주 소정근로시간 ÷ 40) × 8시간 &nbsp;(최대 8시간)</div>
          <div>주휴수당 = 주휴시간 × 시급</div>
          <div>월 환산 = (1주 소정근로시간 + 주휴시간) × 4.3452 × 시급</div>
        </SeoFormula>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          주휴시간에는 <b>8시간 상한</b>이 있습니다. 주 48시간을 일하더라도 주휴시간은 8시간입니다.
          상한을 빼고 (48 ÷ 40) × 8 = 9.6시간으로 계산하면 과다 계산이 되고, 40시간을 넘는 부분은
          주휴가 아니라 연장근로로 따로 처리해야 합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">2026년 최저시급 10,320원으로 계산해 보면</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <SeoLink href="/salary/holiday-pay">주휴수당 계산기</SeoLink>에 근무 조건을 넣어 나온 값입니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>근무 조건</th>
                <th className="text-right p-2 font-bold">주휴시간</th>
                <th className="text-right p-2 font-bold">주휴수당(주)</th>
                <th className="text-right p-2 font-bold">실질 시급</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>주 3일 × 6시간 = 18시간</td><td className="p-2 text-right">3.6시간</td><td className="p-2 text-right font-bold">37,152원</td><td className="p-2 text-right">12,384원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>주 5일 × 4시간 = 20시간</td><td className="p-2 text-right">4시간</td><td className="p-2 text-right font-bold">41,280원</td><td className="p-2 text-right">12,384원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>주 5일 × 8시간 = 40시간</td><td className="p-2 text-right">8시간</td><td className="p-2 text-right font-bold">82,560원</td><td className="p-2 text-right">12,384원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>주 6일 × 8시간 = 48시간</td><td className="p-2 text-right">8시간 <span className="text-[12px] font-bold text-[#B86E00]">(상한)</span></td><td className="p-2 text-right font-bold">82,560원</td><td className="p-2 text-right">12,384원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          어느 경우든 실질 시급은 12,384원으로 최저시급의 1.2배가 됩니다. 주 40시간 근무자의 월급 환산액은
          (40 + 8) × 4.3452 × 10,320원 = 약 <b>2,152,400원</b>이고, 월 209시간 기준 최저 월급 <b>2,156,880원</b>과
          같은 구조입니다. 알바 구직자는 계약서에 적힌 시급이 최저시급을 넘는지만이 아니라,
          <b> 주휴수당까지 합친 금액이 최저임금 이상인지</b>를 확인해야 합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">연장·야간·휴일 근로에는 50% 가산</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          근로기준법 제56조는 5인 이상 사업장에 연장·야간·휴일 근로에 통상임금의 50% 이상을 더해 주도록 합니다.
          가산 수당은 기본 시급에 더 얹어 주는 돈입니다.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>구분</th>
                <th className="text-left p-2 font-bold">해당 시간</th>
                <th className="text-right p-2 font-bold">가산률</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>연장근로</td><td className="p-2">1일 8시간 또는 1주 40시간 초과</td><td className="p-2 text-right">50%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>야간근로</td><td className="p-2">22:00 ~ 06:00</td><td className="p-2 text-right">50%</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>휴일근로</td><td className="p-2">8시간 이내 50%, 8시간 초과분 100%</td><td className="p-2 text-right">50% / 100%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          시급 10,320원인 사람이 주 5일 8시간(40시간) 일하면서 3일간 2시간씩 연장근로를 했다면 이렇게 됩니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>항목</th>
                <th className="text-left p-2 font-bold">계산</th>
                <th className="text-right p-2 font-bold">금액</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>기본 근로</td><td className="p-2">40시간 × 10,320원</td><td className="p-2 text-right">412,800원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>연장 근로(본임금)</td><td className="p-2">6시간 × 10,320원</td><td className="p-2 text-right">61,920원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>연장 가산수당</td><td className="p-2">6시간 × 10,320원 × 50%</td><td className="p-2 text-right font-bold">30,960원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>주휴수당</td><td className="p-2">8시간 × 10,320원</td><td className="p-2 text-right">82,560원</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}><b>주간 합계</b></td><td className="p-2">—</td><td className="p-2 text-right font-bold">588,240원</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          토요일 같은 휴일에 8시간 일하면 본임금 82,560원에 가산 41,280원을 더해 <b>123,840원</b>을 받습니다.
          8시간을 넘는 휴일근로는 넘는 부분에 100% 가산이 붙습니다.
          야간(22시~6시)에 연장근로까지 겹치면 가산이 둘 다 붙어 시급의 2배가 됩니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">흔히 다투게 되는 부분</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>소정근로시간과 실제 근무시간</b> — 주휴수당은 계약에서 정한 소정근로시간으로 계산합니다. 실제로 더 일했다면 그 초과분은 연장근로로 따로 챙겨야 합니다.</li>
          <li><b>월급제에 포함</b> — 월급제라도 주휴수당은 지급해야 합니다. 다만 월급 안에 주휴수당이 포함돼 있는지 급여명세서로 확인하고, 포함 시 최저임금 이상인지 따져야 합니다.</li>
          <li><b>주 15시간 경계</b> — 14.9시간이면 주휴·연차·퇴직금 모두 대상이 아니고, 15시간이면 대상입니다. 주를 단위로 계산합니다.</li>
          <li><b>5인 미만 가산수당</b> — 5인 미만 사업장은 연장·야간·휴일 가산이 없습니다. 다만 최저임금과 주휴수당은 적용됩니다.</li>
          <li><b>신청 기한</b> — 임금은 3년이 지나면 청구 권리가 소멸하므로, 영수증과 출퇴근 기록을 모아 두세요.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          내 조건으로 바로 계산하려면 <SeoLink href="/salary/holiday-pay">주휴수당 계산기</SeoLink>를 쓰세요.
          2027년 최저시급 인상 내용은 <SeoLink href="/guide/minimum-wage">최저시급 가이드</SeoLink>에,
          연차 유급휴가는 <SeoLink href="/guide/annual-leave">연차 가이드</SeoLink>에 정리했습니다.
          월급 실수령액은 <SeoLink href="/salary">연봉 실수령액 계산기</SeoLink>에서 확인할 수 있습니다.
        </p>
      </Card>

      <SeoFaq title="주휴수당·가산수당, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

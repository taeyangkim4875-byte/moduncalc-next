import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/unemployment-benefit";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "실업급여 수급 조건과 조기재취업수당 (2026)";
const DESC =
  "퇴사 전에 꼭 확인해야 할 실업급여 수급 조건, 2026년 상·하한액, 소정급여일수표와 조기재취업수당 계산법까지. 신청 절차와 자주 걸리는 부분을 예시 숫자로 정리했습니다.";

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
    q: "자발적으로 그만두면 실업급여를 전혀 못 받나요?",
    a: "원칙적으로는 받을 수 없습니다. 다만 임금체불, 최저임금 미달, 장시간 근로, 직장 내 괴롭힘, 통근 시간 왕복 3시간 이상처럼 고용노동부가 정한 정당한 이직 사유에 해당하면 자발적 퇴사도 인정됩니다. 사직서에 '개인 사정'으로 적어 버리면 나중에 다투기 어려우니, 사유가 있다면 퇴사 전에 증빙(급여명세서, 메신저 기록 등)을 모아 두고 고용센터에 먼저 상담하세요.",
  },
  {
    q: "계약직 계약 만료도 실업급여 대상인가요?",
    a: "네. 계약 기간 만료로 퇴사하는 것은 비자발적 이직으로 봅니다. 다만 회사가 갱신을 제안했는데 본인이 거부한 경우처럼 본인의 의사로 계속 근무하지 않은 경우에는 자발적 퇴사로 처리될 수 있습니다. 이직확인서의 퇴사 사유 코드가 어떻게 올라가는지 꼭 확인하세요.",
  },
  {
    q: "실업급여를 받는 동안 아르바이트를 해도 되나요?",
    a: "주 15시간 미만, 월 60시간 미만의 단시간 근로는 가능합니다. 대신 일한 날은 구직급여가 지급되지 않고, 취업한 사실을 실업인정 신청 때 반드시 신고해야 합니다. 신고하지 않으면 부정수급으로 받은 금액을 전액 반환하고 최대 5배까지 추가 징수될 수 있습니다.",
  },
  {
    q: "조기재취업수당은 세금을 떼나요?",
    a: "고용보험법에 따라 받는 실업급여이므로 소득세법상 비과세 소득입니다. 연말정산에도 합산되지 않고 4대보험료도 붙지 않습니다. 다음 해 5월 종합소득세 신고 때도 소득에 넣지 않습니다.",
  },
  {
    q: "실업급여 신청은 퇴사 후 언제까지 해야 하나요?",
    a: "퇴사한 다음 날부터 12개월 안에 수급자격을 신청해야 합니다. 이 기간이 지나면 남은 수급일수가 있어도 받을 수 없습니다. 이직확인서 제출이 늦어지면 처리도 늦어지므로, 퇴사 직후 고용24에서 이직확인서가 접수됐는지 확인해 보세요.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="실업급여 수급 조건과 조기재취업수당"
      description="조건, 금액, 신청 절차, 조기재취업수당까지 2026년 기준으로 정리했습니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "실업급여 수급 조건", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">먼저 세 줄로 정리하면</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          실업급여(구직급여)는 <b>비자발적으로 일자리를 잃은 사람</b>이 재취업 활동을 하는 동안 받는 고용보험 급여입니다.
          아무나 받는 돈이 아니라, 보험료를 낸 기간과 이직 사유를 고용센터가 확인한 뒤에 지급합니다.
        </p>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>가입기간</b> — 이직 전 18개월 가운데 피보험단위기간이 180일 이상이어야 합니다.</li>
          <li><b>이직 사유</b> — 해고·권고사직·계약 만료처럼 본인의 잘못이 아닌 사유여야 합니다.</li>
          <li><b>재취업 의사</b> — 일할 수 있는 상태이고, 구직활동을 실제로 해야 합니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          여기서 <b>피보험단위기간</b>이 헷갈리기 쉽습니다. 단순히 6개월 근무가 아니라, 보수 지급 기준일을 합쳐 180일 이상이어야 하고
          주말·공휴일·유급휴일도 일한 날로 계산됩니다. 2026년 기준 1일 지급액은 최저 <b>66,048원</b>, 최대 <b>68,100원</b>이라
          월급이 아주 높지 않다면 받는 금액 자체는 비슷합니다. 총액을 가르는 건 <b>소정급여일수</b>입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">2026년 금액 기준</h2>
        <SeoFormula>
          <div>1일 실업급여 = 이직 전 3개월 평균임금 ÷ 92일 × 60%</div>
          <div>이때 66,048원(하한)보다 적으면 66,048원, 68,100원(상한)보다 많으면 68,100원</div>
          <div>하한 = 2026년 최저시급 10,320원 × 8시간 × 80%</div>
        </SeoFormula>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          하한과 상한의 차이는 하루 2,052원뿐입니다. 그래서 월급 300만원인 사람이든 200만원인 사람이든
          대개 비슷한 금액을 받고, 실제 수령 총액은 나이와 고용보험 가입기간이 정하는 소정급여일수에 따라 갈립니다.
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>가입기간</th>
                <th className="text-right p-2 font-bold">50세 미만</th>
                <th className="text-right p-2 font-bold">50세 이상 · 장애인</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1년 미만</td><td className="p-2 text-right">120일</td><td className="p-2 text-right">120일</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>1년 이상 ~ 3년 미만</td><td className="p-2 text-right">150일</td><td className="p-2 text-right">180일</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>3년 이상 ~ 5년 미만</td><td className="p-2 text-right">180일</td><td className="p-2 text-right">210일</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>5년 이상 ~ 10년 미만</td><td className="p-2 text-right">210일</td><td className="p-2 text-right">240일</td></tr>
              <tr className="border-t border-[var(--line)]"><td className={tableCell}>10년 이상</td><td className="p-2 text-right">240일</td><td className="p-2 text-right">270일</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[var(--sub)] leading-relaxed mt-2">
          가입기간은 이직 당시 나이를 기준으로 합니다. 실업급여 계산기에서 나이·월급·가입기간을 넣으면 같은 표로 계산됩니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">나이·월급별 예상 수령액</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <SeoLink href="/pension/jobless">실업급여 계산기</SeoLink>에 나이·퇴사 전 월 평균임금·가입기간을 넣어 나온 값입니다.
          계산기는 월급을 30.4일로 나눠 1일 평균임금을 추정하고, 여기에 60%를 곱한 뒤 상·하한을 적용합니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>나이 · 월급 · 가입기간</th>
                <th className="text-right p-2 font-bold">1일 지급액</th>
                <th className="text-right p-2 font-bold">소정급여일수</th>
                <th className="text-right p-2 font-bold">총 수령액</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>35세 · 300만원 · 2년</td>
                <td className="p-2 text-right">66,048원 <span className="text-[12px] text-[var(--sub)]">(하한)</span></td>
                <td className="p-2 text-right">150일</td>
                <td className="p-2 text-right font-bold">9,907,200원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>52세 · 500만원 · 7년</td>
                <td className="p-2 text-right">68,100원 <span className="text-[12px] text-[var(--sub)]">(상한)</span></td>
                <td className="p-2 text-right">240일</td>
                <td className="p-2 text-right font-bold">16,344,000원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>28세 · 200만원 · 1년 미만</td>
                <td className="p-2 text-right">66,048원 <span className="text-[12px] text-[var(--sub)]">(하한)</span></td>
                <td className="p-2 text-right">120일</td>
                <td className="p-2 text-right font-bold">7,925,760원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>45세 · 800만원 · 12년</td>
                <td className="p-2 text-right">68,100원 <span className="text-[12px] text-[var(--sub)]">(상한)</span></td>
                <td className="p-2 text-right">240일</td>
                <td className="p-2 text-right font-bold">16,344,000원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          월급 800만원인 사람과 500만원인 사람이 같은 16,344,000원을 받는 것은 상한액이 걸려서입니다.
          반대로 하한액도 있어서 월급 300만원과 200만원의 1일 지급액이 같아집니다.
          <b> 내 월급이 얼마든 지급액은 하한과 상한 사이</b>라는 말입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">신청 절차에서 놓치기 쉬운 것</h2>
        <ol className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-decimal pl-5 mb-3">
          <li><b>이직확인서 확인</b> — 회사가 고용24에 이직확인서를 올려야 수급자격 심사가 진행됩니다. 퇴사 후 1주일 안에 들어오는지 확인하고, 안 올라오면 회사에 요청하거나 고용센터에 알리세요.</li>
          <li><b>수급자격 신청·교육</b> — 거주지 관할 고용센터를 방문하거나 고용24 온라인으로 신청합니다. 수급자격이 인정되면 실업급여 설명회(온라인 수강 가능)를 들어야 합니다.</li>
          <li><b>실업인정</b> — 신청한 날. 처음에는 1~2주 간격, 이후에는 보통 4주마다 재취업 활동을 보고해야 합니다. 기한을 넘기면 그 기간의 급여가 지급되지 않습니다.</li>
          <li><b>재취업 활동</b> — 입사 지원, 면접, 직업훈련, 채용 박람회 참석 등이 인정됩니다. 고용24에 기록이 남는 활동이 가장 안전합니다.</li>
        </ol>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          퇴사 후에는 국민건강보험 직장 피부양자 등록 가능 여부도 함께 확인해 보세요.
          <SeoLink href="/guide/regional-health-insurance"> 지역가입자 보험료 정리</SeoLink>와
          <SeoLink href="/guide/4-insurance"> 4대보험 가이드</SeoLink>에서 다룹니다.
          퇴직금은 <SeoLink href="/salary/severance">퇴직금 계산기</SeoLink>와
          <SeoLink href="/guide/retirement-pension-tax">퇴직금·IRP 세금 가이드</SeoLink>를 참고하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">조기재취업수당 — 빨리 일자리를 구하면 남은 돈의 절반</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          실업급여를 받다가 일정 조건을 갖춰 재취업하면, 받지 않고 남은 기간의 절반을 목돈으로 받을 수 있습니다.
          조건은 다섯 가지입니다.
        </p>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5 mb-3">
          <li><b>실업 신고일부터 14일이 지난 뒤</b> 재취업해야 합니다(대기기간 7일과 별개).</li>
          <li>재취업한 날의 전날 기준으로 <b>소정급여일수를 1/2 이상 남겨야</b> 합니다.</li>
          <li><b>12개월 이상 계속 고용</b>되거나 12개월 이상 사업을 영위해야 합니다. 65세 이상은 6개월 이상 계속 고용이 인정되면 됩니다.</li>
          <li>최종 퇴사한 회사에 재고용되거나, 실업 신고 전에 채용을 약속한 회사에 가면 제외됩니다.</li>
          <li>월 임금이 고용노동부 고시 금액(2026년 기준 5,740,000원) 이상이거나 공무원으로 채용되면 제외됩니다.</li>
        </ul>
        <SeoFormula>
          <div>조기재취업수당 = 1일 구직급여 × 남은 소정급여일수 × 1/2</div>
          <div>지급 신청은 재취업 후 12개월이 지난 뒤 고용센터에 합니다(65세 이상은 즉시)</div>
        </SeoFormula>
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>사례</th>
                <th className="text-right p-2 font-bold">1일급여</th>
                <th className="text-right p-2 font-bold">남은 일수</th>
                <th className="text-right p-2 font-bold">조기재취업수당</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>35세 · 150일 중 50일 받고 재취업</td>
                <td className="p-2 text-right">66,048원</td>
                <td className="p-2 text-right">100일</td>
                <td className="p-2 text-right font-bold">3,302,400원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>52세 · 240일 중 60일 받고 재취업</td>
                <td className="p-2 text-right">68,100원</td>
                <td className="p-2 text-right">180일</td>
                <td className="p-2 text-right font-bold">6,129,000원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          계산해 보면 첫 사례는 100일 × 66,048원 = 6,604,800원의 절반인 3,302,400원입니다.
          12개월 안에 그만두면 한 푼도 못 받으므로, 재취업을 서둘렀다가 1년을 못 채우는 경우가 의외로 많습니다.
          앞으로 2년 안에 조기재취업수당을 받은 적이 있어도 다시 받을 수 없습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">흔히 걸리는 부분</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>사직서 사유</b> — 상사와 다투고 그만두더라도 사직서에 &ldquo;개인 사정&rdquo;이라 적으면 자발적 퇴사로 끝날 수 있습니다. 괴롭힘·임금체불이 있다면 퇴사 전에 기록을 남기세요.</li>
          <li><b>권고사직과 합의퇴직</b> — 회사 사정으로 그만두게 됐다면 이직확인서에 비자발적 사유 코드가 찍히도록 확인해야 합니다. 회사가 코드를 잘못 올리면 고용센터에서 정정을 요청할 수 있습니다.</li>
          <li><b>소정급여일수 착각</b> — 실업급여는 신청일부터 바로 120~270일을 다 주는 것이 아닙니다. 퇴직 후 1년 안에 실업인정을 받은 날에만 지급되므로, 천천히 구직활동을 하다 보면 기간이 줄어듭니다.</li>
          <li><b>이직확인서 지연</b> — 회사가 늦게 제출하면 그만큼 지급도 늦어집니다. 14일 이상 지연되면 고용센터에 지연 사실을 알려 조치를 요청하세요.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          내 예상 금액은 <SeoLink href="/pension/jobless">실업급여 계산기</SeoLink>에서 바로 계산해 볼 수 있습니다.
          퇴직금 정산은 <SeoLink href="/salary/severance">퇴직금 계산기</SeoLink>,
          퇴직금을 IRP로 옮길 때의 세금은 <SeoLink href="/guide/retirement-pension-tax">퇴직금·IRP 세금 가이드</SeoLink>에서 확인하세요.
        </p>
      </Card>

      <SeoFaq title="실업급여, 이런 점도 궁금하실 거예요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoSource, SeoLink, SeoFormula } from "@/components/SeoContent";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

const PATH = "/guide/freelancer-tax";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "프리랜서 3.3% 원천징수와 종합소득세 절세 (2026)";
const DESC =
  "사업소득 3.3%가 세금 전부가 아닙니다. 5월 종합소득세 계산 구조, 필요경비와 인적공제·노란우산공제·IRP 세액공제까지 프리랜서가 실제로 줄일 수 있는 방법을 예시로 정리했습니다.";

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
    q: "3.3%를 떼고 받았으면 세금은 다 낸 건가요?",
    a: "아니요. 3.3%는 회사가 미리 떼어 낸 원천징수액일 뿐입니다. 다음 해 5월 1~31일에 종합소득세 신고를 해야 하고, 실제 세금이 원천징수액보다 많으면 차액을 추가로 내고 적으면 돌려받습니다. 수입이 적고 경비가 크면 돌려받는 경우도 많습니다.",
  },
  {
    q: "종합소득세 신고를 안 하면 어떻게 되나요?",
    a: "무신고가산세 20%(부정행위는 40%)와 납부지연가산세(1일 0.022%)가 붙습니다. 여러 곳에서 3.3%를 떼고 받았다면 각 지급처가 지급명세서를 제출하므로 국세청에 소득이 잡혀 있습니다. 신고를 피하기 어렵습니다.",
  },
  {
    q: "필요경비는 무엇까지 인정되나요?",
    a: "업무에 직접 쓰인 비용이 인정됩니다. 사무실 임차료, 통신비, 컴퓨터·장비 구입비, 소프트웨어 구독료, 세미나 참가비, 업무용 차량 유류비, 거래처 접대비 등입니다. 카드전표·세금계산서·현금영수증 등 적격증빙을 갖춰야 하고, 개인적인 지출은 인정되지 않습니다.",
  },
  {
    q: "프리랜서도 4대보험을 내나요?",
    a: "고용보험은 원칙적으로 가입 대상이 아니고, 국민연금과 건강보험은 지역가입자로 직접 납부합니다. 건강보험료는 소득과 재산을 기준으로 매겨지므로, 수입이 줄었는데 보험료가 그대로 나오는 경우가 많습니다. 건강보험공단에 소득 정산을 확인해 보세요.",
  },
  {
    q: "노란우산공제는 얼마까지 소득공제되나요?",
    a: "사업소득 금액에 따라 연 최대 500만원까지 소득공제됩니다. 사업소득 4,000만원 이하면 500만원, 4,000만~6,000만원이면 300만원, 6,000만~1억원이면 200만원입니다. 소득공제라 세율 구간에 따라 절세 효과가 달라집니다.",
  },
];

const tableCell = "p-2";
const tableHead = "text-left p-2 font-bold";

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="프리랜서 3.3% 원천징수와 종합소득세"
      description="5월 신고에서 무엇을 빼고 얼마를 내는지 예시로 확인합니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "가이드", href: "/guide" },
          { name: "프리랜서 종합소득세", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">3.3%는 선납일 뿐입니다</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          프리랜서로 일하면 대부분의 거래처가 지급할 때 <b>3.3%</b>를 떼고 입금합니다.
          소득세 3%와 지방소득세 0.3%를 미리 원천징수하는 것입니다. 이 돈은 세금의 전부가 아니라
          다음 해 5월 종합소득세 신고 때 정산하는 <b>중간 납부금</b>에 가깝습니다.
        </p>
        <SeoFormula>
          <div>① 소득금액 = 총수입금액 − 필요경비</div>
          <div>② 과세표준 = 소득금액 − 소득공제(인적공제 1인당 150만원, 국민연금·건강보험료, 노란우산공제 등)</div>
          <div>③ 산출세액 = 과세표준 × 세율 − 누진공제</div>
          <div>④ 결정세액 = 산출세액 − 세액공제(연금계좌·기부금 등)</div>
          <div>⑤ 추가 납부 또는 환급 = 결정세액 + 지방소득세(10%) − 이미 원천징수된 3.3%</div>
        </SeoFormula>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          세율은 근로소득과 같은 8구간 누진세율입니다. 과세표준 1,400만원 이하 6%, 5,000만원 이하 15%(누진공제 126만원),
          8,800만원 이하 24%(576만원), 1억 5,000만원 이하 35%(1,544만원) 구간이 프리랜서에게 자주 적용됩니다.
          세율은 소득 전체가 아니라 구간별로 나뉘어 붙습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">실제 계산 예시</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <SeoLink href="/tax/income">종합소득세 계산기</SeoLink>에 총수입·필요경비·인적공제 인원을 넣어 나온 결과입니다.
          산출세액에 지방소득세 10%를 더한 값이 최종 세금입니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className={tableHead}>수입 · 공제</th>
                <th className="text-right p-2 font-bold">과세표준</th>
                <th className="text-right p-2 font-bold">총 세금</th>
                <th className="text-right p-2 font-bold">원천징수 3.3%</th>
                <th className="text-right p-2 font-bold">5월 정산</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>수입 5,000만원<br /><span className="text-[12px] text-[var(--sub)]">필요경비·인적공제 합계 1,000만원 · 1명</span></td>
                <td className="p-2 text-right">3,850만원</td>
                <td className="p-2 text-right">4,966,500원</td>
                <td className="p-2 text-right">1,650,000원</td>
                <td className="p-2 text-right font-bold">3,316,500원 추가</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>수입 8,000만원<br /><span className="text-[12px] text-[var(--sub)]">필요경비·인적공제 합계 2,000만원 · 2명</span></td>
                <td className="p-2 text-right">5,700만원</td>
                <td className="p-2 text-right">8,712,000원</td>
                <td className="p-2 text-right">2,640,000원</td>
                <td className="p-2 text-right font-bold">6,072,000원 추가</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className={tableCell}>수입 1억 5,000만원<br /><span className="text-[12px] text-[var(--sub)]">필요경비·인적공제 합계 3,000만원 · 3명</span></td>
                <td className="p-2 text-right">1억 1,550만원</td>
                <td className="p-2 text-right">27,483,500원</td>
                <td className="p-2 text-right">4,950,000원</td>
                <td className="p-2 text-right font-bold">22,533,500원 추가</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          수입 5,000만원이면 총 세금 4,966,500원에서 이미 뗀 1,650,000원을 빼고 3,316,500원을 5월에 더 내면 됩니다.
          실효세율은 9.9%로, 명목세율 15%보다 낮습니다. 소득이 커질수록 구간 세율이 올라가 추가 납부액이 빠르게 늘어납니다.
          <b> 내 소득이 어느 구간에 걸리는지</b> 먼저 확인하는 것이 절세의 출발점입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">줄일 수 있는 항목을 하나씩 챙기세요</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5 mb-3">
          <li><b>필요경비</b> — 장부를 써서 실제 쓴 비용을 인정받는 것이 가장 효과가 큽니다. 직전 연도 수입금액이 서비스업 기준 7,500만원을 넘으면 복식부기 의무가 생기니, 그 전부터 장부를 정리해 두는 편이 좋습니다.</li>
          <li><b>국민연금·건강보험료</b> — 지역가입자로 직접 낸 보험료는 소득공제 대상입니다. 납부 확인서를 모아 두세요.</li>
          <li><b>노란우산공제</b> — 사업소득에 따라 연 최대 500만원까지 소득공제됩니다. 폐업·노후 때 목돈으로 돌려받는 저축 성격도 있습니다.</li>
          <li><b>연금계좌 세액공제</b> — 연금저축·IRP 납입액은 연 900만원 한도로 세액공제됩니다. 총급여 5,500만원 이하면 16.5%, 초과면 13.2%입니다.</li>
          <li><b>인적공제</b> — 본인과 부양가족 1인당 150만원. 부모·배우자·자녀가 요건을 충족하는지 확인하세요.</li>
          <li><b>기부금·의료비·교육비</b> — 근로소득자처럼 연말정산은 없지만, 5월 신고 때 세액공제·소득공제를 직접 신청할 수 있습니다.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          납부세액이 1,000만원을 넘으면 2개월 안에 나눠 내는 분납을 신청할 수 있습니다.
          사업자로서의 부가세는 <SeoLink href="/guide/vat-simplified">간이과세·일반과세 가이드</SeoLink>,
          지역가입자 건강보험료는 <SeoLink href="/guide/regional-health-insurance">건강보험료 가이드</SeoLink>에서 이어서 확인하세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 하는 실수</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>3.3%만 내고 신고를 건너뜀</b> — 원천징수는 선납입니다. 5월 신고를 안 하면 가산세가 붙고 환급도 못 받습니다.</li>
          <li><b>지급명세서 누락</b> — 거래처가 지급명세서를 안 냈다고 내 소득이 없는 게 아닙니다. 국세청 홈택스의 소득 자료를 직접 확인하세요.</li>
          <li><b>경비 증빙 없음</b> — 카드전표·세금계산서가 없으면 경비를 인정받기 어렵습니다. 사업용 카드를 따로 쓰면 정리가 쉽습니다.</li>
          <li><b>사업자등록을 안 함</b> — 프리랜서도 계속 수익 활동을 하면 사업자등록 대상입니다. 등록하면 경비 처리와 세금계산서 발급이 수월해집니다.</li>
          <li><b>건강보험료 착각</b> — 소득이 늘면 지역가입자 보험료도 함께 오릅니다. 5월 세금과 함께 보험료 정산도 예상해 두세요.</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          내 예상 세액은 <SeoLink href="/tax/income">종합소득세 계산기</SeoLink>에서,
          원천징수 후 실수령액은 <SeoLink href="/salary">연봉 실수령액 계산기</SeoLink>에서 확인할 수 있습니다.
          근로소득과 함께 있다면 <SeoLink href="/guide/year-end-tax">연말정산 가이드</SeoLink>도 함께 보세요.
        </p>
      </Card>

      <SeoFaq title="프리랜서 세금, 이런 점도 확인하세요" items={FAQ} />
      <SeoSource route={PATH} />
    </PageLayout>
  );
}

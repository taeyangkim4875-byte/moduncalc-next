import type { Metadata } from 'next';
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import Link from 'next/link';
import PageLayout from '@/components/PageLayout';
import Card from '@/components/Card';
import { BreadcrumbJsonLd } from '@/components/JsonLd';
import { SeoSection, SeoFaq, SeoLink } from '@/components/SeoContent';

export const metadata: Metadata = {
  title: '가이드 - 연봉·4대보험·전세·연말정산·퇴직금·전기차 완전 정리',
  description: '계산기 숫자만으로는 답이 안 나올 때. 연봉·세금·부동산·실업급여·노후·전기차까지, 제도와 배경을 30편으로 풀어 썼습니다.',
  alternates: { canonical: 'https://moduncalc.com/guide' },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: '모든 계산기 가이드',
    description: '계산기 숫자만으로는 답이 안 나올 때. 연봉·세금·부동산·실업급여·노후·전기차까지, 제도와 배경을 30편으로 풀어 썼습니다.',
    url: 'https://moduncalc.com/guide',
  },
};

interface GuideItem {
  href: string;
  emoji: string;
  title: string;
  desc: string;
  reads: string;
}

const SECTIONS: { title: string; note: string; items: GuideItem[] }[] = [
  {
    title: '💰 일하고 받는 돈',
    note: '월급명세서에서 빠져나가는 항목과 일한 만큼 받아야 할 수당을 정리했습니다.',
    items: [
      { href: '/guide/salary-net-pay', emoji: '💰', title: '연봉 실수령액 완전 정리', desc: '세전 연봉에서 통장에 꽂히는 금액까지, 공제 항목을 하나씩 따라가며 설명합니다.', reads: '연봉 협상 전' },
      { href: '/guide/4-insurance', emoji: '🛡️', title: '4대보험 완전 정리', desc: '국민연금·건강보험·고용보험·산재보험의 2026년 요율과 계산 방식, 회사와 나의 부담 비율.', reads: '월급명세서가 이해 안 될 때' },
      { href: '/guide/minimum-wage', emoji: '⏱️', title: '2026 최저시급 완전 정리', desc: '시급 10,320원 기준 월급, 주휴수당 조건, 수습 감액, 위반 시 대응까지.', reads: '알바·시급 계약 전' },
      { href: '/guide/weekly-holiday-allowance', emoji: '🧮', title: '주휴수당·연장근로수당 실전 사례', desc: '주휴시간 8시간 상한과 연장·야간·휴일 50% 가산을 실제 근무 시간으로 계산한 예시.', reads: '알바·단시간 근무 중' },
      { href: '/guide/annual-leave', emoji: '🏖️', title: '연차 유급휴가와 연차수당', desc: '1년 미만 월 1일·1년 이상 15일, 가산 일수와 통상시급 기준 연차수당 계산식.', reads: '연차 정산·퇴사 전' },
      { href: '/guide/severance-pay', emoji: '💼', title: '퇴직금 계산법 정리', desc: '평균임금 산정 기준, 1년 미만 퇴사, 퇴직소득세, 퇴직연금(DB·DC) 차이.', reads: '퇴사를 앞두고' },
    ],
  },
  {
    title: '🧾 세금과 환급',
    note: '해마다 돌아오는 신고와 정산, 한 번의 선택이 오래 남는 세금을 정리했습니다.',
    items: [
      { href: '/guide/year-end-tax', emoji: '🧾', title: '연말정산 초보 가이드', desc: '소득공제와 세액공제의 차이, 놓치기 쉬운 항목, 맞벌이 부부의 공제 배분 전략.', reads: '매년 1~2월' },
      { href: '/guide/investment-tax', emoji: '📈', title: '주식·투자 세금 총정리', desc: '국내주식 양도세, 해외주식 22%, 배당소득세, 금융소득종합과세 기준선.', reads: '투자 수익이 생겼을 때' },
      { href: '/guide/gift-tax', emoji: '🎁', title: '증여세 면제한도·신고 절차', desc: '10년 합산 공제 한도, 혼인·출산 공제 1억원, 증여세율과 3개월 신고 기한.', reads: '자녀·배우자에게 넘기기 전' },
      { href: '/guide/inheritance-tax', emoji: '📜', title: '상속세 공제·세율·신고 절차', desc: '일괄공제 5억원, 배우자상속공제 최대 30억원, 10~50% 세율과 6개월 신고 기한.', reads: '상속을 준비할 때' },
      { href: '/guide/capital-gains-tax', emoji: '🏠', title: '1세대1주택 양도세 비과세·장특공제', desc: '12억원 비과세 기준, 12억 초과분 과세 계산, 보유·거주 기간별 장기보유특별공제.', reads: '집을 팔기 전' },
      { href: '/guide/freelancer-tax', emoji: '💻', title: '프리랜서 3.3%와 종합소득세', desc: '3.3% 원천징수의 의미, 5월 신고 계산 예시, 필요경비와 노란우산공제·IRP 절세.', reads: '첫 프리랜서 신고 전' },
      { href: '/guide/vat-simplified', emoji: '🧮', title: '부가가치세 간이과세 vs 일반과세', desc: '간이과세 기준 1억 400만원, 업종별 부가가치율, 세금 비교와 전환 시점.', reads: '사업자등록·과세 유형 확인 시' },
    ],
  },
  {
    title: '🏠 집과 대출',
    note: '금액이 큰 만큼 한 번의 실수가 오래 남는 분야입니다.',
    items: [
      { href: '/guide/jeonse', emoji: '🔑', title: '전세 계약 안전하게 하는 법', desc: '등기부등본 보는 법, 근저당 확인, 확정일자와 전입신고, 전세보증보험 가입 조건.', reads: '전세 계약 전' },
      { href: '/guide/monthly-rent-tax-credit', emoji: '🏡', title: '전월세 전환율·월세 세액공제', desc: '법정 전환율(기준금리 + 2%p) 계산과 월세 15~17% 세액공제 조건·증빙.', reads: '전세↔월세 변경·연말정산 전' },
      { href: '/guide/loan-comparison', emoji: '🏦', title: '대출 상환 방식 비교', desc: '원리금균등·원금균등·만기일시의 총이자 차이와, 어떤 상황에 무엇이 유리한지.', reads: '대출 실행 전' },
      { href: '/guide/dsr-loan-limit', emoji: '📉', title: 'DSR 3단계와 주담대 한도', desc: '2026년 스트레스 DSR 3단계 적용 방식과 40% 한도, 한도를 늘리는 실전 순서.', reads: '주택담보대출 신청 전' },
      { href: '/guide/property-tax', emoji: '🏢', title: '재산세·종합부동산세 계산', desc: '2026년 공정시장가액비율과 1세대1주택 특례세율, 종부세 12억원 공제와 세율표.', reads: '보유세 고지서를 받았을 때' },
    ],
  },
  {
    title: '🛡️ 보험과 노후',
    note: '일을 그만두거나 나이가 들면서 계산이 달라지는 제도들입니다.',
    items: [
      { href: '/guide/unemployment-benefit', emoji: '📋', title: '실업급여 수급 조건과 조기재취업수당', desc: '2026년 상·하한액 66,048~68,100원, 소정급여일수표, 조기재취업수당 계산 예시.', reads: '퇴사 전후' },
      { href: '/guide/retirement-pension-tax', emoji: '💼', title: '퇴직금 IRP 이체와 연금 수령 세금', desc: '퇴직소득세 30~50% 감면, 연금수령한도 계산, 55세 전 해지 시 불이익.', reads: '퇴직금을 받을 때' },
      { href: '/guide/national-pension', emoji: '👵', title: '국민연금 수령액·조기·연기', desc: '2026년 보험료율 9.5%와 A값, 예상 수령액 산식, 조기 30% 감액·연기 36% 가산.', reads: '노후 수령 시기 결정 전' },
      { href: '/guide/regional-health-insurance', emoji: '🩺', title: '지역가입자 건강보험료 계산·절감', desc: '2026년 보험료율 7.19%와 재산 점수, 피부양자 기준, 보험료를 줄이는 방법.', reads: '퇴직·프리랜서 전환 시' },
    ],
  },
  {
    title: '🏦 저축과 은퇴',
    note: '지금 모으는 돈이 나중에 어떤 모양이 되는지 계산해 본 글들입니다.',
    items: [
      { href: '/guide/doyak-vs-mirae', emoji: '🏦', title: '청년도약계좌 vs 청년미래적금', desc: '두 상품의 정부기여금·금리·만기 구조를 비교하고, 환승이 유리한 경우를 따져봅니다.', reads: '청년 적금 가입 전' },
      { href: '/guide/savings-interest', emoji: '💵', title: '적금·예금 이자 계산과 세금 15.4%', desc: '월 단리 적금이 예금보다 이자가 적은 이유, 이자소득세와 비과세·예금자보호 1억원.', reads: '적금·예금 만기 전' },
      { href: '/guide/fire-retirement', emoji: '🔥', title: 'FIRE 조기 은퇴 가이드', desc: '4% 법칙, 필요 자산 규모, 국민연금 개시 전까지의 공백을 메우는 방법.', reads: '은퇴를 계획할 때' },
    ],
  },
  {
    title: '🚗 자동차와 전기차',
    note: '전기차는 차값보다 충전 환경이 비용을 가릅니다. 항목별로 계산해 정리했습니다.',
    items: [
      { href: '/guide/ev-charging-cost', emoji: '🔌', title: '전기차 충전 요금 완전 정리', desc: '완속·공용·급속 단가별 100km 비용과, 집 충전이 가정용 전기요금 누진 구간에 미치는 영향.', reads: '전기차 구매를 고민할 때' },
      { href: '/guide/ev-running-cost', emoji: '🚙', title: '전기차 5년 유지비 비교', desc: '연료비·자동차세·정비비를 항목별로 계산한 내연차 비교와, 차값 차이를 회수하는 기간.', reads: '내연차와 비교할 때' },
      { href: '/guide/ev-subsidy', emoji: '💵', title: '전기차 보조금 계산 방법', desc: '국고와 지자체 이중 구조, 계산 순서, 공고 확인 경로와 신청에서 놓치기 쉬운 조건.', reads: '계약 전' },
      { href: '/guide/ev-winter', emoji: '❄️', title: '전기차 겨울 전비', desc: '전비가 20~30% 떨어지는 두 가지 이유와 비용 차이, 주행거리 손실을 줄이는 방법.', reads: '첫 겨울을 앞두고' },
      { href: '/guide/ev-resale', emoji: '🔄', title: '전기차 중고 가격과 배터리 보증', desc: '중고값이 빨리 떨어지는 구조적 이유, 남은 보증 계산법, 계약 전 확인할 것들.', reads: '중고 거래 전' },
    ],
  },
];

export default function Page() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="가이드"
      description="계산기 숫자 뒤에 있는 제도와 배경을 정리했어요."
    >
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '가이드', href: '/guide' }]} />

      <SeoSection title="계산기만으로는 부족할 때">
        <p>
          계산기는 &ldquo;얼마인가&rdquo;에 답합니다. 하지만 실제로 결정을 내리려면
          <strong> &ldquo;왜 그 금액인가&rdquo;</strong>와 <strong>&ldquo;내 경우엔 어떤 조건이 붙는가&rdquo;</strong>를 알아야 합니다.
          퇴직금이 얼마인지 아는 것과, 퇴사 시점을 언제로 잡아야 퇴직금이 늘어나는지 아는 것은 다른 문제입니다.
        </p>
        <p>
          아래 가이드는 각 계산기와 짝을 이루는 글입니다.
          계산 결과를 먼저 보고 숫자가 이해되지 않을 때 읽어도 좋고,
          결정을 앞두고 미리 읽어도 좋습니다. 모든 내용은 법령과 정부 기관 고시를 확인해 작성했으며,
          기준이 바뀌면 함께 갱신합니다.
        </p>
      </SeoSection>

      {SECTIONS.map(section => (
        <Card key={section.title}>
          <h2 className="text-base font-extrabold mb-1">{section.title}</h2>
          <p className="text-sm text-[var(--sub)] leading-relaxed mb-3">{section.note}</p>
          <div className="flex flex-col gap-2">
            {section.items.map(g => (
              <Link
                key={g.href}
                href={g.href}
                className="block px-3.5 py-3 rounded-xl no-underline text-[var(--ink)] bg-[var(--bg)] hover:bg-[var(--primary-weak)] transition-all"
              >
                <span className="flex items-center gap-2">
                  <span className="text-base">{g.emoji}</span>
                  <span className="text-sm font-bold">{g.title}</span>
                </span>
                <span className="block text-xs text-[var(--sub)] mt-1 leading-relaxed">{g.desc}</span>
                <span className="inline-block text-[11px] font-bold text-[var(--primary)] mt-1.5">📌 {g.reads}</span>
              </Link>
            ))}
          </div>
        </Card>
      ))}

      <SeoSection title="영어 가이드도 있습니다">
        <p>
          한국에 사는 외국인을 위한 영어 가이드 30편을 별도로 운영하고 있습니다.
          비자, 외국인등록증(ARC), 건강보험 가입, 연금 반환일시금, 전세·월세 계약, 운전면허 전환 등
          한국 거주 초기에 필요한 내용을 다룹니다.
          <SeoLink href="/en/guide">영문 가이드 목록</SeoLink>에서 전체를 훑어보거나,
          <SeoLink href="/en"> English 페이지</SeoLink>에서 전체 목록을 확인하세요.
        </p>
      </SeoSection>

      <SeoSection title="가이드는 이렇게 만듭니다">
        <p>
          모든 수치는 법령·정부 고시·공공기관 발표 자료에서 직접 확인합니다.
          예를 들어 최저임금은 고용노동부 고시, 4대보험 요율은 국민연금공단·국민건강보험공단 고시,
          세율은 소득세법과 상속세및증여세법 조문을 근거로 합니다.
          기준이 바뀌면 해당 가이드와 계산기를 함께 수정하며, 한쪽만 갱신되는 일이 없도록 수치를 한 곳에서 관리합니다.
        </p>
        <p>
          가이드 내용은 <strong>일반적인 정보 제공</strong>이 목적이며 개별 사안에 대한 법률·세무 자문이 아닙니다.
          금액이 크거나 조건이 복잡한 경우에는 세무사·노무사·변호사 등 전문가나
          관할 기관(국세청 ☎ 126, 고용노동부 ☎ 1350)에 확인하시기 바랍니다.
          자세한 내용은 <SeoLink href="/disclaimer">면책조항</SeoLink>에 정리해 두었습니다.
          검증 절차와 광고·제휴 고지 원칙은 <SeoLink href="/editorial-policy">편집·검수 원칙</SeoLink>에서 더 자세히 볼 수 있습니다.
        </p>
      </SeoSection>
      <SeoFaq
        title="가이드, 이렇게 읽으시면 됩니다"
        items={[
          { q: '계산기와 가이드 중 뭐부터 봐야 하나요?', a: '금액이 궁금하면 계산기부터 보세요. 결과가 예상과 다르거나, 지금 결정을 내려야 한다면 가이드를 읽는 편이 빠릅니다. 계산기는 숫자를 주고 가이드는 그 숫자를 어떻게 쓸지 알려줍니다. 예컨대 퇴직금 계산기로 금액을 본 뒤 퇴직금 가이드에서 지급 기한과 평균임금 산정 방식을 확인하는 식입니다.' },
          { q: '가이드 내용은 언제 기준인가요?', a: '각 글에 기준 연도와 검토일을 적어 두었습니다. 세율·요율이 바뀌면 해당 가이드와 짝을 이루는 계산기를 함께 고칩니다. 실제로 바뀐 내용은 페이지 아래 변경 이력에서 날짜와 함께 확인할 수 있고, 오래된 기준이 남아 있으면 문의하기로 알려주세요.' },
          { q: '법률·세무 상담을 받을 수 있나요?', a: '아니요. 가이드는 일반적인 정보를 정리한 글이고 개별 사안에 대한 자문이 아닙니다. 소득·재산·근로 조건이 조금만 달라도 결과가 달라지므로, 금액이 크거나 다툼이 있는 사안은 세무사·노무사·변호사나 관할 기관에 확인하세요. 국세청 126, 고용노동부 1350, 국민연금공단 1355에서 상담받을 수 있습니다.' },
          { q: '영문 가이드도 같은 내용인가요?', a: '아니요. 영문 가이드는 한국에 사는 외국인을 위해 비자, 외국인등록증, 건강보험 가입, 연금 반환일시금, 전세 계약처럼 다른 주제를 다룹니다. 한국어 가이드는 국내 거주자를 기준으로 쓰였으니, 외국인 근로자에게 설명할 때는 영문 가이드를 보여주시는 편이 정확합니다.' },
        ]}
      />
    </PageLayout>
  );
}

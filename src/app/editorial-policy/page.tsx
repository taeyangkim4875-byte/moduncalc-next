import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { SeoFaq, SeoLink } from "@/components/SeoContent";
import { BreadcrumbJsonLd, ArticleJsonLd } from "@/components/JsonLd";

const PATH = "/editorial-policy";
const URL = `https://moduncalc.com${PATH}`;
const TITLE = "편집·검수 원칙 - 모든 계산기";
const DESC =
  "모든 계산기의 숫자를 어떻게 확인하고 고치는지, 어떤 공공 출처를 보는지, 광고와 제휴 카드를 어떻게 표시하는지 운영 기준을 공개합니다.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: TITLE,
    description: DESC,
    url: URL,
  },
};

const FAQ = [
  {
    q: "계산기 결과가 틀린 것 같으면 어떻게 알리나요?",
    a: "문의하기 페이지나 이메일(taeyang.kim4875@gmail.com)로 계산기 주소, 입력한 값, 기대한 결과를 적어 보내주세요. 영업일 기준 2~3일 안에 근거 법령과 계산 로직을 다시 대조해 확인하고, 수정한 내용은 변경 이력에 날짜와 함께 기록합니다.",
  },
  {
    q: "광고나 제휴 상품이 계산 결과에 영향을 주나요?",
    a: "아니요. 광고와 제휴 카드는 계산 로직·본문의 결론과 무관하게 별도로 정해지고, 제휴 카드에는 대가성 고지 문구를 항상 붙입니다. 가이드와 신뢰 페이지에는 제휴 카드를 두지 않습니다.",
  },
  {
    q: "글은 누가 쓰고 검토하나요?",
    a: "모든 계산기와 가이드는 운영자 김태양이 개인 프로젝트로 기획·개발·운영합니다. 문장과 계산 로직을 작성·검수할 때 개발 도구와 AI의 도움을 받을 수 있으나, 세율·요율·법령은 운영자가 공공기관의 공식 자료로 직접 대조하고 페이지에 반영하며, 최종 확인과 책임은 운영자에게 있습니다.",
  },
];

export default function Page() {
  return (
    <PageLayout
      eyebrow="편집 원칙"
      title="편집·검수 원칙"
      description="숫자가 어디서 왔고, 어떻게 확인하고, 틀렸을 때 어떻게 고치는지 공개합니다."
    >
      <BreadcrumbJsonLd
        items={[
          { name: "홈", href: "/" },
          { name: "소개", href: "/about" },
          { name: "편집·검수 원칙", href: PATH },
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
        <h2 className="text-base font-extrabold mb-3">누가, 어떤 원칙으로 씁니까</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          모든 계산기(moduncalc.com)는 <b>김태양</b>이 혼자 기획·개발·운영하는 개인 프로젝트입니다.
          회사나 기관이 운영하는 사이트가 아니며, 저자를 꾸며내거나 없는 자격·경력을 붙이지 않습니다.
          페이지마다 작성·검토자는 <Link href="/about" className="text-[var(--primary)] font-bold hover:underline">소개 페이지</Link>의
          운영자 한 사람으로 명시합니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          이 페이지는 계산기와 가이드에 들어가는 모든 숫자와 문장을 어떤 절차로 확인하고, 어떤 경우에 고치며,
          광고·제휴를 어떻게 표시하는지 공개하는 기준입니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">1. 산식과 수치를 검증하는 방법</h2>
        <ol className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-decimal pl-5">
          <li><b>근거 찾기</b> — 세율·요율·금액마다 법령 조문이나 소관 기관 고시를 찾아 링크와 기준 시점을 기록합니다. 근거를 특정할 수 없는 숫자(시장 평균, 설문 분포)는 원자료 없이 본문에 적지 않고, 계산기 결과값으로도 쓰지 않습니다.</li>
          <li><b>한 값으로 모으기</b> — 요율은 사이트 전체가 한 파일(<span className="font-mono text-[12px]">src/data/constants.ts</span>)을 바라보게 합니다. 페이지마다 숫자를 따로 적으면 한 곳만 고치고 넘어가는 사고가 생기기 때문입니다.</li>
          <li><b>검산하기</b> — 페이지에 싣는 예시 금액은 화면의 계산기와 같은 로직을 돌려 나온 값만 씁니다. 급여·퇴직금·대출·주휴수당·전월세 정산처럼 자주 틀리는 계산은 자동 테스트로 값을 고정해 두었고, 배포 전에 요율 일관성 점검과 전체 페이지 점검 스크립트를 함께 돌립니다.</li>
          <li><b>다시 보기</b> — 요율이 바뀌면 해당 계산기의 기준 시점 표기와 본문 예시를 같이 고치고, 바뀐 내용은 <Link href="/changelog" className="text-[var(--primary)] font-bold hover:underline">변경 이력</Link>에 날짜·근거·영향받은 페이지까지 남깁니다.</li>
        </ol>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">2. 공공 기관 출처를 반영하는 원칙</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>직접 확인</b> — 국세청(홈택스), 국민연금공단, 국민건강보험공단, 고용노동부, 최저임금위원회, 금융위원회·금융감독원, 국토교통부, 행정안전부 등 소관 기관의 공식 고시·보도자료·법령 원문을 확인해 반영합니다.</li>
          <li><b>페이지별 출처 블록</b> — 세율·요율이 법령으로 정해지는 계산기와 가이드에는 본문 아래 &ldquo;계산 근거와 출처&rdquo; 블록을 붙여 근거 법령, 소관 기관 링크, 적용 기준 시점을 밝힙니다.</li>
          <li><b>출처 없는 숫자는 쓰지 않음</b> — 출처를 특정할 수 없는 숫자를 출처가 있는 것처럼 적지 않습니다. 시장 평균이나 설문 결과를 쓰는 경우에는 조사 기관과 시점을 함께 적습니다.</li>
          <li><b>갱신 시점</b> — 매년 1월 1일(최저임금·4대보험 요율·세율 구간), 7월 1일(국민연금 기준소득월액 상·하한 등), 신고 기간(5월 종합소득세, 1·7월 부가세, 2월 연말정산), 고시·개정 공포 시점에 맞춰 수정합니다.</li>
        </ul>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">3. 오류 제보와 정정 절차</h2>
        <ol className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-decimal pl-5 mb-3">
          <li><b>접수</b> — <Link href="/contact" className="text-[var(--primary)] font-bold hover:underline">문의하기</Link> 페이지나 이메일(taeyang.kim4875@gmail.com)로 페이지 주소, 입력값, 기대한 결과, 근거 자료를 보내주세요.</li>
          <li><b>확인</b> — 영업일 기준 2~3일 안에 근거 법령과 계산 로직을 다시 대조합니다.</li>
          <li><b>수정·공개</b> — 오류가 확인되면 계산기와 본문을 함께 고치고, <Link href="/changelog" className="text-[var(--primary)] font-bold hover:underline">변경 이력</Link>에 날짜·내용·근거를 남깁니다. 잘못 표기했다가 바로잡은 기록도 숨기지 않고 공개합니다.</li>
          <li><b>이미 낸 세금</b> — 신고 오류로 세금을 더 냈다면 국세청 홈택스의 경정청구(최대 5년)를 검토할 수 있으나, 개별 사안은 세무 전문가나 관할 세무서에 확인하시기 바랍니다.</li>
        </ol>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">4. 광고와 제휴 고지 원칙</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5">
          <li><b>광고</b> — 운영비를 위해 구글 애드센스 광고를 싣습니다. 광고의 내용과 배치는 계산 결과·본문의 판단에 영향을 주지 않으며, 광고주가 콘텐츠를 결정하지 않습니다.</li>
          <li><b>제휴 카드</b> — 일부 계산기 페이지에 네이버 쇼핑 커넥트 등 제휴 링크가 붙은 상품 카드를 두고 있습니다. 카드에는 &ldquo;이 링크는 제휴 활동의 일환으로 수수료를 제공받을 수 있습니다&rdquo; 같은 대가성 고지 문구를 항상 표시하고, 링크에는 유료 링크 표시(<span className="font-mono text-[12px]">rel=&ldquo;sponsored nofollow&rdquo;</span>)를 붙입니다.</li>
          <li><b>가이드·신뢰 페이지에는 제휴 카드 없음</b> — 가이드(/guide/*)와 소개·문의·방침·면책 페이지에는 제휴 카드를 두지 않습니다.</li>
          <li><b>상품 문구</b> — &ldquo;최저가&rdquo;, &ldquo;보장&rdquo;, &ldquo;무조건&rdquo; 같은 단정·과장 표현은 쓰지 않고, 금융 상품은 &ldquo;가격 보기&rdquo; 수준의 안내로만 표시합니다.</li>
        </ul>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">5. AI 도구의 사용과 운영자 책임</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          문장을 다듬고 계산 로직·코드를 작성하며 수치를 검산하는 과정에서 개발 도구와 AI의 도움을 받을 수 있습니다.
          다만 세율·요율·법령 해석은 운영자가 공공기관의 공식 자료로 직접 대조하고, 페이지마다 그 근거와 기준 시점을 밝힙니다.
          계산 결과는 법적 효력이 없는 <b>참고용 추정치</b>이며, 최종 확인과 책임은 운영자에게 있습니다.
          자세한 책임 범위는 <SeoLink href="/disclaimer">면책조항</SeoLink>과 <SeoLink href="/terms">이용약관</SeoLink>에 정리했습니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          이 원칙에 맞지 않는 부분을 발견하시면 <SeoLink href="/contact">문의하기</SeoLink>로 알려주세요.
          운영자 소개와 검수 단계는 <SeoLink href="/about">소개 페이지</SeoLink>에서 이어서 확인할 수 있습니다.
        </p>
      </Card>

      <SeoFaq title="편집 원칙에 대해 자주 묻는 질문" items={FAQ} />
      <p className="text-xs text-[var(--sub)] text-center mt-4">최종 수정일: 2026년 12월 23일</p>
    </PageLayout>
  );
}

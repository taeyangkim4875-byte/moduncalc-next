import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import AdFitBanner from "@/components/AdFitBanner";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoFormula, SeoList, SeoLink } from "@/components/SeoContent";
import CharCountCalc from "./CharCountCalc";
import ShareButtons from '@/components/ShareButtons';
import AffiliateCard from '@/components/AffiliateCard';

export const metadata: Metadata = {
  title: "글자수 세기 - 공백 포함·제외 · 바이트 · 키워드 분석 · 플랫폼별 체크",
  description: "자소서 글자수 제한에 걸렸을 때. 붙여넣으면 공백 포함·제외 글자수, 바이트, 단어수는 물론 플랫폼별 제한 초과까지 잡아냅니다.",
  alternates: { canonical: "https://moduncalc.com/daily/charcount" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "글자수 세기 - 자소서·블로그·SNS 글자수 실시간 카운터",
    description: "자소서 글자수 제한에 걸렸을 때. 붙여넣으면 공백 포함·제외 글자수, 바이트, 단어수는 물론 플랫폼별 제한 초과까지 잡아냅니다.",
    url: "https://moduncalc.com/daily/charcount",
  },
};

export default function Page() {
  return (
    <PageLayout eyebrow="텍스트 도구" title="글자수 세기" description="글자수·바이트·키워드 분석·플랫폼별 제한 체크를 한번에.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '일상', href: '/daily' }, { name: '글자수', href: '/daily/charcount' }]} />
      <CalculatorJsonLd name="글자수 세기" description="글자수, 바이트(UTF-8/EUC-KR), 단어수, 문장수 실시간 카운터. 자소서·SNS 플랫폼별 제한 초과 확인, 키워드 빈도 분석." url="https://moduncalc.com/daily/charcount" />
      <FaqJsonLd items={[
        {q:"한글은 몇 바이트인가요?",a:"UTF-8 기준 한글 1자 = 3바이트, EUC-KR 기준 2바이트입니다. 영문/숫자는 두 인코딩 모두 1바이트입니다."},
        {q:"자기소개서는 공백 포함인가요?",a:"대부분 공백 포함 기준입니다. 삼성 700자, LG 500자, 현대차 800자 등 기업마다 다르므로 채용 공고를 반드시 확인하세요."},
        {q:"키워드 밀도는 어떻게 활용하나요?",a:"블로그 SEO에서 핵심 키워드가 전체 텍스트의 1~3% 정도 나타나면 적정합니다. 자주 사용된 키워드 분석을 활용해 최적화하세요."},
        {q:"읽기 시간은 어떻게 계산하나요?",a:"한국어 평균 읽기 속도 분당 500자 기준으로 추정합니다. A4 1장은 약 500~600자 분량입니다."},
      ]} />
      <CharCountCalc afterResult={<AffiliateCard route="/daily/charcount" />} />
      <ShareButtons title="글자수 세기 결과" />
      <AdFitBanner slot="middle" />

      <SeoSection title="자소서 글자수, 기업마다 기준이 다릅니다">
        <p>
          취준생이라면 한 번쯤 경험했을 거예요 — 열심히 쓴 자소서가 글자수 초과로 잘리는 거.
          문제는 <strong>&quot;공백 포함&quot;인지 &quot;공백 제외&quot;인지</strong>가 기업마다 다르다는 겁니다.
        </p>
        <SeoList>
          <li><strong>삼성</strong> — 항목당 700자 (공백 포함)</li>
          <li><strong>LG</strong> — 항목당 500자 (공백 포함)</li>
          <li><strong>현대차</strong> — 항목당 800자 (공백 포함)</li>
          <li><strong>SK</strong> — 항목당 500~700자 (공백 포함)</li>
          <li><strong>공기업·공사</strong> — 대부분 바이트 기준 (EUC-KR 2,000바이트 = 한글 약 1,000자)</li>
        </SeoList>
        <p>
          특히 공기업은 &quot;바이트&quot; 기준인 경우가 많아서, 한글(2바이트)과 영문(1바이트)이 다르게 카운트됩니다.
          제출 전에 반드시 확인하세요.
        </p>
      </SeoSection>

      <SeoSection title="SNS·블로그 글자수 제한 총정리">
        <SeoList>
          <li><strong>인스타그램 캡션</strong> — 2,200자 (해시태그 30개까지)</li>
          <li><strong>트위터(X)</strong> — 280자 (유료 구독자는 25,000자)</li>
          <li><strong>네이버 블로그 제목</strong> — 100자 (검색 노출은 약 35자까지)</li>
          <li><strong>유튜브 제목</strong> — 100자 (모바일 표시는 약 50자)</li>
          <li><strong>카카오톡 프로필 상태메시지</strong> — 60자</li>
        </SeoList>
      </SeoSection>

      <SeoSection title="글자수 vs 바이트 — 왜 구분해야 하나">
        <p>
          같은 글을 써도 &quot;글자수 기준&quot;이냐 &quot;바이트 기준&quot;이냐에 따라 결과가 크게 달라집니다.
          한글 &quot;가&quot; 1자는 글자수로는 1이지만, UTF-8 바이트로는 3, EUC-KR로는 2입니다.
          반면 영문 &quot;A&quot;는 어떤 기준이든 1이에요.
        </p>
        <SeoList>
          <li><strong>대기업 자소서</strong> — 대부분 &quot;글자수(공백 포함)&quot; 기준</li>
          <li><strong>공기업·공사</strong> — &quot;바이트(EUC-KR)&quot; 기준이 많음. 한글 1자 = 2바이트</li>
          <li><strong>블로그·SNS</strong> — 유니코드 기준 글자수(한글·이모지 각 1자)</li>
          <li><strong>프로그래밍</strong> — UTF-8 바이트가 기본. API 제한도 보통 바이트 기준</li>
        </SeoList>
        <p>
          공기업 자소서에서 &quot;2,000바이트&quot;라고 하면 한글만 쓸 경우 약 1,000자, 영문이 섞이면 더 많이 쓸 수 있습니다.
          제출 전에 이 도구로 바이트 수를 꼭 확인하세요.
        </p>
      </SeoSection>

      <SeoSection title="바이트 수는 이렇게 계산합니다">
        <SeoFormula>
          <div>EUC-KR: 한글·한자 2바이트, 영문·숫자·공백 1바이트</div>
          <div>UTF-8: 한글 3바이트, 영문·숫자·공백 1바이트, 이모지 4바이트</div>
          <div>원고지 매수 = 글자수 ÷ 200 (200자 원고지 기준)</div>
        </SeoFormula>
        <p>
          한글 1,000자로만 쓴 글은 EUC-KR로 2,000바이트, UTF-8로 3,000바이트입니다.
          공기업 자소서에서 &ldquo;2,000바이트 이내&rdquo;라고 하면 한글만 쓸 경우 약 1,000자,
          영문을 섞으면 그보다 더 많이 쓸 수 있습니다. 영문 이름이나 숫자를 늘리는 것만으로도
          바이트를 아낄 수 있는 이유입니다.
        </p>
        <p>
          A4 한 장은 200자 원고지 5~6매, 대략 1,000~1,200자 정도입니다.
          보고서 분량을 원고지로 환산해 달라는 요청을 받으면 글자수를 200으로 나눠 올림하시면 됩니다.
          공백 제외 글자수는 띄어쓰기를 뺀 값이라, 자소서 제출 화면의 카운터와 몇 자씩 차이가 날 수 있습니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="글자수 관련 궁금증"
        items={[
          { q: '한글 1자는 몇 바이트인가요?', a: 'UTF-8 인코딩에서 한글 1자는 3바이트, EUC-KR에서는 2바이트입니다. 영문·숫자·공백은 두 인코딩 모두 1바이트입니다. 공기업 자소서에서 "2,000바이트"라고 하면 한글 기준 약 1,000자입니다.' },
          { q: '글자수를 줄이는 팁이 있나요?', a: '불필요한 조사·접속사 줄이기, "~하는 것"을 명사형으로 바꾸기, 중복 표현 삭제하기. "~라고 생각합니다"를 "~입니다"로만 바꿔도 4~5자씩 줄어듭니다.' },
          { q: '키워드 밀도가 SEO에 중요한가요?', a: '핵심 키워드가 전체 텍스트의 1~3% 정도면 적정합니다. 너무 많으면 오히려 구글이 "키워드 스터핑"으로 판단해 순위가 내려갈 수 있어요.' },
          { q: '이모지는 글자수 몇 자로 카운트되나요?', a: '플랫폼마다 다릅니다. 유니코드 기준으로 이모지 1개는 1~2자로 카운트되지만, 피부색 변형이나 결합 이모지는 내부적으로 여러 코드포인트라 3~7자로 세는 경우도 있어요. 트위터(X)에서는 이모지 1개가 2자로 카운트됩니다.' },
          { q: '자소서 글자수를 채우기 어려울 때 팁이 있나요?', a: '두루뭉술한 서술 대신 구체적인 수치와 경험을 넣으세요. "많은 노력을 했습니다" 대신 "3개월간 주 20시간 투자"처럼 쓰면 신뢰도도 올라가고 자연스럽게 분량이 채워집니다.' },
        ]}
      />
    </PageLayout>
  );
}

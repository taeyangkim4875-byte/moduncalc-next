import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import AffiliateCard from "@/components/AffiliateCard";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoList, SeoLink, SeoFormula } from "@/components/SeoContent";
import AnniversaryCalc from "./AnniversaryCalc";

export const metadata: Metadata = {
  title: "기념일 계산기 - 연애 100일·200일·1000일 자동 계산",
  description: "사귄 날 100일, 200일, 1000일이 언제인지 헷갈릴 때. 시작일만 넣으면 다음 기념일까지 남은 날짜와 D-day를 세어 줍니다.",
  alternates: { canonical: "https://moduncalc.com/daily/anniversary" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "기념일 계산기 - 연애 100일·200일·1000일 자동 계산",
    description: "사귄 날 100일, 200일, 1000일이 언제인지 헷갈릴 때. 시작일만 넣으면 다음 기념일까지 남은 날짜와 D-day를 세어 줍니다.",
    url: "https://moduncalc.com/daily/anniversary",
  },
};

export default function Page() {
  return (
    <PageLayout eyebrow="생활" title="기념일 계산기" description="사귄 날짜를 입력하면 주요 기념일을 자동 계산합니다.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '일상', href: '/daily' }, { name: '기념일', href: '/daily/anniversary' }]} />
      <CalculatorJsonLd name="기념일 계산기" description="사귄 날짜를 입력하면 100일, 200일, 300일, 500일, 1000일 기념일을 자동 계산합니다." url="https://moduncalc.com/daily/anniversary" />
      <FaqJsonLd items={[{q:"기념일은 사귄 날을 1일로 세나요?",a:"네, 한국에서는 사귄 날을 1일로 세는 것이 일반적입니다. 예를 들어 1월 1일에 사귀면 4월 10일이 100일입니다."},{q:"1000일은 몇 년 몇 개월인가요?",a:"1000일은 약 2년 8~9개월입니다. 정확한 날짜는 시작일에 따라 달라지며, 이 계산기에서 자동으로 확인할 수 있습니다."}]} />
      <AnniversaryCalc />
      {/* 제휴 카드 — url 이 빈 문자열이면 아무것도 그리지 않는다(data/affiliateOffers) */}
      <AffiliateCard route="/daily/anniversary" />

      <SeoSection title="기념일은 어떻게 세나요?">
        <p>
          한국에서 연애 기념일을 셀 때는 <strong>사귄 날을 1일</strong>로 봅니다.
          예를 들어 1월 1일에 사귀기 시작했다면, 그날이 1일째이므로
          100일째는 99일 후인 <strong>4월 10일</strong>이 됩니다.
        </p>
        <SeoList>
          <li><strong>100일</strong> — 시작일 + 99일. 한국 커플 문화의 대표 기념일.</li>
          <li><strong>200일</strong> — 시작일 + 199일. 100일 다음 주요 기념일.</li>
          <li><strong>300일</strong> — 시작일 + 299일. 1주년 전 마지막 백일 단위.</li>
          <li><strong>500일</strong> — 약 1년 4~5개월. 기념하는 커플이 많습니다.</li>
          <li><strong>1주년</strong> — 정확히 같은 월일 (365일 또는 366일 후).</li>
          <li><strong>1000일</strong> — 약 2년 9개월. 장기 연애의 상징적 날짜.</li>
        </SeoList>
        <p>
          주의할 점은 <strong>D-day 방식(0일 시작)과 기념일 방식(1일 시작)은 1일 차이</strong>가 있습니다.
          이 계산기는 한국식 기념일 방식(1일 시작)으로 계산합니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="기념일 계산, 이런 점도 궁금하실 거예요"
        items={[
          { q: '100일과 1주년 중 어떤 게 더 중요한가요?', a: '문화적으로 둘 다 중요합니다. 100일은 한국 특유의 기념일 문화이고, 1주년은 세계 공통입니다. 커플마다 의미를 부여하는 기준이 다르니 서로 대화로 정하는 게 좋습니다.' },
          { q: '기념일에 윤년은 어떻게 반영되나요?', a: '이 계산기는 윤년을 자동으로 반영합니다. 2월 29일이 포함된 기간이면 366일로, 아니면 365일로 정확하게 계산합니다.' },
          { q: '해외에서도 100일 기념일을 기념하나요?', a: '100일 기념일은 한국 특유의 문화입니다. 서양에서는 보통 월 단위(1개월, 6개월)나 연 단위(1주년)로 기념합니다. 일본에서도 100일 기념은 드뭅니다.' },
          { q: '결혼기념일도 같은 방식으로 계산하나요?', a: '결혼기념일은 보통 연 단위로 기념합니다(1주년, 5주년 등). 날짜 차이를 일 단위로 알고 싶으면 이 계산기를, 주년 단위 기념일은 D-day 계산기를 함께 활용하세요.' },
        ]}
      />

      <SeoSection title="시작일이 2026년 1월 1일이라면">
        <p>
          날짜로 바로 확인할 수 있게, 2026년 1월 1일을 시작일로 두고 주요 기념일을 계산해 봤습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">기념일</th>
                <th className="text-right p-2 font-bold">날짜</th>
                <th className="text-right p-2 font-bold">요일</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[var(--line)]"><td className="p-2 font-bold">22일</td><td className="p-2 text-right">2026년 1월 22일</td><td className="p-2 text-right">목</td></tr>
              <tr className="border-t border-[var(--line)]"><td className="p-2 font-bold">50일</td><td className="p-2 text-right">2026년 2월 19일</td><td className="p-2 text-right">목</td></tr>
              <tr className="border-t border-[var(--line)]"><td className="p-2 font-bold">100일</td><td className="p-2 text-right">2026년 4월 10일</td><td className="p-2 text-right">금</td></tr>
              <tr className="border-t border-[var(--line)]"><td className="p-2 font-bold">200일</td><td className="p-2 text-right">2026년 7월 19일</td><td className="p-2 text-right">일</td></tr>
              <tr className="border-t border-[var(--line)]"><td className="p-2 font-bold">365일</td><td className="p-2 text-right">2026년 12월 31일</td><td className="p-2 text-right">목</td></tr>
              <tr className="border-t border-[var(--line)]"><td className="p-2 font-bold">1주년</td><td className="p-2 text-right">2027년 1월 1일</td><td className="p-2 text-right">금</td></tr>
              <tr className="border-t border-[var(--line)]"><td className="p-2 font-bold">500일</td><td className="p-2 text-right">2027년 5월 15일</td><td className="p-2 text-right">토</td></tr>
              <tr className="border-t border-[var(--line)]"><td className="p-2 font-bold">1,000일</td><td className="p-2 text-right">2028년 9월 26일</td><td className="p-2 text-right">화</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          표는 2월 29일이 없는 해를 기준으로 계산했습니다. 윤년이 사이에 끼면 그 뒤 기념일은 하루씩 밀립니다.
          365일째와 1주년이 하루 차이 나는 것도 이 때문입니다. 365일은 일수를 채운 날이고,
          1주년은 같은 월일이 돌아오는 날이라 두 날짜가 같아지지 않습니다.
          선물이나 예약을 준비한다면 365일이 아니라 1주년 날짜를 기준으로 잡으세요.
        </p>
      </SeoSection>

      <SeoSection title="함께 쓰면 좋은 계산기">
        <p>
          두 날짜 사이의 정확한 일수를 구하려면 <SeoLink href="/daily/dday">D-day 계산기</SeoLink>가 편하고,
          아기 백일·돌 기념일이 궁금하면 <SeoLink href="/daily/baby100">아기 100일 계산기</SeoLink>를 이용하세요.
          만 나이가 헷갈릴 때는 <SeoLink href="/daily/age">나이 계산기</SeoLink>를 확인해 보세요.
        </p>
      </SeoSection>

      <SeoSection title="한국식 기념일은 &lsquo;만&rsquo;이 아니라 &lsquo;사귄 날 1일&rsquo;">
        <p>
          한국에서 커플 기념일을 셀 때는 <strong>사귀기 시작한 날을 1일</strong>로 봅니다.
          나이를 셀 때 쓰는 만 나이 개념과 반대라 헷갈리기 쉽습니다.
          1월 1일에 사귀기 시작했다면 그날이 1일이고, 100일은 4월 10일입니다.
          1월 1일에 100을 더하면 4월 11일이 나오는데, 시작일을 1일로 세기 때문에 하루가 당겨집니다.
        </p>
        <SeoFormula>
          <div>N일째 날짜 = 시작일 + (N − 1)일</div>
          <div>예: 1월 1일 시작 → 100일 = 1월 1일 + 99일 = 4월 10일</div>
        </SeoFormula>
        <p>
          반대로 결혼기념일이나 창립기념일 같은 &lsquo;주년&rsquo;은 만으로 셉니다.
          2020년 5월 1일에 결혼했다면 2021년 5월 1일이 1주년입니다.
          일(日) 단위는 시작일 포함, 년(年) 단위는 만 기준이라고 기억하면 편합니다.
        </p>
      </SeoSection>

      <SeoSection title="많이 챙기는 기념일과 대략의 시점">
        <SeoList>
          <li><strong>22일</strong> — 커플이 처음 챙기는 기념일로 자리 잡은 날. 약 3주 뒤입니다.</li>
          <li><strong>50일</strong> — 약 1개월 반 뒤.</li>
          <li><strong>100일</strong> — 약 3개월 하고 일주일 뒤. 가장 크게 챙기는 날입니다.</li>
          <li><strong>200일</strong> — 약 6개월 반 뒤.</li>
          <li><strong>365일</strong> — 시작일이 1월 1일이면 12월 31일입니다. 1주년은 그다음 날인 다음 해 1월 1일(366일째)이라 365일째와는 하루 차이가 납니다.</li>
          <li><strong>500일</strong> — 약 1년 4개월 반 뒤.</li>
          <li><strong>1,000일</strong> — 약 2년 8개월 20일 뒤. 윤년이 끼면 하루 차이가 납니다.</li>
        </SeoList>
        <p>
          윤년(2월 29일)이 사이에 끼면 &lsquo;며칠째&rsquo;와 &lsquo;몇 개월째&rsquo;가 어긋납니다.
          이 계산기는 실제 달력 일수로 세기 때문에 윤년을 자동으로 반영합니다.
        </p>
        <p>
          기념일 알림을 D-day로 관리하려면 <SeoLink href="/daily/dday">D-day 계산기</SeoLink>가 편하고,
          아기 백일·돌은 세는 방식이 조금 달라 <SeoLink href="/daily/baby100">아기 100일 계산기</SeoLink>를 따로 쓰시는 편이 정확합니다.
        </p>
      </SeoSection>
    </PageLayout>
  );
}

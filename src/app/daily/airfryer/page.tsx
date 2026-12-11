import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoList, SeoLink } from "@/components/SeoContent";
import AirfryerCalc from "./AirfryerCalc";
import AffiliateCard from '@/components/AffiliateCard';
export const metadata: Metadata = { title: "에어프라이어 시간·온도 변환기 - 오븐 레시피 변환", description: "오븐 레시피를 그대로 에어프라이어에 돌리면 겉만 타기 쉽죠. 온도는 10~15도 낮추고 시간은 20% 줄이는 규칙으로 바꿔 드립니다.", alternates: { canonical: "https://moduncalc.com/daily/airfryer" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "에어프라이어 시간·온도 변환기 - 오븐 레시피 변환",
    description: "오븐 레시피를 그대로 에어프라이어에 돌리면 겉만 타기 쉽죠. 온도는 10~15도 낮추고 시간은 20% 줄이는 규칙으로 바꿔 드립니다.",
    url: "https://moduncalc.com/daily/airfryer",
  },};
export default function Page() { return <PageLayout eyebrow="요리 변환" title="에어프라이어 시간·온도 변환기" description="오븐 레시피의 온도와 시간을 에어프라이어에 맞게 변환합니다.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '일상', href: '/daily' }, { name: '에어프라이어', href: '/daily/airfryer' }]} /><CalculatorJsonLd name="에어프라이어 시간·온도 변환기" description="오븐 레시피를 에어프라이어용으로 변환하세요. 온도 10~15도 낮추고, 시간 20% 줄이면 됩니다." url="https://moduncalc.com/daily/airfryer" /><FaqJsonLd items={[{q:"에어프라이어는 예열이 필요한가요?",a:"대부분의 에어프라이어는 3~5분 예열하면 충분합니다. 예열 없이 바로 조리해도 되지만, 예열하면 더 바삭한 결과를 얻을 수 있습니다."},{q:"에어프라이어와 오븐의 차이는 무엇인가요?",a:"에어프라이어는 강력한 팬으로 뜨거운 공기를 빠르게 순환시켜 조리합니다. 오븐보다 공간이 작고 공기 순환이 빨라 같은 온도에서도 더 빨리, 더 바삭하게 조리됩니다."},{q:"중간에 뒤집어야 하나요?",a:"대부분의 음식은 조리 시간의 절반 지점에서 한 번 뒤집거나 흔들어주면 골고루 익습니다. 특히 감자튀감, 치킨너겟 등은 뒤집기가 중요합니다."}]} /><AirfryerCalc afterResult={<AffiliateCard route="/daily/airfryer" />} />

      <SeoSection title="오븐 레시피 → 에어프라이어, 핵심 규칙 딱 두 개">
        <p>
          유튜브에서 본 레시피가 오븐 기준이라 에어프라이어로 돌리면 겉은 타고 속은 안 익는 경험, 다들 한 번쯤 있죠.
          사실 규칙은 간단합니다.
        </p>
        <SeoList>
          <li><strong>온도는 10~15°C 낮추기</strong> — 에어프라이어는 공간이 좁아 열 순환이 빠름. 오븐 180°C면 에어프라이어 165~170°C</li>
          <li><strong>시간은 20% 줄이기</strong> — 오븐 25분이면 에어프라이어 20분. 처음엔 짧게 하고 상태 봐가며 추가하는 게 안전</li>
        </SeoList>
        <p>
          냉동식품(치킨너겟, 감자튀김 등)은 포장지에 에어프라이어 시간이 별도 표기된 경우가 많으니 먼저 확인하세요.
        </p>
      </SeoSection>

      <SeoSection title="에어프라이어 요리별 온도·시간 참고표">
        <SeoList>
          <li><strong>냉동 치킨너겟</strong> — 180°C, 10~12분 (중간에 한 번 뒤집기)</li>
          <li><strong>감자튀김 (냉동)</strong> — 190°C, 15~18분 (흔들어주기 2회)</li>
          <li><strong>삼겹살 구이</strong> — 200°C, 15~20분 (기름 빠지게 바닥에 물 약간)</li>
          <li><strong>고구마 굽기</strong> — 180°C, 25~35분 (크기에 따라 다름, 젓가락으로 찔러보기)</li>
          <li><strong>토스트</strong> — 170°C, 3~5분 (예열 필수)</li>
        </SeoList>
      </SeoSection>

      <SeoSection title="에어프라이어 관리법 — 오래 쓰려면">
        <p>
          에어프라이어 냄새가 나기 시작했다면 바스켓과 트레이에 기름때가 쌓인 겁니다.
          매 사용 후 세척하는 게 원칙이지만, 최소한 3~4회 사용 후에는 꼭 닦아주세요.
        </p>
        <SeoList>
          <li><strong>바스켓 세척</strong> — 미지근한 물 + 주방세제. 코팅 보호를 위해 부드러운 스펀지 사용</li>
          <li><strong>냄새 제거</strong> — 바스켓에 물 200ml + 식초 1큰술 넣고 160°C 5분 돌리기</li>
          <li><strong>히터 관리</strong> — 본체를 뒤집어서 히터 부분 기름때를 주방세제 묻힌 천으로 닦기</li>
          <li><strong>코팅 벗겨짐</strong> — 눌어붙는 코팅이 벗겨지면 건강에 해로울 수 있으니 바스켓 교체 권장</li>
        </SeoList>
        <p>
          에어프라이어 평균 수명은 3~5년입니다. 코팅 상태만 잘 관리하면 충분히 오래 쓸 수 있어요.
        </p>
      </SeoSection>

      <SeoFaq
        title="에어프라이어 궁금증"
        items={[
          { q: '에어프라이어에 종이호일 써도 되나요?', a: '네, 사용 가능합니다. 다만 음식 없이 종이호일만 넣으면 팬에 의해 날아가 히터에 닿을 수 있으니, 반드시 음식 위에 올리거나 아래 깔아서 고정하세요.' },
          { q: '기름을 아예 안 넣어도 되나요?', a: '냉동식품이나 기름기 있는 고기는 기름 없이도 됩니다. 하지만 감자, 고구마, 채소 등은 오일 스프레이로 살짝 뿌려야 바삭해집니다.' },
          { q: '에어프라이어에 알루미늄 호일도 괜찮나요?', a: '바닥에 깔아 쓸 수 있지만, 공기 순환을 막으면 조리 효율이 떨어집니다. 구멍을 뚫거나 바닥만 살짝 덮는 정도로 사용하세요. 산성 음식(토마토소스 등)은 알루미늄 반응이 있을 수 있어 종이호일이 낫습니다.' },
          { q: '에어프라이어로 빵을 구울 수 있나요?', a: '간단한 빵 데우기나 크로와상 리히팅은 170°C 3~5분이면 충분합니다. 반죽부터 굽는 건 크기 제한이 있어서 머핀, 쿠키 정도가 적합해요. 오븐 만큼 고른 열 분배는 안 되지만 소량 베이킹에는 괜찮습니다.' },
          { q: '에어프라이어 전기세가 많이 나오나요?', a: '일반적으로 1,400W 모델 기준 20분 사용 시 약 70~80원입니다. 오븐(2,000~3,000W)보다 전기 소비가 적고 예열 시간도 짧아서 에너지 효율은 더 좋은 편이에요.' },
        ]}
      />
      <SeoSection title="전기요금은 생각보다 크지 않습니다">
        <p>
          에어프라이어 소비전력은 보통 1,300~1,800W입니다. 1,500W 모델로 20분 돌리면 <strong>0.5kWh</strong>를 쓰고,
          주택용 전력 기준으로 <strong>한 번에 75~100원</strong> 정도입니다. 한 달에 30번 쓰면 2,300~3,000원 수준입니다.
        </p>
        <p>
          이 계산에서 빠지기 쉬운 것이 <strong>누진제</strong>입니다. 주택용 전력은 사용량이 구간을 넘으면 단가가 올라가서,
          에어프라이어 자체가 쓰는 전기는 적어도 이미높은 구간에 걸려 있으면 체감 단가가 더 비쌀 수 있습니다.
          여름철 에어컨과 겹치는 달이라면 <SeoLink href="/daily/electric">전기요금 계산기</SeoLink>로
          전체 사용량을 먼저 확인해 보는 편이 정확합니다.
        </p>
        <p>
          오븐과 비교하면 200℃까지 올리는 데 걸리는 시간이 짧아 총 소비전력은 에어프라이어가 적은 편입니다.
          다만 한 번에 넣을 수 있는 양이 적어 두 번 나눠 돌리면 차이가 줄어듭니다.
          <strong>소량을 빠르게</strong>할 때 유리하다고 기억하시면 됩니다.
        </p>
      </SeoSection>

    </PageLayout>; }

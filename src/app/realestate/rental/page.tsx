import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq } from "@/components/SeoContent";
import SeriesLinks from "@/components/SeriesLinks";
import RentalCalc from "./RentalCalc";

export const metadata: Metadata = {
  title: "임대수익률 계산기 - 부동산 투자 수익률",
  description: "매매가, 보증금, 월세, 대출 조건을 입력하면 총수익률·순수익률·투자금 회수기간을 자동 계산합니다.",
  alternates: { canonical: "https://moduncalc.com/realestate/rental" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "임대수익률 계산기 - 부동산 투자 수익률",
    description: "매매가, 보증금, 월세, 대출 조건을 입력하면 총수익률·순수익률·투자금 회수기간을 자동 계산합니다.",
    url: "https://moduncalc.com/realestate/rental",
  },
};

export default function Page() {
  return (
    <PageLayout eyebrow="부동산 투자 분석" title="임대수익률 계산기" description="매매가와 월세를 입력하면 총수익률·순수익률을 바로 계산해 드려요.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '부동산', href: '/realestate' }, { name: '임대수익률', href: '/realestate/rental' }]} />
      <CalculatorJsonLd name="임대수익률 계산기" description="매매가, 보증금, 월세, 대출 조건으로 총수익률·순수익률·회수기간을 계산합니다." url="https://moduncalc.com/realestate/rental" />
      <FaqJsonLd items={[{q:"총수익률과 순수익률의 차이는?",a:"총수익률은 연 임대료÷매매가, 순수익률은 경비·대출이자를 뺀 실질 수익률입니다."},{q:"적정 임대수익률은 어느 정도인가요?",a:"일반적으로 연 4~6%면 양호, 3% 미만은 은행 금리 대비 메리트가 낮습니다."},{q:"공실 리스크는 어떻게 대비하나요?",a:"연 1~2개월 공실을 감안하여 수익률을 산정하는 것이 현실적입니다."}]} />
      <RentalCalc />

      <SeoSection title="임대수익률, 광고 수익률과 실제 수익률은 다릅니다">
        <p>
          부동산 투자 상담 가면 &quot;수익률 5%&quot; 이런 말을 쉽게 하는데,
          이게 총수익률인지 순수익률인지 꼭 따져봐야 합니다.
          총수익률은 단순히 연 임대료를 매매가로 나눈 건데, 여기서 빠지는 비용이 꽤 많거든요.
        </p>
        <p>
          실제로 계산하면 재산세, 종합소득세, 건물 관리비, 수선비, 공실 기간 등을 다 빼야 합니다.
          오피스텔 같은 경우 관리비가 월 10~20만원씩 나가고, 공실이 연 1~2개월은 생기는 게 보통이에요.
          표면 수익률 5%가 실제로는 3% 아래로 떨어지는 경우가 허다합니다.
        </p>
        <p>
          대출 끼고 투자하면 레버리지 효과가 있지만, 금리가 올라가면 이자 부담에 역전세까지 겹쳐서
          수익률이 마이너스가 되는 상황도 현실적으로 존재합니다.
          투자 전에 보수적으로 계산해보는 게 나중에 후회를 줄여요.
        </p>
      </SeoSection>

      <SeoSection title="총수익률 vs 순수익률, 구체적으로 얼마나 차이 날까?">
        <p>
          매매가 3억, 보증금 5천만원, 월세 80만원인 원룸 오피스텔을 예로 들어볼게요.
          총수익률은 월세 80만원 × 12 ÷ 3억 = <strong>3.2%</strong>입니다.
          근데 여기서 연간 관리비 약 180만원, 재산세 약 30만원, 수선비 50만원, 공실 1개월분 80만원을 빼면
          순수익은 960만원 - 340만원 = 620만원, <strong>순수익률 2.07%</strong>까지 떨어져요.
        </p>
        <p>
          사실 은행 정기예금 이율이 3.5%인 시기에 2%대 수익률이면 솔직히 의미가 없습니다.
          시세 차익을 기대하는 투자가 아니라면, 순수익률 기준으로 최소 4% 이상 나오는 물건을 찾아야 해요.
          양도소득세까지 미리 계산하려면 <a href="/realestate/transfer">양도세 계산기</a>를 참고하세요.
        </p>
      </SeoSection>

      <SeoSection title="주요 지역별 평균 임대수익률 참고">
        <p>
          서울 강남권 오피스텔은 총수익률 2.5~3.5%, 강북·경기권은 4~5% 선이에요.
          지방 주요 도시(대전, 대구, 광주)는 5~7%까지 나오는 물건도 있지만 공실 리스크가 높습니다.
          수익률이 높다고 무조건 좋은 게 아니라, 공실률과 감가상각을 같이 봐야 합니다.
        </p>
        <p>
          근데 이게 평균이라 같은 서울이라도 역세권이냐, 대학가냐, 오피스가냐에 따라 편차가 큽니다.
          투자 전에 네이버 부동산이나 호갱노노에서 해당 건물의 실제 거래가와 임대 시세를 반드시 크로스체크하세요.
        </p>
      </SeoSection>

      <SeoFaq
        title="임대수익률 실전 Q&A"
        items={[
          { q: '공실률은 얼마로 잡는 게 현실적인가요?', a: '입지에 따라 다르지만, 보수적으로 연 1~2개월(8~17%)을 공실로 잡는 게 안전합니다. 역세권 오피스텔은 낮고, 외곽 빌라는 공실 리스크가 더 높아요.' },
          { q: '임대소득세는 어떻게 계산하나요?', a: '주택 임대소득은 연 2,000만원 이하면 분리과세(14%)를 선택할 수 있고, 초과하면 종합소득세로 합산 과세됩니다. 필요경비율은 등록임대사업자 60%, 미등록 50%예요.' },
          { q: '적정 임대수익률 기준이 있나요?', a: '일반적으로 순수익률 4% 이상이면 투자 가치가 있다고 봅니다. 3% 미만이면 은행 정기예금 금리와 비교했을 때 위험 대비 메리트가 낮은 편이에요.' },
          { q: '대출 끼고 투자하면 수익률이 올라가나요?', a: '레버리지 효과로 자기자본 수익률은 올라가지만, 금리가 임대수익률보다 높으면 역레버리지가 됩니다. 대출금리 4%인데 순수익률 3%면 투자할수록 손해예요.' },
          { q: '오피스텔과 아파트 임대 수익률 중 뭐가 높나요?', a: '일반적으로 오피스텔이 월세 수익률은 높지만, 시세 차익은 아파트가 유리합니다. 오피스텔은 관리비가 높고 감가상각도 빨라서 총수익은 케이스별로 다릅니다.' },
        ]}
      />
      <SeriesLinks route="/realestate/rental" />
    </PageLayout>
  );
}

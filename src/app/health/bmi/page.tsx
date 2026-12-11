import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { SeoSource, SeoSection, SeoFaq, SeoList, SeoLink } from '@/components/SeoContent';
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { ogImageUrl } from "@/utils/og";
import BmiCalculator from "./BmiCalculator";
import AffiliateCard from '@/components/AffiliateCard';

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp = await searchParams;
  const height = sp.height ? +sp.height : 0;
  const weight = sp.weight ? +sp.weight : 0;

  const base: Metadata = {
    title: "BMI 계산기 - 체질량지수·비만도 판정",
    description: "키와 체중만 넣으면 BMI가 나옵니다. 한국은 23부터 과체중으로 보는 아시아태평양 기준을 씁니다. 근육이 많으면 BMI가 높게 나오는 이유까지 설명합니다.",
    alternates: { canonical: "https://moduncalc.com/health/bmi" },
    openGraph: {
      ...KO_OPEN_GRAPH,
      title: "BMI 계산기 - 체질량지수·비만도 판정",
      description: "키와 체중만 넣으면 BMI가 나옵니다. 한국은 23부터 과체중으로 보는 아시아태평양 기준을 씁니다. 근육이 많으면 BMI가 높게 나오는 이유까지 설명합니다.",
      url: "https://moduncalc.com/health/bmi",
    },
  };

  if (height > 0 && weight > 0) {
    const bmi = weight / Math.pow(height / 100, 2);
    base.openGraph = {
      ...KO_OPEN_GRAPH,
      title: "BMI 계산기 - 체질량지수·비만도 판정",
      description: "키와 체중만 넣으면 BMI가 나옵니다. 한국은 23부터 과체중으로 보는 아시아태평양 기준을 씁니다. 근육이 많으면 BMI가 높게 나오는 이유까지 설명합니다.",
      url: "https://moduncalc.com/health/bmi",
      images: [{ url: ogImageUrl({ title: 'BMI 계산기', result: `BMI ${bmi.toFixed(1)}`, inputs: `${height}cm · ${weight}kg` }), width: 1200, height: 630 }],
    };
  }

  return base;
}

export default function Page() {
  return (
    <PageLayout eyebrow="WHO 아시아태평양 기준" title="BMI 계산기" description="키와 체중으로 체질량지수(BMI)와 비만도를 확인하세요.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '건강', href: '/health' }, { name: 'BMI', href: '/health/bmi' }]} />
      <CalculatorJsonLd name="BMI 계산기" description="키와 체중으로 BMI를 계산하고 비만도를 확인하세요. WHO 아시아태평양 기준." url="https://moduncalc.com/health/bmi" />
      <FaqJsonLd items={[{q:"정상 BMI 범위는?",a:"아시아태평양 기준 18.5~22.9가 정상 범위입니다."},{q:"BMI가 과체중이면 어떻게 해야 하나요?",a:"식이조절과 규칙적인 운동을 병행하되, BMI는 체지방률을 반영하지 않으므로 근육량이 많은 경우 높게 나올 수 있습니다."}]} />
      <BmiCalculator afterResult={<AffiliateCard route="/health/bmi" />} />

      <SeoSection title="건강검진표에 BMI 나오는데 왜 또 재야 하나요">
        <p>회사 건강검진 받으면 BMI가 나오긴 하는데, 1년에 한 번이잖아요. 다이어트 시작하거나 운동 루틴 바꿨을 때 중간중간 확인하려면 직접 재보는 게 빠릅니다. 근데 BMI만 보면 안 되는 게, 헬스 하는 사람은 근육 때문에 BMI가 과체중으로 나올 수 있어요.</p>
        <p>한국은 WHO 아시아태평양 기준을 씁니다. 서양 기준(25 이상 과체중)보다 엄격해서 23 이상이면 과체중이에요. 사실 한국인은 같은 BMI에서도 내장지방이 더 많다는 연구 결과 때문에 기준이 낮습니다. 체지방률까지 같이 보면 더 정확하니까 체지방률 계산기도 함께 써보세요.</p>
      </SeoSection>

      <SeoSection title="키·체중별 BMI 계산 예시">
        <p>
          이 페이지 계산기에 키와 체중을 그대로 넣어 나온 결과입니다.
          판정은 WHO 아시아태평양 기준(18.5 미만 저체중, 23 이상 과체중, 25 이상 비만)을 따릅니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">키 · 체중</th>
                <th className="text-right p-2 font-bold">BMI</th>
                <th className="text-right p-2 font-bold">판정</th>
                <th className="text-right p-2 font-bold">정상 체중 범위</th>
                <th className="text-right p-2 font-bold">표준체중</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">165cm · 48kg</td>
                <td className="p-2 text-right">17.6</td>
                <td className="p-2 text-right">저체중</td>
                <td className="p-2 text-right">50.4~62.3kg</td>
                <td className="p-2 text-right">58.5kg</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">160cm · 55kg</td>
                <td className="p-2 text-right">21.5</td>
                <td className="p-2 text-right">정상</td>
                <td className="p-2 text-right">47.4~58.6kg</td>
                <td className="p-2 text-right">54.0kg</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">170cm · 70kg</td>
                <td className="p-2 text-right">24.2</td>
                <td className="p-2 text-right">과체중</td>
                <td className="p-2 text-right">53.5~66.2kg</td>
                <td className="p-2 text-right">63.0kg</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">180cm · 95kg</td>
                <td className="p-2 text-right">29.3</td>
                <td className="p-2 text-right">비만 1단계</td>
                <td className="p-2 text-right">59.9~74.2kg</td>
                <td className="p-2 text-right">72.0kg</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          170cm·70kg은 서양 기준(25 미만 정상)으로는 정상이지만, 아시아태평양 기준으로는 23을 넘어 <strong>과체중</strong>입니다.
          같은 몸무게라도 어느 기준을 쓰느냐에 따라 판정이 달라지니, 국내 건강검진 결과와 비교할 때는 아시아 기준을 보세요.
        </p>
        <p>
          <strong>주의할 점</strong> — BMI는 근육과 지방을 구분하지 못합니다. 근력 운동을 꾸준히 하는 사람은
          BMI가 25를 넘어도 체지방률이 낮을 수 있고, 반대로 마른 비만은 BMI가 정상이어도 위험이 있습니다.
          어린이·청소년은 성별·나이별 백분위로 판정해야 하므로 성인 기준을 적용하면 안 됩니다.
        </p>
      </SeoSection>

      <SeoSection title="마른 비만, BMI로는 모릅니다">
        <p>
          BMI 22인데 체지방률이 30%가 넘는 경우가 있어요. 이걸 &quot;마른 비만&quot;이라고 하는데, 특히 운동 없이 식이조절만으로 다이어트한 분들에게 많습니다.
          근육량은 줄고 내장지방은 그대로라서, 겉보기엔 날씬한데 대사증후군 위험은 오히려 높아요.
        </p>
        <p>
          마른 비만을 잡아내려면 BMI 말고 <strong>허리둘레</strong>를 같이 봐야 합니다. 남성 90cm, 여성 85cm 이상이면 내장지방이 과다한 것으로 봅니다.
          더 정확하게 알려면 <SeoLink href="/health/bodyfat">체지방률 계산기</SeoLink>를 써보세요.
        </p>
      </SeoSection>

      <SeoSection title="연령대별 평균 BMI — 내가 어디쯤인지">
        <p>
          국민건강영양조사(2024) 기준 한국 성인 평균 BMI는 남성 24.8, 여성 23.2입니다.
          나이대별로 보면 30~40대에서 가장 높고, 70대 이후에는 다시 낮아지는 패턴이에요.
        </p>
        <SeoList>
          <li><strong>20대</strong> — 남 23.5 / 여 21.8 (가장 낮은 연령대)</li>
          <li><strong>30대</strong> — 남 25.2 / 여 22.9</li>
          <li><strong>40대</strong> — 남 25.4 / 여 23.3</li>
          <li><strong>50대</strong> — 남 24.9 / 여 24.1</li>
          <li><strong>60대</strong> — 남 24.3 / 여 24.5 (여성은 폐경 후 상승)</li>
        </SeoList>
        <p>
          솔직히 &quot;평균&quot;이 정상은 아닙니다. 한국 성인 남성의 약 46%가 BMI 25 이상(비만)인 게 현실이에요.
          BMI는 첫 번째 스크리닝이고, 진짜 건강 상태는 <SeoLink href="/health/bmr">기초대사량</SeoLink>과 체지방률까지 봐야 그림이 완성됩니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="BMI 관련 자주 묻는 질문"
        items={[
          { q: 'BMI 25인데 건강하면 괜찮은 건가요?', a: '혈압, 혈당, 콜레스테롤이 정상이면 당장 문제는 아니지만, 아시아 기준으로는 비만 1단계입니다. 허리둘레가 남성 90cm, 여성 85cm 이상이면 내장지방 위험이 있어요.' },
          { q: '근육이 많아도 BMI가 높게 나오나요?', a: '네. BMI는 근육과 지방을 구분하지 못합니다. 웨이트를 꾸준히 하는 사람이라면 체지방률 계산기를 병행하는 게 낫습니다.' },
          { q: '아이의 BMI는 성인 기준으로 판단하면 안 되나요?', a: '맞아요. 어린이는 성별·나이별 백분위로 판정합니다. 어린이 BMI 계산기를 이용하세요.' },
          { q: 'BMI가 보험료에 영향을 주나요?', a: '실손보험 가입 시 BMI 30 이상이면 할증되거나 가입이 제한될 수 있습니다. 건강보험료에는 직접 영향은 없지만, 비만으로 인한 진료비가 늘면 간접적으로 부담이 커집니다.' },
          { q: '다이어트 중인데 BMI를 얼마나 자주 재야 하나요?', a: '주 1회, 같은 시간(아침 공복)에 재는 게 좋습니다. 매일 재면 수분량 변화 때문에 스트레스만 받아요. 한 달 단위로 추이를 보는 게 정신 건강에도 이롭습니다.' },
        ]}
      />
      <SeoSource route="/health/bmi" />
    </PageLayout>
  );
}

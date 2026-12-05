import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import { SeoSource, SeoFaq } from '@/components/SeoContent';
import Card from "@/components/Card";
import { CalculatorJsonLd, FaqJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "청년도약계좌 vs 청년미래적금 비교 - 어떤 게 유리할까? (2026)",
  description:
    "청년도약계좌와 청년미래적금, 둘 다 된다면 어디가 유리할까요? 2026년 금리와 정부지원, 가입조건을 같은 표에 놓고 비교했습니다.",
  alternates: { canonical: "https://moduncalc.com/guide/doyak-vs-mirae" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "청년도약계좌 vs 청년미래적금 비교 (2026)",
    description:
      "청년도약계좌와 청년미래적금, 둘 다 된다면 어디가 유리할까요? 2026년 금리와 정부지원, 가입조건을 같은 표에 놓고 비교했습니다.",
    url: "https://moduncalc.com/guide/doyak-vs-mirae",
  },
};

const faqItems = [
  {
    q: "청년도약계좌와 청년미래적금을 동시에 가입할 수 있나요?",
    a: "두 상품의 동시 가입은 가능합니다. 다만 환승 제도를 통해 청년미래적금 만기 후 도약계좌로 이전하는 전략도 고려해볼 수 있습니다.",
  },
  {
    q: "소득이 낮을수록 어떤 상품이 유리한가요?",
    a: "총급여 2,400만원 이하라면 청년도약계좌의 정부기여금이 월 최대 3.3만원으로 가장 높아, 도약계좌가 상대적으로 유리합니다.",
  },
  {
    q: "환승 제도란 무엇인가요?",
    a: "청년미래적금 만기 자금을 청년도약계좌로 일시 납입할 수 있는 제도입니다. 미래적금 3년 + 도약계좌 5년으로 장기 자산을 형성하는 전략이 가능합니다.",
  },
];

export default function DoyakVsMiraeGuidePage() {
  return (
    <PageLayout
      eyebrow="가이드"
      title="청년도약계좌 vs 청년미래적금"
      description="2026년 기준 두 상품의 금리·정부지원·가입조건을 상세 비교합니다."
    >
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '가이드', href: '/guide' }, { name: 'doyak-vs-mirae', href: '/guide/doyak-vs-mirae' }]} />
      <CalculatorJsonLd
        name="청년도약계좌 vs 청년미래적금 비교 가이드"
        description="두 상품의 금리, 정부지원, 가입조건을 상세 비교합니다."
        url="https://moduncalc.com/guide/doyak-vs-mirae"
      />
      <FaqJsonLd items={faqItems} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline:
              "청년도약계좌 vs 청년미래적금 비교 - 어떤 게 유리할까? (2026)",
            description:
              "두 상품의 금리, 정부지원, 가입조건을 상세 비교합니다.",
            datePublished: "2026-01-01",
            dateModified: "2026-07-12",
            author: {
              "@type": "Organization",
              name: "모든 계산기",
              url: "https://moduncalc.com",
            },
          }),
        }}
      />

      <Card>
        <h2 className="text-base font-extrabold mb-3">두 상품 개요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <b>청년도약계좌</b>와 <b>청년미래적금</b>은 모두 정부가 청년의 자산 형성을 지원하기 위해 만든 금융 상품입니다. 두 상품 모두 일반 적금보다 높은 수익률을 제공하지만, 만기·지원 방식·가입 조건이 크게 다릅니다. 어떤 상품이 나에게 유리한지 꼼꼼히 비교해보겠습니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          <b>청년도약계좌</b>는 5년(60개월) 만기의 장기 적금으로, 정부가 소득 구간에 따라 매월 기여금을 지원하고 이자소득이 비과세됩니다. <b>청년미래적금</b>은 3년(36개월) 만기의 중기 적금으로, 기본금리 5%에 우대금리 최대 3%를 더해 높은 금리를 제공하며, 이자소득이 비과세됩니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">가입 조건 비교</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">구분</th>
                <th className="text-left p-2 font-bold">청년도약계좌</th>
                <th className="text-left p-2 font-bold">청년미래적금</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[#eee]">
                <td className="p-2 font-bold">나이</td>
                <td className="p-2">만 19~34세</td>
                <td className="p-2">만 19~34세</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2 font-bold">개인소득</td>
                <td className="p-2">총급여 7,500만원 이하</td>
                <td className="p-2">총급여 5,000만원 이하</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2 font-bold">가구소득</td>
                <td className="p-2">중위 250% 이하</td>
                <td className="p-2">중위 180% 이하</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2 font-bold">만기</td>
                <td className="p-2">5년 (60개월)</td>
                <td className="p-2">3년 (36개월)</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2 font-bold">월 납입한도</td>
                <td className="p-2">최대 70만원</td>
                <td className="p-2">최대 50만원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          도약계좌는 소득 조건이 더 넓지만 5년의 장기 유지가 필요합니다. 미래적금은 가입 문턱이 다소 높지만 3년으로 비교적 빠르게 만기를 맞을 수 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">금리 및 정부 지원 비교</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <b>청년도약계좌</b>의 기본금리는 은행별로 연 3.5~4.5% 수준이며, 여기에 정부기여금이 추가됩니다. 정부기여금은 소득 구간에 따라 월 최대 3.3만원(총급여 2,400만원 이하)에서 최소 2.1만원(총급여 4,800~7,500만원)까지 지급됩니다. 이자소득은 전액 비과세됩니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <b>청년미래적금</b>은 기본금리 연 5%에 우대금리 최대 3%를 더해 최대 연 8%의 금리를 제공합니다. 우대금리 조건은 급여이체, 카드 실적, 자동이체 등 은행별로 다릅니다. 이자소득 역시 비과세 혜택이 적용됩니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          두 상품의 비과세 혜택이 얼마나 큰지 체감하려면 일반 적금과 비교해 보는 것이 빠릅니다. 시중은행 적금은 이자에서 <b>15.4%</b>가 원천징수되므로,{" "}
          <Link href="/savings/interest" className="text-[var(--primary)] font-bold hover:underline">적금 이자 계산기</Link>에 같은 금리와 납입액을 넣어 세후 수령액을 비교해 보세요.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">항목</th>
                <th className="text-left p-2 font-bold">청년도약계좌</th>
                <th className="text-left p-2 font-bold">청년미래적금</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[#eee]">
                <td className="p-2 font-bold">기본금리</td>
                <td className="p-2">연 3.5~4.5%</td>
                <td className="p-2">연 5%</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2 font-bold">우대금리</td>
                <td className="p-2">은행별 상이</td>
                <td className="p-2">최대 +3%</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2 font-bold">정부지원</td>
                <td className="p-2">정부기여금 (월 2.1~3.3만원)</td>
                <td className="p-2">이자소득 비과세</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2 font-bold">비과세</td>
                <td className="p-2">이자소득 전액</td>
                <td className="p-2">이자소득 전액</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">환승 제도 활용 전략</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          <b>환승 제도</b>란 청년미래적금 만기 수령액을 청년도약계좌로 일시 납입할 수 있는 제도입니다. 미래적금 3년 만기 후 도약계좌로 이전하면, 총 8년간(3년 + 5년) 정부 지원을 받으며 자산을 형성할 수 있습니다. 이 방식으로 단순히 한 상품만 유지하는 것보다 더 높은 총 수익을 기대할 수 있습니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          다만 환승 시에도 도약계좌의 가입 조건(나이, 소득)을 충족해야 하며, 환승 가능 금액은 미래적금 만기 수령액 범위 내에서 도약계좌 납입한도를 초과하지 않아야 합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">만기 수령액 시뮬레이션 비교</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          월 50만원을 납입한다고 가정했을 때의 만기 수령액을 비교해보겠습니다. 아래 표는 예시이므로, 본인 소득 구간과 납입액을 넣은 결과는{" "}
          <Link href="/savings/doyak" className="text-[var(--primary)] font-bold hover:underline">청년도약계좌 계산기</Link>와{" "}
          <Link href="/savings/mirae" className="text-[var(--primary)] font-bold hover:underline">청년미래적금 계산기</Link>에서 각각 확인하는 편이 정확합니다.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">구분</th>
                <th className="text-right p-2 font-bold">청년도약계좌 (5년)</th>
                <th className="text-right p-2 font-bold">청년미래적금 (3년)</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[#eee]">
                <td className="p-2">총 납입액</td>
                <td className="p-2 text-right">3,000만원</td>
                <td className="p-2 text-right">1,800만원</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2">이자 수익</td>
                <td className="p-2 text-right">약 460만원</td>
                <td className="p-2 text-right">약 280만원</td>
              </tr>
              <tr className="border-t border-[#eee]">
                <td className="p-2">정부기여금</td>
                <td className="p-2 text-right">약 150만원</td>
                <td className="p-2 text-right">-</td>
              </tr>
              <tr className="border-t border-[#eee] font-bold">
                <td className="p-2">예상 수령액</td>
                <td className="p-2 text-right">약 3,610만원</td>
                <td className="p-2 text-right">약 2,080만원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          정확한 만기 수령액은 금리와 개인 소득 조건에 따라 달라집니다.{" "}
          <Link href="/savings/doyak" className="text-[var(--primary)] font-bold hover:underline">청년도약계좌 계산기</Link>와{" "}
          <Link href="/savings/mirae" className="text-[var(--primary)] font-bold hover:underline">청년미래적금 계산기</Link>에서 본인의 조건에 맞는 정확한 수령액을 확인해보세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">어떤 상품이 나에게 유리할까?</h2>
        <ul className="text-sm text-[#4E5968] leading-relaxed space-y-2 list-disc pl-5 mb-3">
          <li><b>5년 이상 장기 저축 가능 + 총급여 4,800만원 이하:</b> 청년도약계좌가 유리합니다. 정부기여금과 비과세 혜택을 모두 받을 수 있습니다.</li>
          <li><b>3년 내 자금이 필요 + 높은 금리 선호:</b> 청년미래적금이 유리합니다. 우대금리 충족 시 최대 연 8%의 높은 금리를 받을 수 있습니다.</li>
          <li><b>두 상품 모두 조건 충족:</b> 미래적금 3년 납입 후 환승 제도를 활용해 도약계좌로 이전하는 &quot;릴레이 전략&quot;이 가장 효과적입니다.</li>
          <li><b>총급여 5,000만원 초과:</b> 미래적금 가입이 불가하므로 도약계좌만 선택할 수 있습니다.</li>
        </ul>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">비과세 혜택이 금액으로 얼마인가</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          두 상품의 공통 장점은 <b>이자소득세 15.4% 면제</b>입니다. 일반 적금은 이자를 받을 때
          소득세 14%와 지방소득세 1.4%가 원천징수되는데, 그만큼을 그대로 더 받는 구조입니다.
          정부기여금과 별개로 계산되는 혜택입니다.
        </p>
        <div className="bg-[var(--bg)] rounded-xl p-3.5 flex flex-col gap-1 text-[13px] text-[var(--ink)] leading-relaxed my-3">
          <div>월 70만원 × 36개월, 연 5% 단리 가정</div>
          <div>원금 25,200,000원 · 이자 1,942,500원</div>
          <div>일반과세라면 세금 299,145원</div>
          <div>비과세이므로 그 299,145원을 그대로 수령</div>
        </div>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          금리가 같다면 비과세 상품이 약 0.8%p 높은 금리와 같은 효과를 냅니다. 그래서 일반 적금의
          표시 금리가 조금 더 높아 보여도, <b>세후로 비교하면 뒤집히는 경우</b>가 많습니다.
          상품을 비교할 때는 표시 금리가 아니라 만기 실수령액으로 봐야 합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">중도해지 위험을 먼저 계산하세요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          두 상품 모두 <b>만기까지 유지해야 혜택이 온전합니다.</b> 중도해지하면 정부기여금과
          비과세 혜택을 받지 못하거나 일부만 받게 되고, 약정금리 대신 중도해지이율이 적용됩니다.
          3년은 짧지 않은 기간이라 이 위험이 실제로 발생합니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          그래서 납입액을 정할 때 <b>상한까지 넣는 것이 항상 최선은 아닙니다.</b> 월 70만원을
          넣다가 2년 차에 해지하는 것보다, 월 40만원으로 3년을 완주하는 쪽이 받는 금액이 더 클 수
          있습니다. 생활비에서 빼도 흔들리지 않는 금액을 기준으로 잡으세요.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          해지 사유 중 일부는 <b>특별중도해지</b>로 인정되어 혜택을 유지할 수 있습니다. 인정 범위는
          상품별로 다르고 개정되므로, 가입 전에 해당 은행 상품설명서와 서민금융진흥원 안내에서
          직접 확인하시기 바랍니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
        <div className="space-y-4">
          {faqItems.map((item, i) => (
            <div key={i}>
              <h3 className="text-sm font-bold mb-1">Q. {item.q}</h3>
              <p className="text-sm text-[#4E5968] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </Card>

      <SeoFaq
        title="환승 판단, 이런 상황이라면"
        items={[
          { q: '도약계좌 37개월째인데 해지하고 미래적금 가입이 나은가요?', a: '일반 해지하면 정부기여금 반환 + 이자과세라 손해가 큽니다. 특별중도해지 사유에 해당하지 않는 한 만기까지 유지하는 게 유리해요. 두 상품 동시 가입이 가능하므로 미래적금을 별도로 가입하는 방법도 있습니다.' },
          { q: '두 상품 다 비과세인데 일반 적금 대비 실제 차이가 얼마나 되나요?', a: '일반 적금은 이자에서 15.4%를 떼니까, 연 5% 적금이면 실질 금리가 약 4.2%로 떨어집니다. 비과세 상품은 5% 그대로 받으니까 월 50만원, 3년 기준으로 약 40~50만원 차이가 나요.' },
          { q: '소득이 올라서 도약계좌 기여금 구간이 바뀌면?', a: '매년 소득을 재심사해서 기여금 구간이 조정됩니다. 소득이 올라가면 기여금이 줄어들 수 있지만, 총급여 7,500만원을 초과하지 않는 한 가입 자격 자체는 유지돼요.' },
        ]}
      />
      <SeoSource route="/guide/doyak-vs-mirae" />
    </PageLayout>
  );
}

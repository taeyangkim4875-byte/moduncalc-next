import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import AffiliateCard from "@/components/AffiliateCard";
import AdFitBanner from "@/components/AdFitBanner";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoLink, SeoSource } from "@/components/SeoContent";
import SeriesLinks from "@/components/SeriesLinks";
import { SeoBarChart, SeoSampleIO } from "@/components/SeoChart";
import ConvertCalc from "./ConvertCalc";
export const metadata: Metadata = { title: "전월세 전환 계산기 - 전세↔월세 변환", description: "전세 3억을 월세로 바꾸면 월세가 얼마인지, 법정 전환율로 계산합니다. 보증금을 줄일 때 월세가 얼마나 오르는지, 계약서에서 볼 지점까지 짚었습니다.", alternates: { canonical: "https://moduncalc.com/realestate/convert" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "전월세 전환 계산기 - 전세↔월세 변환",
    description: "전세 3억을 월세로 바꾸면 월세가 얼마인지, 법정 전환율로 계산합니다. 보증금을 줄일 때 월세가 얼마나 오르는지, 계약서에서 볼 지점까지 짚었습니다.",
    url: "https://moduncalc.com/realestate/convert",
  },};
export default function Page() { return (<PageLayout eyebrow="2026 법정전환율 기준" title="전월세 전환 계산기" description="전세와 월세를 법정전환율 기준으로 전환해 드려요.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '부동산', href: '/realestate' }, { name: '전월세 전환', href: '/realestate/convert' }]} /><CalculatorJsonLd name="전월세 전환 계산기" description="전세와 월세를 법정전환율 기준으로 전환해 드려요." url="https://moduncalc.com/realestate/convert" /><FaqJsonLd items={[{q:"법정전환율이란 무엇인가요?",a:"전세를 월세로 전환할 때 적용하는 법정 상한 이율입니다. 기준금리+2%와 연 10% 중 낮은 값."},{q:"임대인이 마음대로 전환율을 올릴 수 있나요?",a:"법정전환율을 초과할 수 없습니다."},{q:"전세와 월세 중 어느 쪽이 유리한가요?",a:"금리가 높을수록 월세가, 낮을수록 전세가 유리합니다. 목돈 운용 능력에 따라 다릅니다."}]} /><ConvertCalc />
      {/* 제휴 카드 — url 이 빈 문자열이면 아무것도 그리지 않는다(data/affiliateOffers) */}
      <AffiliateCard route="/realestate/convert" />
      <SeriesLinks route="/realestate/convert" />
      <AdFitBanner slot="middle" />

      <SeoSampleIO
        inputs={[
          { label: '전세 보증금', value: '3억원' },
          { label: '전환율', value: '4.5%' },
        ]}
        outputs={[
          { label: '전액 월세 전환 시', value: '월 112.5만원' },
          { label: '보증금 1억 남길 때', value: '월 75만원' },
        ]}
        note="법정 전환율은 기준금리 + 2% 와 연 10% 중 낮은 값이 상한입니다. 실제 계약 전환율은 집주인과 협의로 정해집니다."
      />

      <SeoBarChart
        title="전세 보증금별 전액 월세 전환액"
        caption="전환율 4.5% 기준. 보증금을 남기면 그만큼 월세가 줄어듭니다."
        unit="만원"
        items={[
          { label: '전세 2억', value: 75 },
          { label: '전세 3억', value: 112.5, highlight: true },
          { label: '전세 4억', value: 150 },
          { label: '전세 5억', value: 187.5 },
        ]}
      />

      <SeoSection title="전월세 전환, 계산 한 번 잘못하면 수십만원 차이">
        <p>
          작년에 전세 계약 갱신하면서 집주인이 &quot;보증금 5천만원 올리는 대신 월세 20만원 깎아줄게&quot;라고 했는데,
          이게 유리한 건지 바로 판단이 안 되더라고요.
          법정전환율로 계산해보니 실제로는 월세 17만원만 깎아주는 게 맞는 금액이었습니다.
        </p>
        <p>
          법정 전월세전환율 상한은 <strong>한국은행 기준금리 + 2%p</strong>와 <strong>연 10%</strong> 중 낮은 값입니다.
          2026년 11월 기준금리가 3.25%이므로 지금 계약이라면 상한은 <strong>5.25%</strong>입니다.
          임대인이 이 비율을 초과해서 전환하면 임차인이 초과분을 거부할 수 있어요.
          근데 현실에서는 이 비율을 아는 세입자가 많지 않아서, 집주인 말대로 따라가는 경우가 태반이에요.
        </p>
        <p>
          보증금을 올리고 월세를 내리면 매월 지출은 줄지만 목돈이 묶이고,
          반대로 보증금을 낮추고 월세를 올리면 목돈을 굴릴 수 있는 대신 고정 지출이 늘어납니다.
          금리가 높을 때는 보증금을 낮추는 쪽이, 낮을 때는 전세가 유리한 편입니다.
        </p>
      </SeoSection>

      <SeoSection title="보증금을 줄이면 월세가 얼마나 오를까?">
        <p>
          법정 상한 5.25%를 적용해 이 계산기로 계산한 값입니다. 보증금을 줄인 만큼 다음 식으로 월세가 붙습니다.
          <strong>(줄어든 보증금 × 전환율 ÷ 12)</strong>
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">전세 → 보증금</th>
                <th className="text-right p-2 font-bold">줄어든 보증금</th>
                <th className="text-right p-2 font-bold">월세 (5.25%)</th>
                <th className="text-right p-2 font-bold">연 환산</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">3억 → 1억</td>
                <td className="p-2 text-right">2억원</td>
                <td className="p-2 text-right font-bold">875,000원</td>
                <td className="p-2 text-right">10,500,000원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">3억 → 5,000만원</td>
                <td className="p-2 text-right">2억 5,000만원</td>
                <td className="p-2 text-right font-bold">1,093,750원</td>
                <td className="p-2 text-right">13,125,000원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">4억 → 1억</td>
                <td className="p-2 text-right">3억원</td>
                <td className="p-2 text-right font-bold">1,312,500원</td>
                <td className="p-2 text-right">15,750,000원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          전세 3억원에서 보증금을 1억원으로 낮추면 월세가 87만 5,000원까지 붙습니다.
          이 월세가 부담되면 보증금을 더 높게 유지하는 편이 낫고, 줄어든 보증금으로 연 5.25% 이상 수익을 낼 자신이 있으면
          보증금을 낮추는 게 유리합니다. 반대로 임대인은 보증금 1억원을 돌려주는 대신 연 5.25% 수익을 얻게 됩니다.
        </p>
        <p>
          월세에서 전세로 되돌릴 때는 <strong>보증금 + (월세 × 12 ÷ 전환율)</strong>로 계산합니다.
          보증금 5,000만원에 월 50만원이면 5,000만원 + 1억 1,429만원 = 약 <strong>1억 6,429만원</strong>의 전세와 같은 조건입니다.
        </p>
        <p>
          결국 <strong>기준금리가 전환 판단의 핵심</strong>입니다. 기준금리가 바뀌면 법정 상한도 함께 바뀌므로,
          계약 전에 한국은행 기준금리를 확인하세요.
          취득세까지 비교하려면 <SeoLink href="/realestate/acqtax">취득세 계산기</SeoLink>도 같이 써보세요.
        </p>
      </SeoSection>

      <SeoSection title="계약서 쓸 때 전환율 관련 체크포인트">
        <p>
          실제로 계약서에 전환율을 명시하지 않는 경우가 많은데, 나중에 분쟁이 생기면 증거가 없어서 곤란해집니다.
          특약에 &quot;본 계약의 전월세 전환 시 법정전환율(기준금리+2%)을 적용한다&quot;고 한 줄만 넣어두세요.
          이게 있으면 집주인이 나중에 더 높은 전환율을 주장할 수 없어요.
        </p>
        <p>
          갱신 시 집주인이 &quot;전세를 월세로 바꾸자&quot;고 하면, 5% 인상 제한과 법정전환율을 동시에 적용받습니다.
          둘 다 충족해야 해서, 사실상 전환으로 월세를 과도하게 올리는 건 불가능해요.
          모르면 손해 보는 부분이니 전세 계약 관련 상세한 내용은 <a href="/guide/jeonse">전세 가이드</a>를 참고하세요.
        </p>
      </SeoSection>

      <SeoFaq
        title="전월세 전환 실전 Q&A"
        items={[
          { q: '법정전환율을 집주인이 안 지켜도 되나요?', a: '주택임대차보호법상 법정전환율을 초과하는 전환은 무효입니다. 초과분에 대해 반환을 청구할 수 있고, 분쟁 시 주택임대차분쟁조정위원회에 신청하세요.' },
          { q: '반전세가 전세보다 유리한 경우가 있나요?', a: '금리가 높을 때는 보증금을 줄이고 월세를 내는 반전세가 유리할 수 있습니다. 줄인 보증금으로 예금 이자를 받으면 월세 부담을 상쇄할 수 있거든요.' },
          { q: '계약갱신 시에도 전환율이 적용되나요?', a: '네. 계약갱신청구권 행사 시 보증금·월세 인상은 직전 금액의 5% 이내로 제한되고, 전월세 전환 시에도 법정전환율 상한이 적용됩니다.' },
          { q: '기준금리가 내리면 전환율도 자동으로 내려가나요?', a: '법정 상한이 내려가는 거지 기존 계약이 자동으로 바뀌지는 않습니다. 갱신 시점에 새 전환율을 적용받으려면 임차인이 직접 요청해야 해요.' },
          { q: '오피스텔도 법정전환율이 적용되나요?', a: '주거용으로 사용하는 오피스텔은 주택임대차보호법 적용 대상이라 법정전환율이 적용됩니다. 다만 상업용은 제외예요.' },
        ]}
      />
      <SeoSource route="/realestate/convert" />
    </PageLayout>
  );
}

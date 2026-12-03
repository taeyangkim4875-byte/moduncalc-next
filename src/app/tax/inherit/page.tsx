import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from "@/components/PageLayout";
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { SeoSection, SeoFaq, SeoSource } from "@/components/SeoContent";
import InheritTaxCalc from "./InheritTaxCalc";
export const metadata: Metadata = { title: "상속세 계산기 - 2026 상속세율 · 공제 자동 계산", description: "상속세 얼마 나올까? 상속재산만 넣으면 배우자공제와 일괄공제가 자동 적용되고 실효세율까지 나옵니다. 상속과 증여 중 유리한 쪽을 비교하는 기준도 정리했습니다.", alternates: { canonical: "https://moduncalc.com/tax/inherit" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "상속세 계산기 - 2026 상속세율 · 공제 자동 계산",
    description: "상속세 얼마 나올까? 상속재산만 넣으면 배우자공제와 일괄공제가 자동 적용되고 실효세율까지 나옵니다. 상속과 증여 중 유리한 쪽을 비교하는 기준도 정리했습니다.",
    url: "https://moduncalc.com/tax/inherit",
  },};
export default function Page() { return (<PageLayout eyebrow="세금" title="상속세 계산기" description="상속재산과 상속인 정보를 입력하면 상속세를 실시간으로 계산합니다.">
      <BreadcrumbJsonLd items={[{ name: '홈', href: '/' }, { name: '세금', href: '/tax' }, { name: '상속세', href: '/tax/inherit' }]} /><CalculatorJsonLd name="상속세 계산기" description="상속재산가액을 입력하면 상속세를 자동 계산합니다. 기초공제, 배우자공제, 일괄공제, 누진세율 반영." url="https://moduncalc.com/tax/inherit" /><FaqJsonLd items={[{q:"상속세 신고 기한은?",a:"상속 개시일(사망일)이 속하는 달의 말일부터 6개월 이내입니다. 기한 내 신고 시 3% 세액공제를 받을 수 있습니다."},{q:"상속세를 분할 납부할 수 있나요?",a:"납부할 세액이 1,000만원 초과 시 2개월 이내 분납 가능하며, 2,000만원 초과 시 연부연납(최대 5년)도 가능합니다."},{q:"일괄공제와 기초+인적공제 중 어떤 것을 선택해야 하나요?",a:"기초공제(2억)+인적공제 합계와 일괄공제(5억) 중 큰 금액을 선택할 수 있습니다."},{q:"부동산도 상속세 과세 대상인가요?",a:"네. 부동산, 금융재산, 보험금 등 피상속인의 모든 재산이 과세 대상입니다."}]} /><InheritTaxCalc />

      <SeoSection title="상속세, 미리 준비 안 하면 진짜 큰일 납니다">
        <p>
          부모님이 갑자기 돌아가시고 나서 상속세 고지서 받고 멘붕 오는 경우가 많습니다.
          상속재산이 10억이면 배우자 있을 때 일괄공제 5억 + 배우자공제(최소 5억)를 빼면
          과세표준이 0원이 될 수도 있지만, 배우자가 없으면 5억 공제 후 5억에 대해 세금이 나와요.
        </p>
        <p>
          상속세율은 1억 이하 10%에서 시작해서 30억 초과 50%까지 올라갑니다.
          과세표준 5억이면 세율 30%가 적용돼서 산출세액이 9,000만원.
          여기서 신고기한 내 신고하면 3% 세액공제를 받아 약 8,730만원이 됩니다.
          이걸 6개월 안에 현금으로 내야 하니까 부동산 비중이 높은 가정은 납부가 정말 힘들어요.
        </p>
        <p>
          그래서 사전증여를 활용하는 겁니다. 자녀에게 10년간 5,000만원까지 증여세 면제인데,
          미리미리 증여해두면 상속재산 자체를 줄일 수 있어요.
          다만 상속 개시일 전 10년 이내 증여분은 상속재산에 합산되니까 타이밍이 중요합니다.
        </p>
      </SeoSection>

      <SeoSection title="상속재산 규모별 계산 예시">
        <p>
          이 페이지 계산기에 상속재산·채무·배우자 유무·자녀 수를 그대로 넣어 나온 결과입니다.
          배우자공제는 법정상속분(배우자 1.5, 자녀 1인당 1)을 기준으로 계산되고,
          기초공제 2억 + 자녀 1인당 5,000만원과 일괄공제 5억 중 큰 금액이 적용됩니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">상속재산 · 상속인</th>
                <th className="text-right p-2 font-bold">공제 합계</th>
                <th className="text-right p-2 font-bold">과세표준</th>
                <th className="text-right p-2 font-bold">산출세액</th>
                <th className="text-right p-2 font-bold">납부세액</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">10억원<br /><span className="text-[12px] text-[var(--sub)]">배우자 + 자녀 2명</span></td>
                <td className="p-2 text-right">10억원</td>
                <td className="p-2 text-right">0원</td>
                <td className="p-2 text-right">0원</td>
                <td className="p-2 text-right font-bold">0원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">15억원<br /><span className="text-[12px] text-[var(--sub)]">배우자 없음 · 자녀 2명</span></td>
                <td className="p-2 text-right">5억원</td>
                <td className="p-2 text-right">10억원</td>
                <td className="p-2 text-right">2억 4,000만원</td>
                <td className="p-2 text-right font-bold">2억 3,280만원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">20억원<br /><span className="text-[12px] text-[var(--sub)]">배우자 + 자녀 1명</span></td>
                <td className="p-2 text-right">17억원</td>
                <td className="p-2 text-right">3억원</td>
                <td className="p-2 text-right">5,000만원</td>
                <td className="p-2 text-right font-bold">4,850만원</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2">15억원 · 채무 1억원<br /><span className="text-[12px] text-[var(--sub)]">배우자 + 자녀 2명</span></td>
                <td className="p-2 text-right">11억원</td>
                <td className="p-2 text-right">3억원</td>
                <td className="p-2 text-right">5,000만원</td>
                <td className="p-2 text-right font-bold">4,850만원</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          첫 줄처럼 10억원이면 배우자공제(5억원)와 일괄공제(5억원)가 겹쳐 과세표준이 0원이 됩니다.
          반대로 배우자가 없으면 같은 15억원이라도 5억원만 공제되어 2억 3,280만원을 내야 합니다.
          <strong>배우자 유무가 세액을 수억원 단위로 바꾸는 이유</strong>입니다.
        </p>
        <p>
          <strong>자주 틀리는 부분</strong> — 배우자공제는 법정상속분이 아니라 <strong>실제 상속받은 금액</strong>을 한도로 합니다.
          배우자가 포기하면 공제도 사라집니다. 또 상속개시 전 10년 내 증여한 재산은 상속재산에 합산되고,
          금융재산공제·동거주택공제·감정평가 등은 이 계산기에 반영되지 않습니다.
        </p>
      </SeoSection>

      <SeoSection title="상속세 vs 증여세, 뭐가 유리할까?">
        <p>
          많은 분들이 궁금해하는 건데, 정답은 &quot;재산 규모와 상속인 수에 따라 다르다&quot;입니다.
          상속세는 피상속인의 전체 재산에 누진세율(10~50%)이 한 번에 적용되지만, 증여세는 수증자별로 각각 계산하니까 세율 구간을 분산할 수 있어요.
        </p>
        <p>
          예를 들어 20억 재산을 상속하면 과세표준 15억(일괄공제 5억)에 세율 40%가 적용돼서 약 4.6억의 세금이 나옵니다.
          하지만 자녀 3명에게 미리 10년간 각 5천만원씩 증여하면(면제한도) 1.5억을 세금 없이 이전할 수 있고,
          추가로 각 1억씩 증여해도 증여세는 10% 구간이라 총 3천만원 정도에요.
          증여세 관련 상세 계산은 <a href="/tax/gift">증여세 계산기</a>에서 할 수 있습니다.
        </p>
      </SeoSection>

      <SeoSection title="부동산 상속, 감정평가가 유리한 이유">
        <p>
          부동산을 상속할 때 기준시가(공시가격)로 신고하면 시세보다 낮게 평가되니까 유리할 것 같지만,
          사실 세무서에서 시가로 재평가할 수 있습니다.
          특히 아파트는 유사매매사례가가 적용되기 때문에 공시가 신고가 의미 없는 경우가 많아요.
        </p>
        <p>
          오히려 감정평가를 받으면 실거래가보다 낮게 평가되는 경우도 있고, 평가심의위원회에서 시가를 인정받으면 안정적입니다.
          감정평가 비용이 100~300만원 들지만, 상속세 수천만원을 줄일 수 있으니 10억 이상 부동산이면 반드시 검토하세요.
          상속 재산의 취득세는 <a href="/realestate/acqtax">취득세 계산기</a>에서 따로 확인할 수 있어요.
        </p>
      </SeoSection>

      <SeoFaq
        title="상속세 실전 Q&A"
        items={[
          { q: '배우자공제 30억이 정말 가능한가요?', a: '법정상속분 한도 내에서 최대 30억까지 공제됩니다. 다만 실제 상속받은 금액 기준이라, 배우자가 많이 상속받을수록 공제도 커지지만 배우자 본인의 향후 상속세 부담도 고려해야 해요.' },
          { q: '상속세를 분할 납부할 수 있나요?', a: '납부세액이 2,000만원 초과면 연부연납(최대 5년간 분할)이 가능합니다. 부동산 비중이 높으면 물납(부동산으로 납부)도 신청할 수 있어요.' },
          { q: '사전증여와 상속 중 어느 쪽이 유리한가요?', a: '재산 규모가 클수록 사전증여가 유리한 경우가 많습니다. 상속세는 전체 재산에 누진세율이 적용되지만, 증여는 수증자별로 분산해서 낮은 세율 구간을 활용할 수 있거든요.' },
          { q: '보험금도 상속세 과세 대상인가요?', a: '피상속인이 보험료를 납부한 생명보험 사망보험금은 상속재산에 포함됩니다. 단, 상속인이 보험료를 납부한 경우는 제외돼요.' },
          { q: '상속 포기하면 상속세 안 내도 되나요?', a: '한정승인이나 상속포기를 법원에 신고하면 해당 상속인은 세금 의무가 없습니다. 다만 다른 상속인에게 세금이 넘어가고, 상속포기는 사망 안 날로부터 3개월 이내에 해야 합니다.' },
          { q: '해외 재산도 상속세 대상인가요?', a: '피상속인이 거주자(한국에 주소가 있는 사람)이면 전 세계 재산이 과세 대상입니다. 비거주자라면 한국 내 재산만 과세돼요.' },
        ]}
      />
      <SeoSource route="/tax/inherit" />
    </PageLayout>
  );
}

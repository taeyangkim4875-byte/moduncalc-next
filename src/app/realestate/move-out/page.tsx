import type { Metadata } from 'next';
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import PageLayout from '@/components/PageLayout';
import { FaqJsonLd, CalculatorJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';
import { SeoSection, SeoFaq, SeoFormula, SeoList, SeoLink, SeoSource } from "@/components/SeoContent";
import SeriesLinks from '@/components/SeriesLinks';
import MoveOutCalc from './MoveOutCalc';
import AffiliateCard from '@/components/AffiliateCard';

export const metadata: Metadata = {
  title: '이사 정산 계산기 - 보증금·장기수선충당금 받을 금액 계산',
  description:
    '이사 나갈 때 보증금에서 뭘 빼고 뭘 더 받아야 할까요? 장기수선충당금, 월세·관리비 일할, 원상복구 공제까지 정리하고 정산 요청서도 만들어 드립니다.',
  alternates: { canonical: 'https://moduncalc.com/realestate/move-out' },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: '이사 정산 계산기 - 보증금·장기수선충당금 받을 금액 계산',
    description: '이사 나갈 때 보증금에서 뭘 빼고 뭘 더 받아야 할까요? 장기수선충당금, 월세·관리비 일할, 원상복구 공제까지 정리하고 정산 요청서도 만들어 드립니다.',
    url: 'https://moduncalc.com/realestate/move-out',
  },
};

export default function Page() {
  return (
    <PageLayout
      eyebrow="이사 · 퇴실"
      title="이사 정산 계산기"
      description="보증금에서 뭘 빼고 뭘 더 받아야 하는지, 항목별로 정리해 드려요. 세입자·집주인 모두 쓸 수 있어요."
    >
      <BreadcrumbJsonLd
        items={[
          { name: '홈', href: '/' },
          { name: '부동산', href: '/realestate' },
          { name: '이사 정산', href: '/realestate/move-out' },
        ]}
      />
      <CalculatorJsonLd
        name="이사 정산 계산기"
        description="퇴거 시 보증금과 장기수선충당금에서 공제액을 뺀 최종 반환 금액을 계산합니다."
        url="https://moduncalc.com/realestate/move-out"
      />
      <FaqJsonLd
        items={[
          {
            q: '장기수선충당금은 세입자가 돌려받을 수 있나요?',
            a: '장기수선충당금은 공동주택의 주요 시설을 보수하기 위해 적립하는 돈이라 소유자가 부담하는 것이 원칙입니다. 관리규약에 따라 관리비와 함께 임차인이 내는 경우가 많은데, 공동주택관리법 시행령 제31조 제8항은 사용자가 대신 납부한 경우 소유자가 반환하도록 정하고 있습니다. 이사할 때 관리사무소에서 납부확인서를 받아 임대인에게 청구하면 됩니다.',
          },
          {
            q: '수선유지비도 돌려받나요?',
            a: '아닙니다. 수선유지비는 전구 교체, 공용부 청소, 소모품 교체처럼 그 달에 실제로 쓴 비용이라 사용한 사람이 부담합니다. 적립해 두었다가 나중에 큰 공사에 쓰는 장기수선충당금과 성격이 다릅니다. 관리비 고지서에 두 항목이 따로 찍히니 구분해서 확인하세요.',
          },
          {
            q: '퇴거월 월세는 어떻게 계산하나요?',
            a: '지급 방식에 따라 방향이 반대입니다. 후불(월말 지급)이면 거주한 날만큼 내야 하므로 보증금에서 공제되고, 선불(월초 지급)이면 이미 한 달치를 냈으므로 살지 않은 날만큼 돌려받습니다. 계산식은 월세 × 해당 일수 ÷ 그달의 총 일수이며, 2월인지 31일 달인지에 따라 결과가 달라집니다.',
          },
          {
            q: '이사한 뒤에도 장기수선충당금을 청구할 수 있나요?',
            a: '퇴거할 때 정산하는 것이 가장 깔끔하지만, 깜빡했더라도 나중에 청구할 수 있습니다. 관리사무소에서 거주 기간의 납부확인서를 발급받아 임대인에게 요청하면 됩니다. 다만 시간이 지날수록 연락과 확인이 번거로워지므로 가능하면 이사 당일에 끝내는 편이 좋습니다.',
          },
          {
            q: '집주인이 중간에 바뀌었으면 누구에게 받나요?',
            a: '실무에서는 퇴거 시점의 소유자에게 청구하는 것이 일반적입니다. 임대인 지위가 승계되면 보증금 반환 의무도 함께 넘어가기 때문입니다. 다만 소유권 이전 시점과 승계 여부에 따라 달라질 수 있으므로, 등기부등본으로 소유자와 이전 날짜를 먼저 확인하고 애매하면 상담을 받아보세요.',
          },
          {
            q: '계약서에 장기수선충당금을 세입자가 부담한다는 특약이 있으면요?',
            a: '이런 특약이 있는 경우 반환 여부를 두고 다툼이 생길 수 있습니다. 특약의 구체적인 문구와 당사자가 어떤 의사로 합의했는지에 따라 판단이 갈리는 영역이라 일률적으로 말하기 어렵습니다. 금액이 크다면 계약서를 들고 대한법률구조공단이나 주택임대차분쟁조정위원회에 상담을 받아보시길 권합니다.',
          },
        ]}
      />

      <MoveOutCalc afterResult={<AffiliateCard route="/realestate/move-out" />} />
      <SeriesLinks route="/realestate/move-out" />

      <SeoSection title="장기수선충당금이란">
        <p>
          아파트 같은 공동주택은 언젠가 외벽을 칠하고 승강기를 바꾸고 배관을 손봐야 합니다.
          그때 한꺼번에 걷으면 부담이 크니까 매달 조금씩 모아두는데, 그 돈이 <strong>장기수선충당금</strong>입니다.
          관리비 고지서에 항목으로 찍혀 있습니다.
        </p>
        <p>
          핵심은 <strong>이 돈이 건물 소유자의 몫</strong>이라는 점입니다.
          건물 가치를 유지하기 위한 비용이니까요. 그런데 고지서는 실제로 사는 사람에게 가므로
          세입자가 매달 대신 내게 됩니다. 그래서 공동주택관리법 시행령 제31조 제8항은
          <strong> 사용자가 대신 납부했으면 소유자가 반환</strong>하도록 정하고 있습니다.
        </p>
        <p>
          금액이 작아 보여도 모이면 큽니다. 월 8,000원이라도 2년이면 19만원, 4년이면 38만원입니다.
          몰라서 그냥 두고 나오는 분이 많습니다.
        </p>
      </SeoSection>

      <SeoSection title="수선유지비와는 다릅니다">
        <p>
          관리비 고지서에는 비슷해 보이는 항목이 둘 있는데 성격이 정반대입니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[var(--bg)]">
                <th className="text-left p-2 font-bold">구분</th>
                <th className="text-left p-2 font-bold">장기수선충당금</th>
                <th className="text-left p-2 font-bold">수선유지비</th>
              </tr>
            </thead>
            <tbody className="text-[#4E5968]">
              <tr className="border-t border-[var(--line)]">
                <td className="p-2 font-semibold">성격</td>
                <td className="p-2">미래 공사를 위한 적립</td>
                <td className="p-2">이번 달에 쓴 비용</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2 font-semibold">쓰임</td>
                <td className="p-2">외벽 도장, 승강기 교체, 배관</td>
                <td className="p-2">전구 교체, 공용부 청소, 소모품</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2 font-semibold">부담</td>
                <td className="p-2 font-bold text-[var(--ink)]">소유자</td>
                <td className="p-2 font-bold text-[var(--ink)]">사용자(세입자)</td>
              </tr>
              <tr className="border-t border-[var(--line)]">
                <td className="p-2 font-semibold">퇴거 시</td>
                <td className="p-2 font-bold text-[var(--green)]">돌려받음</td>
                <td className="p-2 font-bold text-[#E5484D]">못 돌려받음</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          이름이 비슷해서 수선유지비까지 돌려달라고 했다가 얼굴을 붉히는 경우가 있습니다.
          고지서에서 <strong>장기수선충당금 항목만</strong> 골라 합산하세요.
          관리사무소에 요청하면 거주 기간 전체의 납부확인서를 발급해 줍니다.
        </p>
      </SeoSection>

      <SeoSection title="일할 계산은 이렇게 합니다">
        <SeoFormula>
          <div>퇴거월 관리비 = 월 관리비 × 거주일수 ÷ 그달의 총 일수</div>
          <div>후불 월세 = 월세 × 거주일수 ÷ 그달의 총 일수 &nbsp;(공제)</div>
          <div>선불 월세 = 월세 × 미거주일수 ÷ 그달의 총 일수 &nbsp;(환급)</div>
        </SeoFormula>
        <p>
          <strong>선불과 후불은 방향이 반대입니다.</strong> 월말에 내는 후불이면 산 날만큼 내야 하니 공제이고,
          월초에 미리 내는 선불이면 이미 한 달치를 냈으니 살지 않은 날만큼 돌려받습니다.
          이걸 거꾸로 적용하면 금액이 두 배로 틀어집니다.
        </p>
        <p>
          분모가 <strong>그달의 실제 일수</strong>라는 점도 중요합니다.
          같은 10일을 살아도 2월(28일)과 3월(31일)은 결과가 다릅니다.
          월세 70만원 기준으로 2월은 25만원, 3월은 약 22만 6천원입니다.
          이 계산기는 윤년까지 반영해 실제 달력 일수로 계산하고, 결과는 원 단위에서 반올림합니다.
        </p>
      </SeoSection>

      <SeoSection title="이사 당일 정산 순서">
        <SeoList>
          <li><strong>관리사무소 방문</strong> — 장기수선충당금 납부확인서를 받고, 관리비를 퇴거일까지 일할로 정산합니다. 선수관리비를 냈다면 환급 여부도 함께 확인하세요.</li>
          <li><strong>공과금 마감</strong> — 전기·가스·수도 검침을 요청해 당일까지 정산합니다. 이사 전날이나 당일 오전에 미리 연락해 두면 대기 시간이 줄어듭니다.</li>
          <li><strong>집 상태 확인</strong> — 임대인과 함께 돌아보며 원상복구 범위를 합의합니다. 입주 당시 사진이 있으면 이때 가장 쓸모가 큽니다.</li>
          <li><strong>정산 내역 공유</strong> — 받을 금액과 공제 내역을 문자나 메신저로 남겨 기록을 만듭니다. 이 계산기의 정산 요청서를 그대로 보내도 됩니다.</li>
          <li><strong>보증금 수령 후 열쇠 반납</strong> — 순서가 중요합니다. 돈을 받기 전에 점유를 넘기면 협상력이 사라집니다.</li>
        </SeoList>
        <p>
          보증금을 못 받은 채 이사해야 한다면 <strong>임차권등기명령</strong>을 신청하고
          등기부에 기재된 것을 확인한 뒤에 나오세요. 점유와 주소 등록을 모두 잃으면
          우선변제권이 사라집니다.
        </p>
      </SeoSection>

      <SeoFaq
        title="자주 묻는 질문"
        items={[
          {
            q: '이사한 뒤에 장기수선충당금 생각이 났어요. 지금도 받을 수 있나요?',
            a: '청구할 수 있습니다. 관리사무소에 연락해 거주 기간의 납부확인서를 발급받은 뒤 임대인에게 요청하면 됩니다. 다만 시간이 지날수록 연락이 어려워지고 임대인이 바뀌었을 수도 있어 번거로워집니다. 가능하면 이사 당일에 끝내는 것이 좋습니다.',
          },
          {
            q: '집주인이 중간에 바뀌었는데 누구에게 청구하나요?',
            a: '실무에서는 퇴거 시점의 소유자에게 청구하는 것이 일반적입니다. 임대인 지위가 승계되면 보증금 반환 의무도 함께 넘어가기 때문입니다. 등기부등본을 떼어 현재 소유자와 소유권 이전 날짜를 먼저 확인하세요. 거주 기간이 두 소유자에 걸쳐 있고 금액이 크다면 상담을 받아보시길 권합니다.',
          },
          {
            q: '계약서에 세입자가 부담한다는 특약이 있으면 못 받나요?',
            a: '다툼이 생길 수 있는 영역입니다. 특약의 문구와 당사자의 의사에 따라 판단이 갈려 일률적으로 말하기 어렵습니다. 금액이 크다면 계약서를 들고 대한법률구조공단(☎ 132)이나 주택임대차분쟁조정위원회에 상담을 받아보세요. 이 계산기는 반환받는다는 전제로 계산하므로, 특약이 있다면 해당 항목을 빼고 쓰시면 됩니다.',
          },
          {
            q: '원상복구는 어디까지 해야 하나요?',
            a: '일반적으로 통상적인 사용에 따른 자연스러운 마모는 임차인 책임이 아니고, 고의나 과실로 생긴 손상은 임차인이 부담합니다. 문제는 그 경계가 사안마다 다르다는 점입니다. 벽에 박은 못 자국, 변색된 벽지, 바닥 흠집 같은 것은 늘 분쟁 대상입니다. 입주할 때 집 상태를 사진으로 남겨두는 것이 가장 확실한 대비입니다.',
          },
          {
            q: '오피스텔이나 빌라도 똑같나요?',
            a: '장기수선충당금은 공동주택관리법이 적용되는 단지에서 적립하는 항목이라, 건물 유형과 규모에 따라 아예 없을 수도 있습니다. 관리비 고지서에 항목이 있는지부터 확인하시고, 없다면 관리규약이나 관리주체에 문의해 보세요. 이 계산기의 나머지 항목(보증금, 일할 계산, 공과금)은 건물 유형과 관계없이 그대로 쓸 수 있습니다.',
          },
          {
            q: '공제 금액이 보증금보다 많으면요?',
            a: '계산기가 그 경우도 처리합니다. 결과가 음수면 추가로 지급해야 할 금액으로 표시됩니다. 다만 공제 항목 중 원상복구비처럼 합의가 필요한 부분이 있다면, 임대인이 일방적으로 정한 금액을 그대로 받아들일 의무는 없습니다. 견적서나 영수증 같은 근거 자료를 요청해 보세요.',
          },
        ]}
      />

      <SeoSection title="집주인이라면 — 공제할 수 있는 것과 없는 것">
        <p>
          계산기 맨 위에서 <strong>집주인이에요</strong>로 바꾸면 같은 계산을 반환하는 쪽에서 보여주고,
          세입자에게 보낼 퇴실 정산 내역서를 만들어 줍니다. 금액과 항목은 동일하고 부르는 이름만 바뀝니다.
        </p>
        <p>
          공제를 두고 다툼이 생기는 쪽은 대부분 <strong>원상복구 범위</strong>입니다.
          일반적으로 통상적인 사용에 따른 자연스러운 마모는 임차인에게 청구하기 어렵고,
          고의나 과실로 생긴 손상은 청구할 수 있다고 봅니다. 다만 그 경계가 사안마다 달라
          미리 정리해 두는 편이 서로에게 낫습니다.
        </p>
        <SeoList>
          <li><strong>근거 자료를 먼저 갖추세요</strong> — 견적서나 영수증 없이 금액만 제시하면 받아들여지기 어렵습니다.</li>
          <li><strong>입주 당시 상태와 비교하세요</strong> — 입주 전 사진이 있으면 분쟁이 훨씬 빨리 정리됩니다.</li>
          <li><strong>장기수선충당금은 공제 대상이 아닙니다</strong> — 소유자 부담이 원칙이라 반환하는 쪽에 들어갑니다. 수선유지비와 혼동하지 마세요.</li>
          <li><strong>관리비·공과금은 퇴거일 기준으로</strong> — 검침일과 퇴거일이 다르면 일할로 나눠 정산하는 것이 일반적입니다.</li>
        </SeoList>
        <p>
          합의가 어려우면 <strong>주택임대차분쟁조정위원회</strong>에 조정을 신청할 수 있습니다.
          소송보다 비용과 시간이 적게 듭니다. 대한법률구조공단(☎ 132)에서도 상담받을 수 있습니다.
        </p>
      </SeoSection>

      <SeoSection title="함께 보면 좋은 계산기">
        <p>
          전세와 월세 중 어느 쪽이 유리한지 따져보려면 <SeoLink href="/realestate/convert">전월세 전환 계산기</SeoLink>를,
          새로 이사할 집의 부대비용은 <SeoLink href="/realestate/acqtax">취득세 계산기</SeoLink>와
          <SeoLink href="/realestate/registration"> 등기비용 계산기</SeoLink>에서 확인할 수 있습니다.
          중개수수료는 <SeoLink href="/realestate/commission">복비 계산기</SeoLink>,
          이사 비용 전반은 <SeoLink href="/daily/pyeong">평수 변환</SeoLink>과 함께 보면 편합니다.
          전세 계약 자체가 처음이라면 <SeoLink href="/guide/jeonse">전세 계약 안전하게 하는 법</SeoLink>을 먼저 읽어보세요.
        </p>
      </SeoSection>
      <SeoSource route="/realestate/move-out" />
    </PageLayout>
  );
}

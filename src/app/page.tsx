import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import HomeDashboard from "@/components/HomeDashboard";
import HomeQuickExplorer from "@/components/HomeQuickExplorer";
import { SeoSection, SeoFaq, SeoList, SeoLink } from "@/components/SeoContent";
import { FaqJsonLd } from "@/components/JsonLd";
import { getCalc, HOMEPAGE_HOT } from "@/data/calculators";
import { SECTIONS, RECENTLY_ADDED } from "@/data/homeSections";

export const metadata: Metadata = {
  title: "모든 계산기 - 연봉, 적금, 대출, 부동산, 건강, 세금 무료 계산기",
  description: "연봉 5,000만원 실수령액부터 전기요금, 취득세, BMI까지. 2026년 요율과 세법을 반영한 무료 계산기 85종을 한곳에 모았습니다. 필요한 것만 골라 쓰세요.",
  alternates: { canonical: "https://moduncalc.com" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "모든 계산기 - 연봉, 적금, 대출, 건강 무료 계산기 85종",
    description: "연봉 5,000만원 실수령액부터 전기요금, 취득세, BMI까지. 2026년 요율과 세법을 반영한 무료 계산기 85종을 한곳에 모았습니다. 필요한 것만 골라 쓰세요.",
    url: "https://moduncalc.com",
  },
};

export default function Home() {
  return (
    <PageLayout
      eyebrow="무료 계산기 85종"
      title="모든 계산기"
      description="필요한 계산기를 찾아보세요. 2026년 최신 정책 반영."
    >
      <FaqJsonLd items={[
        { q: '계산 결과가 정확한가요?', a: '국세청, 고용노동부, 건강보험공단 등 공식 기관의 2026년 기준을 적용합니다. 다만 개인별 세부 조건에 따라 실제 금액과 차이가 있을 수 있어요.' },
        { q: '개인정보가 수집되나요?', a: '아니요. 모든 계산은 브라우저에서 처리되며 서버로 어떤 데이터도 전송하지 않습니다.' },
        { q: '모바일에서도 사용할 수 있나요?', a: '네. 모든 계산기가 모바일에 최적화되어 있습니다. 홈 화면에 추가하면 앱처럼 바로 열 수 있어요.' },
        { q: '새로운 계산기를 요청할 수 있나요?', a: '물론이요. 문의 페이지에서 원하는 계산기를 알려주시면 검토 후 추가합니다.' },
      ]} />
      {/* 내 조건 대시보드 — 들어오자마자 자기 숫자를 만져 보게 한다 */}
      <HomeDashboard />

      {/* 목적별 탭 — 계산기 이름을 모르는 사람도 85종에서 바로 좁힌다 */}
      <HomeQuickExplorer />

      {/* 인기 계산기 — 큼직하게 6개만 */}
      <div className="mb-5">
        <div className="text-xs font-bold text-[var(--primary)] mb-2 px-1">🔥 많이 쓰는 계산기</div>
        <div className="grid grid-cols-1 gap-2 min-[340px]:grid-cols-2">
          {HOMEPAGE_HOT.map(hot => {
            const c = getCalc(hot.href);
            if (!c) return null;
            return (
              <Link
                key={c.href}
                href={c.href}
                className="flex items-start gap-2.5 p-3.5 bg-white rounded-xl shadow-[var(--shadow)] no-underline text-[var(--ink)] transition-all hover:translate-y-[-1px] hover:shadow-[var(--shadow-h)] border-[1.5px] border-[var(--primary-weak)]"
              >
                <span className="text-xl flex-none mt-0.5">{c.icon}</span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold truncate">{c.title}</span>
                  <span className="block text-[11px] text-[var(--sub)] font-medium">{hot.desc}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 분야별 — 허브로 보내고 홈에서는 나열하지 않는다 */}
      <div className="mb-5">
        <div className="text-xs font-bold text-[var(--primary)] mb-2 px-1">📂 분야별로 찾기</div>
        <div className="grid grid-cols-1 gap-2 min-[340px]:grid-cols-2">
          {SECTIONS.map(sec => (
            <Link
              key={sec.href}
              href={sec.href}
              className="flex items-center gap-2.5 px-3.5 py-3 bg-white rounded-xl no-underline text-[var(--ink)] border border-[var(--line)] transition-all hover:border-[var(--primary)] hover:bg-[var(--primary-weak)]"
            >
              <span className="text-lg flex-none">{sec.icon}</span>
              <span className="min-w-0">
                <span className="block text-[13px] font-bold truncate">{sec.label}</span>
                <span className="block text-[11px] text-[var(--sub)] font-medium truncate">{sec.desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* 최근 추가 — 새로 만든 것을 드러내 재방문 이유를 만든다 */}
      <div className="mb-5">
        <div className="text-xs font-bold text-[var(--primary)] mb-2 px-1">✨ 새로 추가했어요</div>
        <div className="flex flex-col gap-1.5">
          {RECENTLY_ADDED.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2.5 px-3.5 py-2.5 bg-white rounded-xl no-underline text-[var(--ink)] border border-[var(--line)] transition-all hover:border-[var(--primary)]"
            >
              <span className="text-base flex-none">{item.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-bold">{item.label}</span>
                <span className="block text-[11px] text-[var(--sub)] font-medium">{item.desc}</span>
              </span>
              <span className="text-[10px] font-bold text-[var(--primary)] flex-none">NEW</span>
            </Link>
          ))}
        </div>
      </div>

      <Card className="mt-4">
        <h2 className="text-base font-extrabold mb-3">📖 모든 계산기란?</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">모든 계산기(moduncalc.com)는 연봉, 적금, 대출, 부동산, 건강, 세금 등 일상에서 자주 필요한 계산을 한 곳에서 무료로 이용할 수 있는 웹 서비스입니다. 2026년 최신 정책·세율·요율이 반영되어 있으며, 모든 계산은 브라우저에서 즉시 처리됩니다.</p>
        <p className="text-sm text-[#4E5968] leading-relaxed">청년도약계좌·미래적금, 연봉 실수령액, 최저시급·주휴수당, 실업급여, 국민연금, DSR, 취득세, 양도소득세, BMI, 퇴직금, 에어컨 전기요금 등 한국어 계산기 85종과 가이드 30편을 제공하며, 한국에 사는 외국인을 위한 영문 계산기 46종과 영문 가이드 30편도 함께 운영하고 있습니다.</p>
      </Card>

      <Card className="mt-3">
        <h2 className="text-base font-extrabold mb-2">🧭 누가 만들고, 어떻게 확인하나요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-2.5">
          계산기 85종과 가이드 30편은 김태양이 혼자 만들고 운영합니다.
          세율·요율은 국세청·국민연금공단·건강보험공단·고용노동부 고시를 직접 확인해 반영하고,
          값이 바뀌면 날짜와 근거를 남깁니다. 페이지마다 계산 근거와 적용 기준일을 함께 적어 두어
          숫자가 어디서 왔는지 직접 확인하실 수 있습니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          최종 검토일은 2026년 12월 23일입니다. 운영 방식과 검수 절차는 <SeoLink href="/about">소개</SeoLink>와 <SeoLink href="/editorial-policy">편집·검수 원칙</SeoLink>,
          바뀐 내용은 <SeoLink href="/changelog">변경 이력</SeoLink>,
          오류 제보는 <SeoLink href="/contact">문의하기</SeoLink>에서 확인하실 수 있습니다.
        </p>
      </Card>

      <SeoSection title="매달 정책이 바뀌는데, 계산기는 최신인가요?">
        <p>연봉 실수령액, 4대보험, 최저시급 같은 계산은 매년 1월에 기준이 바뀝니다. 2026년에는 국민연금 보험료율이 9%에서 9.5%로 올라 근로자 부담이 4.75%가 됐고, 건강보험료율은 7.19%(근로자 3.595%)가 적용됩니다. 최저시급은 10,320원이고, 2027년부터는 10,700원이 적용돼요. 7월에는 국민연금 기준소득월액 상한이 637만원에서 659만원으로 올랐습니다. 이런 변동 사항을 고시가 나오는 대로 모든 계산기에 반영하고 있습니다.</p>
        <p>부동산 쪽도 마찬가지입니다. 취득세율, 양도소득세 장기보유특별공제율, 종합부동산세 공정시장가액비율이 해마다 바뀌는데, 국세청·행정안전부 고시가 나오면 바로 업데이트합니다. 오래된 세율로 계산해서 세금을 잘못 예상하는 일이 없도록요.</p>
      </SeoSection>

      <SeoSection title="카테고리별 추천 계산기">
        <SeoList>
          <li><strong>연봉·급여</strong> — 처음이면 <SeoLink href="/salary">연봉 실수령액 계산기</SeoLink>부터. 4대보험, 소득세 다 떼고 통장에 꽂히는 금액을 확인하세요. 이직 협상 전이라면 필수입니다.</li>
          <li><strong>적금·저축</strong> — <SeoLink href="/savings/doyak">청년도약계좌</SeoLink>와 <SeoLink href="/savings/mirae">청년미래적금</SeoLink> 중 뭐가 유리한지 비교해보세요. 환승 여부 판단에도 유용합니다.</li>
          <li><strong>대출</strong> — <SeoLink href="/loan">주택담보대출 계산기</SeoLink>로 원리금균등·원금균등·만기일시 방식별 이자를 비교하고, <SeoLink href="/loan/dsr">DSR 계산기</SeoLink>로 내 대출 한도를 미리 확인하세요.</li>
          <li><strong>부동산</strong> — 집을 사기 전에 <SeoLink href="/realestate/acqtax">취득세</SeoLink>, 팔기 전에 <SeoLink href="/realestate/transfer">양도소득세</SeoLink>를 꼭 계산해 보세요. 수천만원 차이가 날 수 있습니다.</li>
          <li><strong>건강</strong> — <SeoLink href="/health/bmi">BMI</SeoLink>, <SeoLink href="/health/bmr">기초대사량</SeoLink>, <SeoLink href="/daily/calorie">칼로리</SeoLink>를 한 번에 확인하면 다이어트 계획이 훨씬 현실적이에요.</li>
        </SeoList>
      </SeoSection>

      <SeoSection title="2026년 새로 추가한 심층 가이드">
        <p>
          계산기 결과 너머의 제도와 예외를 다룬 장문 가이드 15편을 새로 추가했습니다.
          모든 글에 실제 숫자로 검산한 예시 표와 공공기관 출처, 관련 계산기 링크를 함께 담았습니다.
        </p>
        <SeoList>
          <li><SeoLink href="/guide/unemployment-benefit">실업급여 수급 조건과 조기재취업수당</SeoLink> · <SeoLink href="/guide/retirement-pension-tax">퇴직금 IRP·연금 수령 세금</SeoLink> · <SeoLink href="/guide/national-pension">국민연금 수령액·조기·연기</SeoLink></li>
          <li><SeoLink href="/guide/gift-tax">증여세 면제한도·신고 절차</SeoLink> · <SeoLink href="/guide/inheritance-tax">상속세 공제·세율</SeoLink> · <SeoLink href="/guide/capital-gains-tax">1세대1주택 양도세 비과세</SeoLink></li>
          <li><SeoLink href="/guide/freelancer-tax">프리랜서 3.3%와 종합소득세</SeoLink> · <SeoLink href="/guide/vat-simplified">간이과세 vs 일반과세</SeoLink> · <SeoLink href="/guide/regional-health-insurance">지역가입자 건강보험료</SeoLink></li>
          <li><SeoLink href="/guide/dsr-loan-limit">DSR 3단계와 주담대 한도</SeoLink> · <SeoLink href="/guide/monthly-rent-tax-credit">전월세 전환율·월세 세액공제</SeoLink> · <SeoLink href="/guide/property-tax">재산세·종합부동산세</SeoLink></li>
          <li><SeoLink href="/guide/weekly-holiday-allowance">주휴수당·연장근로수당 실전</SeoLink> · <SeoLink href="/guide/annual-leave">연차 유급휴가·연차수당</SeoLink> · <SeoLink href="/guide/savings-interest">적금·예금 이자와 세금 15.4%</SeoLink></li>
        </SeoList>
        <p>
          전체 목록은 <SeoLink href="/guide">가이드 페이지</SeoLink>에서 주제별로 볼 수 있습니다.
        </p>
      </SeoSection>

      <SeoSection title="이런 상황에서 이렇게 쓰세요">
        <p>
          계산기가 많아서 어디서 시작할지 모를 때, 실제로 가장 많이 찾는 세 가지 상황으로 정리했습니다.
        </p>
        <SeoList>
          <li><strong>이직·연봉 협상 앞두고</strong> — 먼저 <SeoLink href="/salary">연봉 실수령액 계산기</SeoLink>로 제시받은 연봉의 세후 금액을 확인하고, 받고 싶은 실수령액이 있다면 <SeoLink href="/salary/reverse">실수령액 역산 계산기</SeoLink>로 필요 연봉을 구합니다. 협상 중 연봉이 어느 정도 수준인지 감이 필요하면 <SeoLink href="/salary/table">연봉별 실수령액표</SeoLink>를 같이 봅니다.</li>
          <li><strong>이사·집을 구할 때</strong> — 전세를 월세로 바꾸는 조건은 <SeoLink href="/realestate/convert">전월세 전환 계산기</SeoLink>, 매매라면 <SeoLink href="/realestate/acqtax">취득세</SeoLink>와 <SeoLink href="/realestate/commission">중개보수</SeoLink>를 함께 계산합니다. 면적이 헷갈리면 <SeoLink href="/daily/pyeong">평수 계산기</SeoLink>를 쓰세요.</li>
          <li><strong>연말정산·5월 신고 때</strong> — 직장인은 <SeoLink href="/guide/year-end-tax">연말정산 가이드</SeoLink>로 공제 항목을 점검하고, 부수입이 있으면 <SeoLink href="/guide/freelancer-tax">프리랜서 세금 가이드</SeoLink>와 <SeoLink href="/tax/income">종합소득세 계산기</SeoLink>로 추가 세금을 미리 가늠해 봅니다.</li>
          <li><strong>퇴사·이직을 앞두고</strong> — 실업급여 조건은 <SeoLink href="/guide/unemployment-benefit">실업급여 수급 조건 가이드</SeoLink>, 퇴직금을 IRP로 옮길 때의 세금은 <SeoLink href="/guide/retirement-pension-tax">퇴직금·IRP 세금 가이드</SeoLink>에서 확인하고, 내 퇴직금은 <SeoLink href="/salary/severance">퇴직금 계산기</SeoLink>로 계산합니다.</li>
          <li><strong>사업·프리랜서를 시작하면</strong> — <SeoLink href="/guide/vat-simplified">간이과세·일반과세 가이드</SeoLink>와 <SeoLink href="/guide/regional-health-insurance">지역가입자 건강보험료 가이드</SeoLink>, <SeoLink href="/tax/vat">부가세 계산기</SeoLink>를 함께 봅니다.</li>
          <li><strong>집을 사고팔 때</strong> — 팔기 전에는 <SeoLink href="/guide/capital-gains-tax">1세대1주택 양도세 가이드</SeoLink>와 <SeoLink href="/realestate/transfer">양도소득세 계산기</SeoLink>, 보유 중에는 <SeoLink href="/guide/property-tax">재산세·종합부동산세 가이드</SeoLink>, 대출은 <SeoLink href="/guide/dsr-loan-limit">DSR·주담대 한도 가이드</SeoLink>를 참고합니다.</li>
        </SeoList>
        <p>
          결과가 예상과 다를 때는 먼저 <strong>기준 시점</strong>을 확인하세요. 요율은 연도와 월(국민연금 상·하한은 매년 7월)에 따라
          바뀝니다. 그다음 <strong>비과세·공제 항목</strong>을 봅니다. 식대·차량유지비가 비과세로 잡혀 있으면
          같은 연봉이라도 실수령액이 달라집니다. 그래도 차이가 크면 계산기별로 마련된
          <SeoLink href="/contact">문의하기</SeoLink>로 알려주세요.
        </p>
      </SeoSection>

      <SeoFaq
        title="모든 계산기 이용 안내"
        items={[
          { q: '계산 결과가 정확한가요?', a: '국세청, 고용노동부, 건강보험공단 등 공식 기관의 2026년 기준을 적용합니다. 다만 개인별 세부 조건(부양가족, 감면, 비과세 항목 등)에 따라 실제 금액과 차이가 있을 수 있어요. 참고용으로 활용하시고, 정확한 금액은 관할 기관에 확인하세요.' },
          { q: '개인정보가 수집되나요?', a: '아니요. 모든 계산은 브라우저에서 처리되며 서버로 어떤 데이터도 전송하지 않습니다. 계산 기록도 이 브라우저에만 저장되고, 원하지 않으면 계산 기록 페이지에서 바로 지울 수 있어요.' },
          { q: '모바일에서도 사용할 수 있나요?', a: '네. 모든 계산기가 모바일에 최적화되어 있습니다. 홈 화면에 추가하면 앱처럼 바로 열 수 있어요.' },
          { q: '새로운 계산기를 요청할 수 있나요?', a: '물론이요. 문의 페이지에서 원하는 계산기를 알려주시면 검토 후 추가합니다. 실제로 많은 계산기가 이용자 요청으로 만들어졌어요.' },
        ]}
      />
    </PageLayout>
  );
}

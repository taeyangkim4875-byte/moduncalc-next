import type { Metadata } from "next";
import { KO_OPEN_GRAPH } from "@/app/sharedMetadata";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import Card from "@/components/Card";
import { PersonJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "소개 - 모든 계산기 (moduncalc.com)",
  description: "계산기 85종을 혼자 만들고 굴리는 사람이 쓴 소개입니다. 어떤 기준과 출처로 숫자를 맞추는지, 틀렸을 때 어떻게 고치는지 솔직하게 적었습니다.",
  alternates: { canonical: "https://moduncalc.com/about" },
  openGraph: {
    ...KO_OPEN_GRAPH,
    title: "소개 - 모든 계산기",
    description: "계산기 85종을 혼자 만들고 굴리는 사람이 쓴 소개입니다. 어떤 기준과 출처로 숫자를 맞추는지, 틀렸을 때 어떻게 고치는지 솔직하게 적었습니다.",
    url: "https://moduncalc.com/about",
  },
};

export default function Page() {
  return (
    <PageLayout eyebrow="서비스 소개" title="모든 계산기" description="일상에서 자주 필요한 계산을 빠르고 정확하게.">
      <PersonJsonLd />
      <BreadcrumbJsonLd items={[{ name: "홈", href: "/" }, { name: "소개", href: "/about" }]} />

      <Card>
        <h2 className="text-base font-extrabold mb-3">🧮 모든 계산기란?</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          모든 계산기(moduncalc.com)는 연봉, 적금, 대출, 부동산, 건강, 세금 등 일상에서 자주 필요한 계산을 한 곳에서 무료로 이용할 수 있는 웹 서비스입니다.
          2026년 최신 세법·보험 요율·정책을 반영하여 정확한 계산 결과를 제공합니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          현재 <b>한국어 계산기 85종</b>과 <b>한국어 가이드 30편</b>을 제공하고 있습니다. 여기에 한국에 거주하는 외국인을 위한 <b>영문 계산기 46종</b>과 <b>영문 가이드 30편</b>을 더해 운영하며, 새로운 계산기와 콘텐츠를 지속적으로 추가하고 있습니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">👤 운영자 소개</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          모든 계산기는 <b>김태양</b>이 기획·개발·운영하는 개인 프로젝트입니다.
          한국의 복잡한 세금·보험·금융 제도를 누구나 쉽게 이해하고 계산할 수 있도록 돕는 것을 목표로 합니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          모든 계산기의 세율·요율은 국세청, 국민연금공단, 건강보험공단, 고용노동부 등 정부 기관의 공식 고시를 직접 확인하여 반영합니다.
          매년 1월 세법 개정과 요율 변경 시 즉시 업데이트하고, 연중 변경 사항(7월 국민연금 기준소득월액 상한 등)도 고시 직후 반영합니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          문의사항이나 오류 신고는 <Link href="/contact" className="text-[var(--primary)] font-bold no-underline hover:underline">문의하기</Link> 페이지를 이용해 주세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">✨ 서비스 특징</h2>
        <div className="flex flex-col gap-2 text-sm text-[#4E5968]">
          <div className="bg-[var(--bg)] rounded-xl p-3">
            <b className="text-[var(--ink)]">📊 2026년 최신 정책 반영</b>
            <p className="mt-1">국민연금 9.5%(본인 4.75%), 건강보험 7.19%(본인 3.595%), 장기요양 13.14%, 고용보험 0.9%, 소득세 누진세율 등 2026년 확정 요율을 적용합니다.</p>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-3">
            <b className="text-[var(--ink)]">🔒 개인정보 미수집</b>
            <p className="mt-1">모든 계산은 사용자 브라우저에서 즉시 처리되며, 입력 데이터는 서버로 전송되지 않습니다.</p>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-3">
            <b className="text-[var(--ink)]">📱 모바일 최적화</b>
            <p className="mt-1">모바일·태블릿·데스크톱 어디서든 동일한 사용 경험을 제공합니다.</p>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-3">
            <b className="text-[var(--ink)]">📐 공식 출처 기반</b>
            <p className="mt-1">소득세법, 국민연금공단 고시, 건강보험공단 고시 등 법령·고시에 명시된 세율과 공식을 직접 확인하여 적용합니다.</p>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-3">
            <b className="text-[var(--ink)]">💯 무료 · 회원가입 없음</b>
            <p className="mt-1">모든 계산기는 무료이며, 회원가입이 필요 없습니다. 운영비 충당을 위해 일부 광고가 포함될 수 있습니다.</p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">🧭 편집 원칙과 데이터 검증</h2>
        <div className="flex flex-col gap-2.5 text-sm text-[#4E5968] leading-relaxed">
          <p>
            계산기 페이지의 설명은 &ldquo;얼마인지&rdquo;만 보여주고 끝나지 않도록, <b>계산 근거 법령</b>,
            <b>적용 기준 시점</b>, <b>실제 숫자로 검산한 예시</b>, <b>자주 틀리는 부분</b>을 함께 적습니다.
            예시 금액은 화면의 계산기와 같은 로직을 그대로 옮긴 검산 스크립트로 확인한 뒤 게시합니다.
          </p>
          <p>
            세율·요율은 사이트 전체가 <b>한 곳의 기준값</b>을 바라보도록 관리하고, 값이 바뀌면{' '}
            <Link href="/changelog" className="text-[var(--primary)] font-bold no-underline hover:underline">변경 이력</Link>
            에 시행일·근거·영향받은 페이지를 남깁니다. 고시가 나오면 해당 페이지의 기준 시점 표기도 함께 고칩니다.
          </p>
          <p>
            본문에 오류를 발견하시면 <Link href="/contact" className="text-[var(--primary)] font-bold no-underline hover:underline">문의하기</Link>
            로 알려주세요. 접수 후 영업일 2~3일 안에 계산 로직과 본문을 대조해 확인하고, 수정한 내용은 변경 이력에 기록합니다.
          </p>
          <p>
            산식 검증 방법, 공공 출처 반영 원칙, 오류 제보 절차, 광고·제휴 고지 원칙은{' '}
            <Link href="/editorial-policy" className="text-[var(--primary)] font-bold no-underline hover:underline">편집·검수 원칙</Link>
            페이지에 하나하나 적어 두었습니다.
          </p>
          <p>
            광고는 운영비를 위해 싣지만, 광고의 내용이나 배치가 계산 결과와 본문의 판단에 영향을 주지 않습니다.
            계산 결과를 근거로 한 결정은 이용자 본인의 판단이며, 중요한 금액은 소관 기관이나 전문가의 확인을 권합니다.
          </p>
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">🔍 데이터 검수 — 실제로 이렇게 확인합니다</h2>
        <div className="flex flex-col gap-2.5 text-sm text-[#4E5968] leading-relaxed">
          <p>
            숫자를 다루는 사이트는 &ldquo;정확하다&rdquo;고 말하는 것보다 <b>어떻게 확인했는지</b>를 보여주는 편이 낫다고 생각해
            아래 네 단계를 거칩니다. 한 단계라도 빠지면 그 계산기는 공개하지 않습니다.
          </p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>
              <b>근거 찾기</b> — 세율·요율·금액마다 법령 조문이나 소관 기관 고시를 찾아 링크와 기준 시점을 함께 기록합니다.
              근거를 특정할 수 없는 숫자(시장 평균, 설문 분포)는 본문에 원자료 없이 적지 않고, 계산기 결과값으로도 쓰지 않습니다.
            </li>
            <li>
              <b>한 값으로 모으기</b> — 요율은 사이트 전체가 한 파일(<span className="font-mono text-[12px]">src/data/constants.ts</span>)을 바라보게 합니다.
              페이지마다 숫자를 따로 적으면 한 곳만 고치고 넘어가는 사고가 생기기 때문입니다.
            </li>
            <li>
              <b>검산하기</b> — 페이지에 싣는 예시 금액은 화면의 계산기와 같은 로직을 돌려 나온 값만 씁니다.
              급여·퇴직금·대출·주휴수당·전월세 정산처럼 자주 틀리는 계산은 자동 테스트로 값을 고정해 두었고,
              배포 전에 요율 일관성 점검과 전체 페이지 점검 스크립트를 함께 돌립니다.
            </li>
            <li>
              <b>다시 보기</b> — 요율이 바뀌면 해당 계산기의 기준 시점 표기와 본문 예시를 같이 고치고,
              바뀐 내용은 <Link href="/changelog" className="text-[var(--primary)] font-bold no-underline hover:underline">변경 이력</Link>에
              날짜·근거·영향받은 페이지까지 남깁니다.
            </li>
          </ol>
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">📅 언제 무엇을 갱신하나</h2>
        <div className="text-sm text-[#4E5968] leading-relaxed flex flex-col gap-2.5">
          <p>
            기준이 바뀌는 시점이 정해져 있는 항목과, 고시가 나올 때마다 바뀌는 항목을 나눠서 관리합니다.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px] border-collapse">
              <thead>
                <tr className="text-left text-[var(--sub)]">
                  <th className="border-b border-[var(--line)] py-2 pr-3 font-bold">시점</th>
                  <th className="border-b border-[var(--line)] py-2 font-bold">갱신 항목</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-b border-[var(--line)] py-2 pr-3 font-bold whitespace-nowrap">1월 1일</td>
                  <td className="border-b border-[var(--line)] py-2">최저임금, 4대보험 요율, 소득세 과세표준 구간, 연말정산 제도</td>
                </tr>
                <tr>
                  <td className="border-b border-[var(--line)] py-2 pr-3 font-bold whitespace-nowrap">7월 1일</td>
                  <td className="border-b border-[var(--line)] py-2">국민연금 기준소득월액 상·하한, 하계 전기요금 개편, 지방세 개정</td>
                </tr>
                <tr>
                  <td className="border-b border-[var(--line)] py-2 pr-3 font-bold whitespace-nowrap">신고 기간</td>
                  <td className="border-b border-[var(--line)] py-2">종합소득세(5월), 부가세(1·7월), 연말정산(2월) 안내 문구</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-bold whitespace-nowrap">수시</td>
                  <td className="py-2">고시·개정 공포가 나오는 대로 해당 계산기와 가이드 동시 수정</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            페이지 하단의 &ldquo;최종 검토&rdquo; 날짜는 그 페이지의 숫자와 본문을 마지막으로 대조한 날입니다.
            요율이 바뀌지 않은 달이라도 계산 로직이나 문장을 고치면 이 날짜를 함께 갱신합니다.
          </p>
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">📋 계산 기준 및 출처</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          모든 계산기의 세율·요율·공식은 아래 공식 출처를 기반으로 합니다:
        </p>
        <ul className="text-sm text-[#4E5968] leading-relaxed list-disc pl-5 flex flex-col gap-1.5">
          <li><b>소득세법 제55조</b> — 종합소득세 8구간 누진세율 (6%~45%)</li>
          <li><b>국민연금공단 고시</b> — 2026년 보험료율 9.5% (본인 4.75%), 기준소득월액 상한 659만원·하한 41만원 (2026.7~2027.6)</li>
          <li><b>건강보험공단 고시</b> — 2026년 보험료율 7.19% (본인 3.595%), 장기요양 13.14%</li>
          <li><b>고용보험법</b> — 근로자 부담 0.9%</li>
          <li><b>조세특례제한법 제18조의2</b> — 외국인 근로자 flat tax 19%</li>
          <li><b>금융위원회</b> — 청년도약계좌·청년미래적금 정부기여금 기준</li>
          <li><b>은행연합회</b> — 은행별 금리 고시</li>
          <li><b>국토교통부</b> — 부동산 중개수수료 요율표</li>
          <li><b>근로기준법·근로자퇴직급여 보장법</b> — 연차수당·퇴직금 기준</li>
          <li><b>최저임금위원회 고시</b> — 2026년 최저임금 10,320원 (2027년 10,700원 확정)</li>
        </ul>
        <p className="text-sm text-[#4E5968] leading-relaxed mt-3">
          현재 적용 중인 기준값과 그동안의 변경 내역은 <Link href="/changelog" className="text-[var(--primary)] font-bold no-underline hover:underline">세율·요율 변경 이력</Link> 페이지에서 날짜·근거와 함께 확인하실 수 있습니다.
          잘못 표기했다가 바로잡은 기록도 함께 공개합니다.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">⚠️ 면책 조항</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">
          모든 계산 결과는 공개된 세법·요율을 기반으로 한 <b>참고용 추정치</b>이며, 법적 효력이 없습니다.
          정확한 금액은 해당 기관(국세청, 국민연금공단, 건강보험공단, 은행 등)의 공식 자료를 직접 확인하시기 바랍니다.
        </p>
        <p className="text-sm text-[#4E5968] leading-relaxed">
          계산 결과를 신뢰하여 내린 의사결정으로 발생한 손해에 대해 운영자는 책임을 지지 않습니다.
          세금·보험 관련 정확한 상담이 필요하시면 세무사 또는 국세청(☎ 126)에 문의하세요.
          자세한 내용은 <Link href="/disclaimer" className="text-[var(--primary)] font-bold no-underline hover:underline">면책조항</Link>을 참고해 주세요.
        </p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">📬 연락처</h2>
        <div className="text-sm text-[#4E5968] leading-relaxed flex flex-col gap-2">
          <p><b>운영자:</b> 김태양</p>
          <p><b>이메일:</b> taeyang.kim4875@gmail.com</p>
          <p><b>서비스 문의:</b> <a href="mailto:taeyang.kim4875@gmail.com" className="text-[var(--primary)] font-bold no-underline hover:underline">taeyang.kim4875@gmail.com</a></p>
          <p><b>문의 페이지:</b> <Link href="/contact" className="text-[var(--primary)] font-bold no-underline hover:underline">moduncalc.com/contact</Link></p>
          <p className="text-xs text-[var(--sub)] mt-2">오류 신고, 기능 건의, 제휴 문의를 받고 있습니다.</p>
        </div>
      </Card>

      <p className="text-xs text-[var(--sub)] text-center mt-4">최종 수정일: 2026년 12월 23일</p>
    </PageLayout>
  );
}

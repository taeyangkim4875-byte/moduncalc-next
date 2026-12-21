'use client';
import { useState, useEffect } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import CtaButton from '@/components/CtaButton';
import NumberField from '@/components/NumberField';
import { won } from '@/utils/format';
import ResultShare from '@/components/ResultShare';
import RealityLine from '@/components/RealityLine';
import { scrollToResult } from '@/utils/scroll';
import ShareButtons from '@/components/ShareButtons';
import { getParamsWithProfile, setParams, readNum, clampNum } from '@/utils/params';
import { addMonthsToDate, calcSeverance, daysBetween } from '@/utils/severance';
import { clearProfileKeys } from '@/utils/profile';
import { trackPrefillUsed } from '@/utils/analytics';
import ProfileBanner from '@/components/ProfileBanner';
import MissingBenefits from '@/components/MissingBenefits';
import SeveranceExtras from './SeveranceExtras';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function dateParam(v: string | undefined): string | undefined {
  return v && DATE_RE.test(v) ? v : undefined;
}

function toDateStr(d: Date) {
  return d.toISOString().slice(0, 10);
}

export default function SeveranceCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const today = new Date();
  const twoYearsAgo = new Date(today);
  twoYearsAgo.setFullYear(today.getFullYear() - 2);

  const [startDate, setStartDate] = useState(toDateStr(twoYearsAgo));
  const [endDate, setEndDate] = useState(toDateStr(today));
  const [wage, setWage] = useState(300);
  const [bonus, setBonus] = useState(0);
  const [annualLeave, setAnnualLeave] = useState(0);
  const [result, setResult] = useState<{ severance: number; days: number; dailyAvg: number; years: number; months: number } | null>(null);
  const [autoCalc, setAutoCalc] = useState(false);
  const [profileFilled, setProfileFilled] = useState<string[]>([]);

  /* URL 쿼리스트링(외부 시스템)에서 초기값을 복원하는 구간. 주소에 값이 없으면
     이 브라우저에 저장된 월평균 임금(wage)을 불러온다.
     브라우저 전용 값이라 렌더 중에는 읽을 수 없고(정적 프리렌더와 hydration 불일치),
     effect 안에서 state를 채우는 방법뿐이라 아래 두 effect에 한해 규칙을 해제한다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const { params: p, profileKeys } = getParamsWithProfile();
    if (!Object.keys(p).length) return;
    const start = dateParam(p.startDate);
    const end = dateParam(p.endDate);
    const wageParam = readNum(p.wage) ?? readNum(p.salary);
    const monthsParam = readNum(p.months);
    if (start) setStartDate(start);
    if (end) setEndDate(end);
    else if (start && monthsParam !== undefined && monthsParam > 0) {
      /* 모든 체크의 실업급여 점검처럼 "월급 + 근속 개월"만 넘어오는 경우를 받아 준다. */
      setEndDate(addMonthsToDate(start, clampNum(monthsParam, 0, 600)));
    }
    if (wageParam !== undefined) setWage(clampNum(wageParam, 0, 100000));
    const bonusParam = readNum(p.bonus);
    const leaveParam = readNum(p.annualLeave);
    if (bonusParam !== undefined) setBonus(clampNum(bonusParam, 0, 100000));
    if (leaveParam !== undefined) setAnnualLeave(clampNum(leaveParam, 0, 100000));
    const filled = profileKeys.filter(k => k === 'wage');
    setProfileFilled(filled);
    trackPrefillUsed(filled);
    setAutoCalc(true);
  }, []);

  useEffect(() => {
    if (autoCalc) { calc(); setAutoCalc(false); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoCalc]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function calc() {
    const totalDays = daysBetween(startDate, endDate);
    if (totalDays <= 0) return;

    const computed = calcSeverance(totalDays, wage, bonus, annualLeave);
    setResult({
      severance: computed.severance,
      days: computed.days,
      dailyAvg: computed.dailyAvg,
      years: computed.years,
      months: computed.months,
    });
    setParams({ startDate, endDate, wage, bonus, annualLeave });
    scrollToResult();
  }

  return (<>
    <ProfileBanner
      filledKeys={profileFilled}
      onReset={() => {
        clearProfileKeys(profileFilled);
        setProfileFilled([]);
        setResult(null);
        setWage(300);
        setBonus(0);
        setAnnualLeave(0);
      }}
    />
    <Card>
      <SectionTitle num="1">재직 정보</SectionTitle>
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">입사일</label>
        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]" />
      </div>
      <div className="mb-0">
        <label className="block text-sm font-bold mb-2">퇴사일</label>
        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]" />
      </div>
    </Card>

    <Card>
      <SectionTitle num="2">급여 정보</SectionTitle>
      <NumberField
        className="mb-4"
        label="최근 3개월 월평균 임금"
        hint="세전 기준"
        unit="만원"
        value={wage}
        thousand
        min={0}
        max={100000}
        presets={[
          { label: '250만', value: 250 },
          { label: '300만', value: 300 },
          { label: '350만', value: 350 },
          { label: '400만', value: 400 },
        ]}
        onChange={setWage}
      />
      <NumberField
        className="mb-4"
        label="연간 상여금"
        hint="정기 상여만"
        unit="만원"
        value={bonus}
        thousand
        min={0}
        max={100000}
        presets={[
          { label: '없음', value: 0 },
          { label: '200만', value: 200 },
          { label: '400만', value: 400 },
        ]}
        onChange={setBonus}
        note="정기적·일률적으로 지급되는 상여금만 평균임금에 포함됩니다."
      />
      <NumberField
        className="mb-0"
        label="연차수당"
        hint="연간 금액"
        unit="만원"
        value={annualLeave}
        thousand
        min={0}
        max={100000}
        presets={[
          { label: '없음', value: 0 },
          { label: '100만', value: 100 },
          { label: '200만', value: 200 },
        ]}
        onChange={setAnnualLeave}
      />
    </Card>

    {result && (
      <div id="calc-result">
        <div className="text-lg font-extrabold mt-4 mb-3 px-1">예상 퇴직금</div>
        <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
          <span className="inline-flex text-[11px] font-extrabold py-1 px-2.5 rounded-lg mb-2.5 bg-[var(--primary-weak)] text-[var(--primary-dark)]">
            재직 {result.years}년 {result.months}개월
          </span>
          <div className="text-center py-2">
            <div className="text-sm font-bold text-[var(--sub)]">예상 퇴직금</div>
            <div className="text-[38px] font-extrabold text-[var(--primary-dark)] tracking-tight">{won(result.severance)}</div>
          </div>
          <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2.5 text-[13.5px]">
            <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">재직기간</span><span className="font-bold">{result.days}일 ({result.years}년 {result.months}개월)</span></div>
            <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">1일 평균임금</span><span className="font-bold">{won(result.dailyAvg)}</span></div>
          </div>
          <RealityLine amount={result.severance} label="퇴직금" />
          <ResultShare
            title="퇴직금"
            summary={`월평균 ${wage.toLocaleString()}만원 · 재직 ${result.years}년 ${result.months}개월 → 퇴직금 ${won(result.severance)}`}
          />
        </div>
      </div>
    )}
    {afterResult}
    {result && (
      <SeveranceExtras
        startDate={startDate}
        endDate={endDate}
        wage={wage}
        bonus={bonus}
        annualLeave={annualLeave}
      />
    )}
    {result && <MissingBenefits route="/salary/severance" wage={wage} />}
    {result && <ShareButtons title="퇴직금 계산 결과" />}

    {!result && <Card className="text-center text-[var(--sub)] text-sm py-8">버튼을 누르면 예상 퇴직금을 계산해 드려요.</Card>}

    <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
      <b className="text-[#6B7684]">계산 가정</b><br/>· 1일 평균임금 = (3개월 임금총액 + 상여금/12x3 + 연차수당/12x3) / 92일<br/>· 퇴직금 = 1일 평균임금 x 30 x (재직일수 / 365)
      <div className="mt-3.5 bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">참고용 추정 도구입니다. 정확한 금액은 회사 인사팀에 문의하세요.</div>
    </footer>

    <Card>
      <h2 className="text-base font-extrabold mb-2">이 계산기는요</h2>
      <p className="text-sm text-[#4E5968] leading-relaxed">퇴직금 못 받을까봐 걱정되면 여기서 미리 계산해보세요. 1년 이상 일했으면 무조건 받을 수 있어요.</p>
    </Card>

    <Card>
      <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
      <div className="flex flex-col gap-4">
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 1년 미만이면 퇴직금 못 받나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 법적으로는 1년 이상이어야 하지만, 회사 내규에 따라 지급하는 곳도 있으니 취업규칙을 확인해보세요.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 퇴직금에 세금이 붙나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 퇴직소득세가 부과되지만 보통 2~10% 수준이에요. IRP로 받으면 30~40% 감면도 가능하거든요.</div></div>
      </div>
    </Card>

    <CtaButton label="퇴직금 계산하기" onClick={calc} />
  </>);
}

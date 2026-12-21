'use client';
import { useState, useEffect } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import CtaButton from '@/components/CtaButton';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultRow from '@/components/ResultRow';
import { won } from '@/utils/format';
import { progressiveTax } from '@/utils/tax';
import { scrollToResult } from '@/utils/scroll';
import ShareButtons from '@/components/ShareButtons';
import { getParamsWithProfile, setParams, readNum } from '@/utils/params';
import ChainBanner from '@/components/ChainBanner';
import JourneyBreadcrumb from '@/components/JourneyBreadcrumb';
import NextStepCards from '@/components/NextStepCards';
import ProfileBanner from '@/components/ProfileBanner';
import SavePrompt from '@/components/SavePrompt';
import MissingBenefits from '@/components/MissingBenefits';
import IncomeTaxExtras from './IncomeTaxExtras';
import { clearProfileKeys } from '@/utils/profile';

/** 과세표준 구간별 한계세율 — 결과에 '어느 구간인지' 배지로 보여 준다. */
const BRACKETS = [
  { limit: 14_000_000, rate: 6 },
  { limit: 50_000_000, rate: 15 },
  { limit: 88_000_000, rate: 24 },
  { limit: 150_000_000, rate: 35 },
  { limit: 300_000_000, rate: 38 },
  { limit: 500_000_000, rate: 40 },
  { limit: 1_000_000_000, rate: 42 },
  { limit: Infinity, rate: 45 },
];

function bracketLabel(base: number) {
  const b = BRACKETS.find(x => base <= x.limit) ?? BRACKETS[BRACKETS.length - 1];
  const idx = BRACKETS.indexOf(b);
  const prev = idx > 0 ? BRACKETS[idx - 1].limit : 0;
  return { rate: b.rate, text: `${prev === 0 ? '' : `${(prev / 10000).toLocaleString()}만 초과 `}${b.limit === Infinity ? '10억 초과' : `${(b.limit / 10000).toLocaleString()}만 이하`} · ${b.rate}%` };
}

const INCOME_PRESETS = [
  { label: '3,000만', value: 3000 },
  { label: '5,000만', value: 5000 },
  { label: '8,000만', value: 8000 },
  { label: '1억', value: 10000 },
];

const DEDUCTION_PRESETS = [
  { label: '0', value: 0 },
  { label: '500만', value: 500 },
  { label: '1,000만', value: 1000 },
  { label: '2,000만', value: 2000 },
];

export default function IncomeTaxCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const [income, setIncome] = useState(5000);
  const [deduction, setDeduction] = useState(1000);
  const [dependents, setDependents] = useState('1');
  const [result, setResult] = useState<{
    base: number; tax: number; local: number; total: number; effectiveRate: number; marginal: number; bracketText: string;
  } | null>(null);
  const [autoCalc, setAutoCalc] = useState(false);
  const [profileFilled, setProfileFilled] = useState<string[]>([]);

  /* URL 쿼리스트링(외부 시스템)에서 초기값을 복원하는 구간.
     브라우저 전용 값이라 렌더 중에는 읽을 수 없고(정적 프리렌더와 hydration 불일치),
     effect 안에서 state를 채우는 방법뿐이라 아래 두 effect에 한해 규칙을 해제한다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const { params: p, profileKeys } = getParamsWithProfile();
    if (!Object.keys(p).length) return;
    /* 주소로 들어온 값이면 그대로 쓰고, 저장된 내 조건에서 불러올 때는
       연 단위인 연봉(salary)을 총 수입금액으로 우선 반영한다. */
    const fromProfile = profileKeys.length > 0;
    const salaryP = readNum(p.salary);
    const monthlyP = readNum(p.income);
    // 저장된 '월 소득'(income)만 있으면 연 단위로 환산한다. 주소로 온 값은 이미 연 단위다.
    const incomeValue = salaryP !== undefined
      ? salaryP
      : monthlyP !== undefined
        ? (fromProfile ? monthlyP * 12 : monthlyP)
        : undefined;
    if (incomeValue !== undefined) setIncome(incomeValue);
    const deductionValue = readNum(p.deduction);
    if (deductionValue !== undefined) setDeduction(deductionValue);
    const depValue = readNum(p.dependents);
    if (depValue !== undefined) setDependents(String(depValue));
    const usedSalary = fromProfile && salaryP !== undefined;
    setProfileFilled(profileKeys.filter(k =>
      (k === 'salary' && usedSalary) ||
      (k === 'income' && !usedSalary) ||
      k === 'dependents',
    ));
    setAutoCalc(true);
  }, []);

  useEffect(() => {
    if (autoCalc) { calc(); setAutoCalc(false); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoCalc]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function calc() {
    const dep = Number(dependents) || 1;
    const base = Math.max(0, (income - deduction) * 10000 - dep * 1500000);
    const tax = progressiveTax(base);
    const local = Math.round(tax * 0.1);
    const total = Math.round(tax) + local;
    const effectiveRate = income > 0 ? (total / (income * 10000) * 100) : 0;
    const bracket = bracketLabel(base);
    setResult({
      base, tax: Math.round(tax), local, total, effectiveRate,
      marginal: bracket.rate, bracketText: bracket.text,
    });
    setParams({ income, deduction, dependents: dep }, { primaryOutput: won(total), skipProfileSave: true });
    scrollToResult();
  }

  return (<>
    <ChainBanner />
    <JourneyBreadcrumb currentHref="/tax/income" />
    <ProfileBanner
      filledKeys={profileFilled}
      onReset={() => {
        clearProfileKeys(profileFilled);
        setProfileFilled([]);
        setResult(null);
        setIncome(5000);
        setDeduction(1000);
        setDependents('1');
      }}
    />
    <Card><SectionTitle num="1">소득 정보</SectionTitle>
      <NumberField
        className="mb-4"
        label="총 수입금액"
        hint="연간 · 부가세 제외"
        unit="만원"
        value={income}
        thousand
        min={0}
        max={1_000_000}
        presets={INCOME_PRESETS}
        onChange={setIncome}
      />
      <NumberField
        className="mb-4"
        label="필요경비 · 소득공제"
        hint="장부·추계 경비 + 기본공제 등"
        unit="만원"
        value={deduction}
        thousand
        min={0}
        max={500_000}
        presets={DEDUCTION_PRESETS}
        onChange={setDeduction}
      />
      <OptionChips<string>
        className="mb-0"
        label="인적공제 인원 (본인 포함)"
        columns={5}
        value={dependents}
        onChange={setDependents}
        options={['1', '2', '3', '4', '5'].map(n => ({ value: n, label: `${n}명` }))}
      />
      <p className="mt-2 mb-0 text-[11px] leading-snug text-[var(--sub)]">
        1인당 150만원씩 과세표준에서 차감합니다.
      </p>
    </Card>
    {result && <div id="calc-result">
      <div className="text-lg font-extrabold mt-4 mb-3 px-1">세액 결과</div>
      <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
        <div className="flex flex-wrap justify-center gap-1.5">
          <span className="inline-flex rounded-lg bg-[var(--primary-weak)] px-2 py-1 text-[11px] font-extrabold text-[var(--primary-dark)]">
            과세표준 {result.bracketText}
          </span>
          <span className="inline-flex rounded-lg bg-[var(--bg)] px-2 py-1 text-[11px] font-extrabold text-[var(--sub)]">
            월 환산 {won(Math.round(result.total / 12))}
          </span>
        </div>
        <div className="text-center py-2">
          <div className="text-sm font-bold text-[var(--sub)]">총 세금 (지방소득세 포함)</div>
          <div className="text-[38px] font-extrabold text-[var(--primary-dark)] tracking-tight tabular-nums break-words">{won(result.total)}</div>
          <div className="text-sm text-[var(--sub)]">수입 대비 실효세율 {result.effectiveRate.toFixed(1)}%</div>
        </div>
        <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2.5 text-[13.5px]">
          <ResultRow label="과세표준" value={won(result.base)} bold />
          <ResultRow label={`산출세액 (한계 ${result.marginal}%)`} value={won(result.tax)} bold />
          <ResultRow label="지방소득세 (10%)" value={won(result.local)} bold />
          <ResultRow label="총 납부세액" value={won(result.total)} bold bg />
        </div>
      </div>
    </div>}
    {result && (
      <IncomeTaxExtras key={`${income}-${deduction}-${dependents}`} income={income} deduction={deduction} dependents={Number(dependents) || 1} />
    )}
    {result && <MissingBenefits route="/tax/income" salary={income} />}
    {result && <NextStepCards from="/tax/income" outputs={{ income }} />}
    <SavePrompt />
    {result && <ShareButtons title="종합소득세 결과" />}
    {!result && <Card className="text-center text-[var(--sub)] text-sm py-8">버튼을 누르면 예상 세액을 계산해 드려요.</Card>}
    {afterResult}
    <Card>
      <h2 className="text-base font-extrabold mb-3">이 계산기는요</h2>
      <p className="text-sm text-[#4E5968] leading-relaxed">종합소득세가 얼마 나올지 궁금하면 여기서 바로 확인하세요. 6~45% 누진세율 적용이에요.</p>
    </Card>
    <Card>
      <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
      <div className="flex flex-col gap-4">
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 세율은 어떻게 되나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 6%(1,400만원 이하)~45%(10억 초과)의 누진세율이에요. 지방소득세 10% 별도예요.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 인적공제란?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 본인·배우자·부양가족 1인당 150만원을 소득에서 빼주는 제도예요.</div></div>
      </div>
    </Card>

    <CtaButton label="세액 계산하기" onClick={calc} />
  </>);
}

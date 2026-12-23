'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import ShareButtons from '@/components/ShareButtons';
import ProfileBanner from '@/components/ProfileBanner';
import MissingBenefits from '@/components/MissingBenefits';
import DsrExtras from './DsrExtras';
import ResultShare from '@/components/ResultShare';
import { won, compactWon } from '@/utils/format';
import { getParamsWithProfile, readNum, clampNum, setUrlParams } from '@/utils/params';
import { clearProfileKeys, saveProfile } from '@/utils/profile';
import { trackPrefillUsed } from '@/utils/analytics';
import { calcDsrPlan, type DsrMethod } from '@/utils/dsr';

export default function DsrCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const [income, setIncome] = useState(5000);
  const [existingPayment, setExistingPayment] = useState(500);
  const [loanAmount, setLoanAmount] = useState(30000);
  const [rate, setRate] = useState(4.0);
  const [term, setTerm] = useState(30);
  const [method, setMethod] = useState<'equal' | 'principal'>('equal');
  const [profileFilled, setProfileFilled] = useState<string[]>([]);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* 홈 대시보드처럼 다른 화면에서 넘어올 때는 주소에 조건이 실려 오고,
     주소가 없으면 이 브라우저에 저장된 내 조건(연봉·대출)에서 불러온다.
     브라우저 전용 값이라 렌더 중에 읽을 수 없어 effect 에서 채운다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const { params: p, profileKeys } = getParamsWithProfile();
    if (Object.keys(p).length === 0) return;

    // 연소득 입력은 연 단위(만원/년)다. 저장된 연봉을 우선하고,
    // 저장된 '월 소득'(income)뿐이면 12개월로 환산한다. 주소로 온 값은 이미 연 단위다.
    const fromProfile = profileKeys.length > 0;
    const salaryP = readNum(p.salary);
    const monthlyP = readNum(p.income);
    const incomeP = salaryP !== undefined
      ? salaryP
      : monthlyP !== undefined
        ? (fromProfile ? monthlyP * 12 : monthlyP)
        : undefined;
    const existingP = readNum(p.existing);
    const amountP = readNum(p.amount);
    const rateP = readNum(p.rate);
    const termP = readNum(p.term);
    const vIncome = incomeP !== undefined ? clampNum(incomeP, 0, 100000) : income;
    const vExisting = existingP !== undefined ? clampNum(existingP, 0, 100000) : existingPayment;
    const vAmount = amountP !== undefined ? clampNum(amountP, 0, 200000) : loanAmount;
    const vRate = rateP !== undefined ? clampNum(rateP, 0, 30) : rate;
    const vTerm = termP !== undefined ? clampNum(termP, 1, 50) : term;
    const methodP = p.method;
    const vMethod: DsrMethod = methodP === 'equal' || methodP === 'principal' ? methodP : method;
    if (incomeP !== undefined) setIncome(vIncome);
    if (existingP !== undefined) setExistingPayment(vExisting);
    if (amountP !== undefined) setLoanAmount(vAmount);
    if (rateP !== undefined) setRate(vRate);
    if (termP !== undefined) setTerm(vTerm);
    if (methodP === 'equal' || methodP === 'principal') setMethod(methodP);
    /* 지금 화면과 주소가 같은 조건을 가리키도록 주소를 맞춰 둔다 — 공유 버튼이 이 주소를 복사한다. */
    setUrlParams({ income: vIncome, existing: vExisting, amount: vAmount, rate: vRate, term: vTerm, method: vMethod });
    const filled = profileKeys.filter(k => ['salary', 'income', 'amount', 'rate', 'term'].includes(k));
    setProfileFilled(filled);
    trackPrefillUsed(filled);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  /** 입력을 바꾸면 이 브라우저에만 저장하는 '내 조건'과 주소를 같이 갱신한다. */
  function persist(next: {
    income?: number; existing?: number; loanAmount?: number; rate?: number; term?: number; method?: DsrMethod;
  }) {
    const merged = {
      income: next.income ?? income,
      existing: next.existing ?? existingPayment,
      amount: next.loanAmount ?? loanAmount,
      rate: next.rate ?? rate,
      term: next.term ?? term,
      method: next.method ?? method,
    };
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      // 연소득은 프로필의 '연봉'(salary)에 대응한다. 'income'(월 소득)으로 덮어쓰면 단위가 어긋난다.
      saveProfile({ salary: merged.income, amount: merged.amount, rate: merged.rate, term: merged.term }, '/loan/dsr');
      setUrlParams(merged);
    }, 600);
  }

  function resetFromProfile() {
    clearProfileKeys(profileFilled);
    setProfileFilled([]);
    setIncome(5000);
    setExistingPayment(500);
    setLoanAmount(30000);
    setRate(4.0);
    setTerm(30);
    setMethod('equal');
    // 이전 조건이 주소에 남아 있으면 새로고침 때 그 값으로 돌아가버린다.
    setUrlParams({ income: null, existing: null, amount: null, rate: null, term: null, method: null });
  }

  const result = useMemo(
    () => calcDsrPlan({ income, existingPayment, loanAmount, rate, term, method }),
    [income, existingPayment, loanAmount, rate, term, method],
  );

  /* 한도 금액 표기는 compactWon 한 가지로 통일 (1억 이상 억원·그 아래 만원·1만원 미만 원).
     시뮬레이터 배지(DsrExtras)와 같은 함수를 쓴다. */
  const fmtAmt = (n: number) => compactWon(n);

  const dsrStatus = (dsr: number) => {
    if (dsr <= 40) return { label: '통과', color: 'text-[var(--green)]', bg: 'bg-[#E8F5E9]' };
    if (dsr <= 50) return { label: '주의', color: 'text-[#F59E0B]', bg: 'bg-[#FFF8E1]' };
    return { label: '초과', color: 'text-[#E5484D]', bg: 'bg-[#FFEBEE]' };
  };

  const status = dsrStatus(result.dsr);

  return (
    <>
      <ProfileBanner filledKeys={profileFilled} onReset={resetFromProfile} />
      <Card>
        <SectionTitle num="1">소득 정보</SectionTitle>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">연소득 (세전) <span className="text-xs text-[var(--sub)] font-medium ml-1">{(income || 0).toLocaleString()}만원</span></label>
          <input type="range" min={1000} max={30000} step={100} value={income} onChange={e => { const v = +e.target.value; setIncome(v); persist({ income: v }); }} className="w-full" />
        </div>
        <div className="mb-0">
          <label className="block text-sm font-bold mb-2">기존 대출 연간 원리금 상환액</label>
          <div className="flex items-center gap-2.5">
            <input type="number" min={0} value={existingPayment || ''} onChange={e => { const v = Math.max(0, +e.target.value || 0); setExistingPayment(v); persist({ existing: v }); }} className="min-w-0 flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]" />
            <span className="text-sm font-bold text-[var(--sub)]">만원</span>
          </div>
        </div>
      </Card>

      <Card>
        <SectionTitle num="2">신규 대출 정보</SectionTitle>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">신규 대출 희망액</label>
          <div className="flex items-center gap-2.5">
            <input type="number" value={loanAmount || ''} onChange={e => { const v = +e.target.value; setLoanAmount(v); persist({ loanAmount: v }); }} className="min-w-0 flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]" />
            <span className="text-sm font-bold text-[var(--sub)]">만원</span>
          </div>
          <div className="text-xs text-[var(--sub)] mt-1">{fmtAmt((loanAmount || 0) * 10000)}</div>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">대출 금리 <span className="text-xs text-[var(--sub)] font-medium ml-1">연 {rate}%</span></label>
          <input type="range" min={1} max={10} step={0.1} value={rate} onChange={e => { const v = +e.target.value; setRate(v); persist({ rate: v }); }} className="w-full" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">대출 기간 <span className="text-xs text-[var(--sub)] font-medium ml-1">{term}년</span></label>
          <input type="range" min={5} max={40} step={1} value={term} onChange={e => { const v = +e.target.value; setTerm(v); persist({ term: v }); }} className="w-full" />
        </div>
        <div className="mb-0">
          <label className="block text-sm font-bold mb-2">상환 방식</label>
          <div className="flex gap-2">
            {[{ v: 'equal' as const, l: '원리금균등' }, { v: 'principal' as const, l: '원금균등' }].map(o => (
              <button key={o.v} onClick={() => { setMethod(o.v); persist({ method: o.v }); }} className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-[1.5px] transition-all ${method === o.v ? 'border-[var(--primary)] bg-[var(--primary)] text-white' : 'border-[var(--line)] text-[var(--sub)]'}`}>{o.l}</button>
            ))}
          </div>
        </div>
      </Card>

      <div id="calc-result">
        <div className="text-lg font-extrabold mt-4 mb-3 px-1">📊 DSR 계산 결과</div>
        <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
          <div className="text-center py-2">
            <div className="text-sm font-bold text-[var(--sub)]">현재 DSR</div>
            <div className={`text-[44px] font-extrabold tracking-tight ${status.color}`}>{result.dsr.toFixed(1)}%</div>
            <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${status.bg} ${status.color}`}>DSR 40% 기준 {status.label}</div>
          </div>

          <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2.5 text-[13.5px]">
            <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">월 상환액</span><span className="font-bold">{won(result.monthlyPayment)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">신규 대출 연간 원리금</span><span className="font-bold">{won(result.newAnnual)}</span></div>
          </div>

          <div className="mt-4 border-t border-[var(--line)] pt-3.5">
            <div className="text-xs font-bold text-[var(--sub)] mb-2.5">DSR 규제 기준별 최대 대출 가능액</div>
            <div className="flex flex-col gap-2">
              {[
                { label: 'DSR 40%', value: result.max40, desc: '1금융권 주담대' },
                { label: 'DSR 50%', value: result.max50, desc: '2금융권' },
                { label: 'DSR 60%', value: result.max60, desc: '특례' },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between bg-[var(--bg)] rounded-xl p-3">
                  <div>
                    <div className="text-sm font-bold">{item.label}</div>
                    <div className="text-[11px] text-[var(--sub)]">{item.desc}</div>
                  </div>
                  <div className="text-sm font-extrabold text-[var(--primary-dark)]">{item.value > 0 ? fmtAmt(item.value) : '불가'}</div>
                </div>
              ))}
            </div>
          </div>

          {/* DSR 게이지 바 */}
          <div className="mt-4">
            <div className="text-xs font-bold text-[var(--sub)] mb-2">DSR 게이지</div>
            <div className="relative h-6 bg-[var(--bg)] rounded-full overflow-hidden">
              <div className="absolute left-0 top-0 h-full bg-gradient-to-r from-[var(--green)] via-[#F59E0B] to-[#E5484D] opacity-20 w-full" />
              <div className={`absolute left-0 top-0 h-full rounded-full ${result.dsr <= 40 ? 'bg-[var(--green)]' : result.dsr <= 50 ? 'bg-[#F59E0B]' : 'bg-[#E5484D]'}`} style={{ width: `${Math.min(100, result.dsr)}%` }} />
              <div className="absolute left-[40%] top-0 h-full w-[1.5px] bg-[var(--ink)] opacity-30" />
              <div className="absolute left-[50%] top-0 h-full w-[1.5px] bg-[var(--ink)] opacity-20" />
            </div>
            <div className="flex justify-between text-[10px] text-[var(--sub)] mt-1">
              <span>0%</span><span>40%</span><span>50%</span><span>100%</span>
            </div>
          </div>
        </div>
        <ResultShare
          title="DSR 계산"
          summary={`연소득 ${income.toLocaleString()}만원 · 기존 상환 ${existingPayment.toLocaleString()}만원 · 신규 ${loanAmount.toLocaleString()}만원 ${rate}% ${term}년 ${method === 'equal' ? '원리금균등' : '원금균등'} → DSR ${result.dsr.toFixed(1)}% · 40% 한도 ${compactWon(result.max40)}`}
        />
      </div>
      <DsrExtras
        key={`${income}-${existingPayment}-${loanAmount}-${rate}-${term}-${method}`}
        income={income}
        existingPayment={existingPayment}
        loanAmount={loanAmount}
        rate={rate}
        term={term}
        method={method as DsrMethod}
      />
      <MissingBenefits route="/loan/dsr" salary={income} amount={loanAmount} />

      <ShareButtons title="DSR 계산 결과" />

      {afterResult}
      <Card>
        <h2 className="text-base font-extrabold mb-2">이 계산기는요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed">대출 얼마까지 받을 수 있는지 DSR로 확인해보세요. 40% 넘으면 은행에서 안 해줘요.</p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
        <div className="flex flex-col gap-4">
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. DSR이랑 DTI 차이가 뭔가요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. DSR은 모든 대출의 원리금을 합산하고, DTI는 주담대 원리금만 봐요. DSR이 더 엄격하거든요.</div></div>
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 카드론이나 마이너스통장도 포함되나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 네, 다 포함돼요. 기존 대출을 먼저 갚으면 DSR 여유가 생겨요.</div></div>
        </div>
      </Card>

      <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
        <div className="bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">이 계산기는 참고용이며, 실제 대출 심사 시 은행별 DSR 계산 방식이 다를 수 있습니다. 정확한 대출 한도는 금융기관에 문의하세요.</div>
      </footer>
    </>
  );
}

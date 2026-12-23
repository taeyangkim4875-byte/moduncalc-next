'use client';

import { useState, useEffect, useRef } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import CtaButton from '@/components/CtaButton';
import { won } from '@/utils/format';
import { scrollToResult } from '@/utils/scroll';
import ShareButtons from '@/components/ShareButtons';
import NextStepCards from '@/components/NextStepCards';
import ProfileBanner from '@/components/ProfileBanner';
import MissingBenefits from '@/components/MissingBenefits';
import MiraeExtras from './MiraeExtras';
import { getParamsWithProfile, setParams, readNum, numPatch } from '@/utils/params';
import { clearProfileKeys } from '@/utils/profile';
import { trackPrefillUsed } from '@/utils/analytics';
import {
  calcMiraePlan,
  miraeType,
  rentInterest,
  MIRAE_MONTHS,
  MIRAE_PAY_CAP,
  MIRAE_MEDIAN_2026 as MEDIAN_2026,
} from '@/utils/savings';

const NORMAL_TAX_RATE = 0.154;

// 은행별 우대금리 데이터 (2026년 6월 기준)
interface BankRate {
  name: string;
  group: 1 | 2;
  maxBonus: number;
  items: { label: string; rate: number; desc: string }[];
}

// 2026.06 기준 · 출처: 금융위원회 공시, 은행연합회, 각 은행 상품설명서
// ※ 우대금리는 만기해지 시 충족 여부를 판정하여 일괄 적용
const BANKS: BankRate[] = [
  { name: 'KB국민', group: 1, maxBonus: 3.0, items: [
    { label: '소득우대', rate: 0.5, desc: '총급여 3,600만(종합소득 2,600만)원 이하 · 가입 시 자동 판정' },
    { label: '재무상담', rate: 0.2, desc: '청년 재무상담 프로그램 1회 이수 · 가입 후 아무 때나 이수 가능' },
    { label: '급여이체', rate: 1.0, desc: 'KB입출금 통장에 급여 입금 월수 12회 이상 · 3년 중 12개월만 충족하면 OK' },
    { label: '출금실적', rate: 0.8, desc: '공과금 자동이체·KB리브모바일·KB카드 결제 출금 월수 12회 이상' },
    { label: '거래감사', rate: 0.5, desc: '만기 전전월 말 기준 KB 거래 실적 충족 · 만기 직전 조건' },
  ]},
  { name: 'NH농협', group: 1, maxBonus: 3.0, items: [
    { label: '소득우대', rate: 0.5, desc: '총급여 3,600만(종합소득 2,600만)원 이하 · 가입 시 자동 판정' },
    { label: '재무상담', rate: 0.2, desc: '청년 재무상담 프로그램 1회 이수' },
    { label: '급여·대금이체', rate: 1.0, desc: '급여 또는 사업자대금 이체 실적 · 가입기간 중 충족' },
    { label: '카드실적', rate: 0.7, desc: 'NH카드 월 20만원 이상 결제 · 가입기간 중 충족' },
    { label: '신규가입', rate: 0.3, desc: 'NH 첫 적금 가입 또는 도약계좌 연계 · 가입 시 1회 판정' },
    { label: '마이데이터', rate: 0.3, desc: 'NH마이데이터 서비스 가입 유지 · 가입 후 유지' },
  ]},
  { name: '신한', group: 1, maxBonus: 3.0, items: [
    { label: '소득우대', rate: 0.5, desc: '총급여 3,600만(종합소득 2,600만)원 이하 · 가입 시 자동 판정' },
    { label: '재무상담', rate: 0.2, desc: '청년 재무상담 프로그램 1회 이수' },
    { label: '급여이체', rate: 0.3, desc: '신한은행 급여이체 18개월 이상 · 36개월 중 18개월만 충족' },
    { label: '카드이용', rate: 0.2, desc: '신한카드 이용 18개월 이상 · 36개월 중 18개월만 충족' },
    { label: '갈아타기', rate: 1.3, desc: '도약계좌 연계가입 · 최초 신청기간(6.22~7.3) 한정, 1회 판정' },
    { label: '증권거래', rate: 0.5, desc: '신한투자증권 3개월 이상 거래 실적 · 가입기간 중 3개월 충족' },
  ]},
  { name: '하나', group: 1, maxBonus: 3.0, items: [
    { label: '소득우대', rate: 0.5, desc: '총급여 3,600만(종합소득 2,600만)원 이하 · 가입 시 자동 판정' },
    { label: '재무상담', rate: 0.2, desc: '청년 재무상담 프로그램 1회 이수' },
    { label: '급여이체', rate: 1.2, desc: '급여(월 50만↑) 이체 24회 이상 · 36개월 중 24개월 충족 필요' },
    { label: '카드결제', rate: 0.6, desc: '하나카드 결제 24회 이상 · 36개월 중 24개월 충족 필요' },
    { label: '예적금미보유', rate: 0.5, desc: '직전 1년 하나은행 예적금 미보유 · 가입 시 1회 판정' },
  ]},
  { name: '우리', group: 1, maxBonus: 3.0, items: [
    { label: '소득우대', rate: 0.5, desc: '총급여 3,600만(종합소득 2,600만)원 이하 · 가입 시 자동 판정' },
    { label: '재무상담', rate: 0.2, desc: '청년 재무상담 프로그램 1회 이수' },
    { label: '급여이체', rate: 1.5, desc: '우리은행 소득 입금 실적 · 가입기간 중 충족' },
    { label: '카드이용', rate: 0.5, desc: '우리카드 월 10만원 이상 결제 · 가입기간 중 충족' },
    { label: '출시기념', rate: 0.3, desc: '출시 기념 우대 · 한정 기간 가입자 자동 적용' },
  ]},
  { name: 'IBK기업', group: 1, maxBonus: 3.0, items: [
    { label: '소득우대', rate: 0.5, desc: '총급여 3,600만(종합소득 2,600만)원 이하 · 가입 시 자동 판정' },
    { label: '재무상담', rate: 0.2, desc: '청년 재무상담 프로그램 1회 이수' },
    { label: '급여이체', rate: 0.8, desc: 'IBK 급여이체 실적 · 가입기간 중 충족' },
    { label: '카드이용', rate: 0.5, desc: 'IBK카드 결제 실적 · 가입기간 중 충족' },
    { label: '중소기업재직', rate: 0.5, desc: '중소기업 재직 청년 · 가입 시 재직증명서로 판정' },
    { label: '연계가입', rate: 0.5, desc: '도약계좌 연계 또는 첫 적금 · 가입 시 1회 판정' },
  ]},
  { name: '우체국', group: 1, maxBonus: 3.0, items: [
    { label: '소득우대', rate: 0.5, desc: '총급여 3,600만(종합소득 2,600만)원 이하 · 가입 시 자동 판정' },
    { label: '재무상담', rate: 0.2, desc: '청년 재무상담 프로그램 1회 이수' },
    { label: '급여이체', rate: 0.8, desc: '우체국 급여이체 실적 · 가입기간 중 충족' },
    { label: '거래실적', rate: 1.0, desc: '우체국 예적금·보험 거래 실적 · 가입기간 중 유지' },
    { label: '자동이체', rate: 0.5, desc: '공과금 자동이체 실적 · 가입기간 중 충족' },
  ]},
  { name: '카카오뱅크', group: 2, maxBonus: 2.0, items: [
    { label: '소득우대', rate: 0.5, desc: '총급여 3,600만(종합소득 2,600만)원 이하 · 가입 시 자동 판정' },
    { label: '재무상담', rate: 0.2, desc: '청년 재무상담 프로그램 1회 이수' },
    { label: '급여이체', rate: 0.5, desc: '카카오뱅크 급여이체 실적 · 가입기간 중 충족' },
    { label: '거래실적', rate: 0.8, desc: '카카오뱅크 자유적금·체크카드 등 거래 · 가입기간 중 충족' },
  ]},
];

export default function MiraeCalculator({ afterResult }: { afterResult?: React.ReactNode }) {
  const [state, setState] = useState({
    size: 3, salary: 3000, houseIncome: 400, dual: false,
    pay: 50, bank: 0, // bank index
    checkedItems: {} as Record<string, boolean>,
  });
  const [result, setResult] = useState<{total:number;principal:number;contrib:number;interest:number;rate:number;mt:ReturnType<typeof miraeType>;rTaxAdj:number}|null>(null);
  const [currentResult, setCurrentResult] = useState<{months:number;principal:number;contrib:number;interest:number;total:number;monthlyData:{m:number;principal:number;contrib:number;interest:number;total:number}[]}|null>(null);
  const [elapsedMonths, setElapsedMonths] = useState(6);
  const [autoCalc, setAutoCalc] = useState(false);
  const [profileFilled, setProfileFilled] = useState<string[]>([]);
  const salarySkippedRef = useRef(false);

  /* URL 쿼리스트링(외부 시스템)에서 초기값을 복원하는 구간.
     브라우저 전용 값이라 렌더 중에는 읽을 수 없고(정적 프리렌더와 hydration 불일치),
     effect 안에서 state를 채우는 방법뿐이라 아래 두 effect에 한해 규칙을 해제한다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const { params: p, profileKeys } = getParamsWithProfile();
    if (!Object.keys(p).length) return;
    const fromProfile = profileKeys.length > 0;
    // 저장된 연봉이 가입 기준(총급여 7,500만원)을 넘으면 불러오지 않고, 덮어쓰지도 않는다.
    const salaryN = readNum(p.salary);
    const salaryOk = salaryN !== undefined && !(fromProfile && salaryN > 7500);
    salarySkippedRef.current = fromProfile && salaryN !== undefined && salaryN > 7500;
    const rawBank = p.bank ? +p.bank : 0;
    // 주소로 들어온 은행 번호가 범위 밖이면 아래 BANKS[state.bank] 가 undefined 가 돼 화면이 터진다.
    const bankIdx = Number.isFinite(rawBank) && rawBank >= 0 && rawBank < BANKS.length ? Math.floor(rawBank) : 0;
    // 체크된 우대항목 복원
    const restored: Record<string, boolean> = {};
    if (p.checked) {
      const indices = p.checked.split(',').map(Number);
      const b = BANKS[bankIdx];
      if (b) indices.forEach(i => { if (b.items[i]) restored[`${bankIdx}-${b.items[i].label}`] = true; });
    }
    setState(prev => ({
      ...prev,
      ...numPatch(p, 'size'),
      ...(salaryOk && salaryN !== undefined ? { salary: salaryN } : {}),
      ...numPatch(p, 'houseIncome'),
      ...(p.dual !== undefined ? { dual: p.dual === 'true' } : {}),
      ...numPatch(p, 'pay'),
      bank: bankIdx,
      checkedItems: restored,
    }));
    const filled = profileKeys.filter(k =>
      (k === 'salary' ? salaryOk : ['pay', 'houseIncome'].includes(k)),
    );
    setProfileFilled(filled);
    trackPrefillUsed(filled);
    // 저장된 조건 중 이 계산기에 쓸 값이 없으면 기본값으로 덮어 저장하지 않는다.
    if (!fromProfile || filled.length > 0) setAutoCalc(true);
  }, []);

  useEffect(() => {
    if (autoCalc) { calculate(); setAutoCalc(false); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoCalc]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const update = (key: string, val: number | boolean) => {
    if (key === 'salary') salarySkippedRef.current = false;
    setState(prev => ({ ...prev, [key]: val }));
  };
  const bank = BANKS[state.bank];
  const checkedBonus = bank.items.reduce((sum, item) => sum + (state.checkedItems[`${state.bank}-${item.label}`] ? item.rate : 0), 0);
  const totalBonus = Math.min(checkedBonus, bank.maxBonus);
  const totalRate = 5.0 + totalBonus;

  const toggleItem = (label: string) => {
    const key = `${state.bank}-${label}`;
    setState(prev => ({ ...prev, checkedItems: { ...prev.checkedItems, [key]: !prev.checkedItems[key] } }));
  };

  const medianRatio = () => {
    const median = MEDIAN_2026[state.size];
    return median ? ((state.houseIncome || 0) * 10000 / median * 100) : 0;
  };

  function calculate() {
    const s = state;
    const payM = Math.min((s.pay || 0) * 10000, MIRAE_PAY_CAP);
    const mr = medianRatio();
    const mt = miraeType(s.salary || 0, mr, s.size, s.dual);
    if (mt.type === '이용불가') { setResult(null); return; }

    const plan = calcMiraePlan({
      pay: s.pay, salary: s.salary, size: s.size, houseIncome: s.houseIncome, dual: s.dual, totalRate,
    });
    if (!plan.ok) { setResult(null); return; }

    const rate = plan.rate / 100;
    const cm = plan.contrib / MIRAE_MONTHS;
    const { principal, contrib, interest, total } = plan;
    const ben = interest + contrib;
    const sum = MIRAE_MONTHS * (MIRAE_MONTHS + 1) / 2;
    const rEff = payM > 0 ? ben / (payM * sum / 12) : 0;
    const rTaxAdj = rEff / (1 - NORMAL_TAX_RATE);

    setResult({ total, principal, contrib, interest, rate: totalRate, mt, rTaxAdj });

    // 현재까지 쌓인 금액 계산
    const em = elapsedMonths || 0;
    if (em > 0 && em <= 36) {
      const monthlyData: {m:number;principal:number;contrib:number;interest:number;total:number}[] = [];
      const accPrincipal = payM * em;
      const accContrib = cm * em;
      // 단리 적수: Σ(k=1→em) 납입액 × (연이율/12) × (em - k + 1)
      const accInterestP = rentInterest(payM, rate, em);
      const accInterestC = rentInterest(cm, rate, em);
      const accInterest = accInterestP + accInterestC;

      // 스냅샷: 3개월 간격 + 현재
      const snapshots = [1, 3, 6, 9, 12, 18, 24, 30, 36].filter(m => m <= em);
      if (!snapshots.includes(em)) snapshots.push(em);
      snapshots.sort((a, b) => a - b);

      for (const sm of snapshots) {
        const p2 = payM * sm;
        const c2 = cm * sm;
        const ip2 = rentInterest(payM, rate, sm);
        const ic2 = rentInterest(cm, rate, sm);
        monthlyData.push({ m: sm, principal: p2, contrib: c2, interest: ip2 + ic2, total: p2 + c2 + ip2 + ic2 });
      }

      setCurrentResult({ months: em, principal: accPrincipal, contrib: accContrib, interest: accInterest, total: accPrincipal + accContrib + accInterest, monthlyData });
    } else {
      setCurrentResult(null);
    }

    // 체크된 우대항목 인덱스를 URL에 저장
    const checkedIndices = bank.items.map((item, i) => state.checkedItems[`${state.bank}-${item.label}`] ? i : -1).filter(i => i >= 0);
    setParams(
      {
        size: s.size, houseIncome: s.houseIncome, dual: s.dual, pay: s.pay,
        bank: s.bank, checked: checkedIndices.join(','),
        ...(salarySkippedRef.current ? {} : { salary: s.salary }),
      },
    );
    scrollToResult();
  }

  return (
    <>
      <ProfileBanner
        filledKeys={profileFilled}
        onReset={() => {
          clearProfileKeys(profileFilled);
          setProfileFilled([]);
          setResult(null);
          setCurrentResult(null);
          setElapsedMonths(6);
          setState({
            size: 3, salary: 3000, houseIncome: 400, dual: false,
            pay: 50, bank: 0, checkedItems: {},
          });
        }}
      />
      <Card>
        <SectionTitle num="1">개인 · 가구 정보</SectionTitle>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">가구원 수</label>
          <div className="flex flex-wrap gap-2">
            {[1,2,3,4,5,6].map(n => (
              <button key={n} onClick={() => update('size', n)} className={`flex-1 min-w-[54px] py-2.5 px-2 border-[1.5px] rounded-xl text-sm font-bold cursor-pointer transition-all ${state.size === n ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]' : 'bg-white border-[var(--line)] text-[var(--sub)]'}`}>{n}인</button>
            ))}
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">본인 총급여 (연) <span className="text-xs text-[var(--sub)] font-medium ml-1">{state.salary.toLocaleString()}만원</span></label>
          <div className="flex items-center gap-2.5">
            <input type="number" value={state.salary} onChange={e => update('salary', +e.target.value)} className="flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]" />
            <span className="text-sm font-bold text-[var(--sub)]">만원</span>
          </div>
          <input type="range" min={0} max={8000} step={100} value={state.salary} onChange={e => update('salary', +e.target.value)} className="w-full mt-3.5" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">가구 월 소득 <span className="text-xs text-[var(--sub)] font-medium ml-1">중위소득 대비 {medianRatio().toFixed(0)}%</span></label>
          <div className="flex items-center gap-2.5">
            <input type="number" value={state.houseIncome} onChange={e => update('houseIncome', +e.target.value)} className="flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]" />
            <span className="text-sm font-bold text-[var(--sub)]">만원</span>
          </div>
        </div>
        <div className="mb-0">
          <div className={`flex items-center justify-between gap-3 p-3.5 border-[1.5px] rounded-xl transition-colors ${state.dual ? 'border-[var(--primary)] bg-[var(--primary-weak)]' : 'border-[var(--line)]'}`}>
            <div><div className="text-sm font-bold">맞벌이 가구</div><div className="text-xs text-[var(--sub)] font-medium mt-0.5">2인 가구 우대형 기준 완화</div></div>
            <label className="relative w-12 h-7 cursor-pointer flex-none">
              <input type="checkbox" checked={state.dual} onChange={e => update('dual', e.target.checked)} className="opacity-0 w-0 h-0 absolute" />
              <span className={`absolute inset-0 rounded-full transition-colors ${state.dual ? 'bg-[var(--primary)]' : 'bg-[#D1D6DB]'}`}><span className={`absolute w-[22px] h-[22px] left-[3px] top-[3px] bg-white rounded-full shadow-sm transition-transform ${state.dual ? 'translate-x-5' : ''}`} /></span>
            </label>
          </div>
        </div>
      </Card>

      <Card>
        <SectionTitle num="2">납입 · 은행 선택</SectionTitle>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">월 납입액 <span className="text-xs text-[var(--sub)] font-medium ml-1">{state.pay}만원</span></label>
          <input type="range" min={0} max={50} step={1} value={state.pay} onChange={e => update('pay', +e.target.value)} className="w-full" />
          <div className="text-xs text-[var(--sub)] mt-1">최대 50만원</div>
        </div>
        <div className="mb-0">
          <label className="block text-sm font-bold mb-2">은행 선택</label>
          <div className="grid grid-cols-4 gap-1.5">
            {BANKS.map((b, i) => (
              <button key={i} onClick={() => setState(prev => ({ ...prev, bank: i, checkedItems: {} }))} className={`py-2.5 px-1 rounded-xl text-xs font-bold cursor-pointer border-[1.5px] transition-all ${state.bank === i ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]' : 'bg-white border-[var(--line)] text-[var(--sub)]'}`}>
                {b.name}
                <div className="text-[10px] mt-0.5 font-medium">{b.group === 1 ? '최대 8%' : '최대 7%'}</div>
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* 선택된 은행의 우대금리 체크리스트 */}
      <Card>
        <SectionTitle num="3">{bank.name} 우대금리 선택</SectionTitle>
        <div className="text-xs text-[var(--sub)] mb-1">충족 가능한 우대 조건을 체크하세요 (최대 {bank.maxBonus}%p)</div>
        <div className="text-[10px] text-[var(--primary)] font-semibold mb-3">※ 우대금리는 만기해지 시 충족 여부를 판정하여 일괄 적용됩니다</div>
        <div className="flex flex-col gap-2">
          {bank.items.map(item => {
            const key = `${state.bank}-${item.label}`;
            const checked = !!state.checkedItems[key];
            return (
              <button key={item.label} onClick={() => toggleItem(item.label)} className={`flex items-center gap-3 p-3 border-[1.5px] rounded-xl text-left cursor-pointer transition-all ${checked ? 'border-[var(--primary)] bg-[var(--primary-weak)]' : 'border-[var(--line)] bg-white'}`}>
                <span className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-none text-xs ${checked ? 'border-[var(--primary)] bg-[var(--primary)] text-white' : 'border-[var(--line)]'}`}>{checked ? '✓' : ''}</span>
                <div className="flex-1">
                  <div className="text-sm font-bold">{item.label} <span className="text-[var(--primary)] ml-1">+{item.rate}%p</span></div>
                  <div className="text-xs text-[var(--sub)] mt-0.5">{item.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-3 bg-[var(--primary-weak)] rounded-xl p-3.5 text-center">
          <div className="text-xs text-[var(--primary-dark)] font-bold">적용 금리</div>
          <div className="text-2xl font-extrabold text-[var(--primary-dark)]">연 {totalRate.toFixed(1)}%</div>
          <div className="text-xs text-[var(--sub)] mt-1">기본 5.0% + 우대 {totalBonus.toFixed(1)}%p</div>
        </div>
      </Card>

      {result && (
        <div id="calc-result">
          <div className="text-lg font-extrabold mt-4 mb-3 px-1">미래적금 만기 수령액</div>
          <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--violet)]">
            <span className="inline-flex text-[11px] font-extrabold py-1 px-2.5 rounded-lg mb-2.5 bg-[var(--violet-weak)] text-[var(--violet)]">만기 3년 · {result.mt.label}</span>
            <div className="text-sm text-[var(--sub)] mb-2">{bank.name}은행 · 연 {result.rate.toFixed(1)}%</div>
            <div className="text-[32px] font-extrabold tracking-tight">{won(result.total)}</div>
            <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2.5 text-[13.5px]">
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">납입 원금</span><span className="font-bold">{won(result.principal)}</span></div>
              <div className="flex justify-between text-[var(--violet)]"><span className="font-semibold">정부 기여금 ({result.mt.type})</span><span className="font-bold">{won(result.contrib)}</span></div>
              <div className="flex justify-between text-[var(--green)]"><span className="font-semibold">이자 (비과세)</span><span className="font-bold">{won(result.interest)}</span></div>
            </div>
            <div className="mt-3.5 bg-[var(--violet-weak)] rounded-xl p-3.5">
              <div className="text-xs font-bold text-[var(--violet)]">과세적금 환산 수익률</div>
              <div className="text-[22px] font-extrabold text-[var(--violet)]">연 {(result.rTaxAdj * 100).toFixed(1)}%</div>
              <div className="text-[11px] text-[var(--sub)] mt-1">기여금·비과세 포함, 일반 적금(15.4% 과세) 대비</div>
            </div>
          </div>
        </div>
      )}
      {/* 현재까지 쌓인 금액 */}
      {result && currentResult && (
        <div>
          <div className="text-lg font-extrabold mt-4 mb-3 px-1">📊 지금까지 모은 돈 ({currentResult.months}개월차)</div>
          <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--green)]">
            <div className="mb-3">
              <label className="block text-sm font-bold mb-2">현재 경과 개월 수 <span className="text-xs text-[var(--sub)] font-medium ml-1">{elapsedMonths}개월</span></label>
              <input type="range" min={1} max={36} step={1} value={elapsedMonths} onChange={e => setElapsedMonths(+e.target.value)} className="w-full" />
              <div className="flex justify-between text-[10px] text-[var(--sub)] mt-1">
                <span>1개월</span><span>12개월</span><span>24개월</span><span>36개월</span>
              </div>
            </div>
            <button onClick={calculate} className="w-full py-2.5 mb-3 border-0 rounded-xl bg-[var(--green)] text-white text-sm font-extrabold cursor-pointer transition-all hover:opacity-90 active:scale-[.985]">
              잔액 다시 계산
            </button>
            <div className="text-[32px] font-extrabold tracking-tight text-[var(--green)]">{won(currentResult.total)}</div>
            <div className="mt-3 border-t border-[var(--line)] pt-3 flex flex-col gap-2 text-[13.5px]">
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">납입 원금</span><span className="font-bold">{won(currentResult.principal)}</span></div>
              <div className="flex justify-between text-[var(--violet)]"><span className="font-semibold">정부 기여금</span><span className="font-bold">{won(currentResult.contrib)}</span></div>
              <div className="flex justify-between text-[var(--green)]"><span className="font-semibold">이자 (비과세)</span><span className="font-bold">{won(currentResult.interest)}</span></div>
            </div>
          </div>

          {currentResult.monthlyData.length > 1 && (
            <Card>
              <SectionTitle num="📈">월별 잔액 추이</SectionTitle>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[11.5px] min-w-[320px]">
                  <thead>
                    <tr className="border-b-2 border-[var(--line)]">
                      <th className="py-1.5 text-left text-[var(--sub)] font-bold">개월</th>
                      <th className="py-1.5 text-right text-[var(--sub)] font-bold">원금</th>
                      <th className="py-1.5 text-right text-[var(--sub)] font-bold">기여금</th>
                      <th className="py-1.5 text-right text-[var(--sub)] font-bold">이자</th>
                      <th className="py-1.5 text-right font-bold">합계</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentResult.monthlyData.map(d => (
                      <tr key={d.m} className={`border-b border-[var(--line)] ${d.m === currentResult.months ? 'bg-[var(--green-weak)] font-extrabold' : ''}`}>
                        <td className="py-1.5 font-bold">{d.m}개월</td>
                        <td className="py-1.5 text-right">{won(d.principal)}</td>
                        <td className="py-1.5 text-right text-[var(--violet)]">{won(d.contrib)}</td>
                        <td className="py-1.5 text-right text-[var(--green)]">{won(d.interest)}</td>
                        <td className="py-1.5 text-right font-bold">{won(d.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      )}

      {result && (
        <MiraeExtras
          key={`${state.pay}-${state.salary}-${state.size}-${state.houseIncome}-${state.dual}-${totalRate}`}
          pay={state.pay}
          salary={state.salary}
          size={state.size}
          houseIncome={state.houseIncome}
          dual={state.dual}
          totalRate={totalRate}
          bankName={bank.name}
        />
      )}
      {result && <MissingBenefits route="/savings/mirae" salary={state.salary} pay={state.pay} />}
      {result && <NextStepCards from="/savings/mirae" outputs={{ size: state.size, salary: state.salary, houseIncome: state.houseIncome, pay: state.pay }} />}
      {result && <ShareButtons title="미래적금 수령액" />}

      {!result && <Card className="text-center text-[var(--sub)] text-sm py-8">은행을 선택하고 우대 조건을 체크한 후 계산해 보세요.</Card>}

      {/* 은행별 금리 비교표 */}
      <Card>
        <SectionTitle num="📊">은행별 최대 금리 비교</SectionTitle>
        <table className="w-full border-collapse text-[13px]">
          <thead><tr className="border-b-2 border-[var(--line)]"><th className="py-2 text-left text-xs text-[var(--sub)] font-bold">은행</th><th className="py-2 text-right text-xs text-[var(--sub)] font-bold">그룹</th><th className="py-2 text-right text-xs text-[var(--sub)] font-bold">최대 금리</th></tr></thead>
          <tbody>
            {BANKS.map((b, i) => (
              <tr key={i} className={`border-b border-[var(--line)] ${state.bank === i ? 'bg-[var(--primary-weak)] font-extrabold' : ''}`}>
                <td className="py-2 font-bold">{b.name}</td>
                <td className="py-2 text-right">{b.group}그룹</td>
                <td className="py-2 text-right text-[var(--primary-dark)] font-extrabold">{(5.0 + b.maxBonus).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="text-[11px] text-[var(--sub)] mt-2">1그룹: 최대 우대 3%p (8%), 2그룹: 최대 우대 2%p (7%)</div>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">📖 도약계좌에서 환승한 후기</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">저는 도약계좌에서 미래적금으로 환승했습니다. KB국민은행으로 했고, 도약계좌에서 이미 우대금리 조건을 달성해둔 상태라 환승 결정이 비교적 수월했어요.</p>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">환승을 결심한 이유는 간단합니다. 도약계좌는 5년인데 미래적금은 3년이에요. 같은 정부 지원인데 2년 빨리 끝나고, 기본금리가 5%로 더 높거든요. 물론 도약계좌의 정부 기여금이 더 크긴 하지만, 3년 뒤에 목돈을 한 번 만들고 다시 투자할 수 있다는 게 매력적이었습니다.</p>
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3"><b>은행 선택 팁:</b> 최고 금리에 현혹되지 마세요. 1그룹 은행은 전부 최대 8%인데, 중요한 건 3년 동안 우대 조건을 실제로 채울 수 있느냐입니다. 저는 이미 KB에서 급여이체를 하고 있어서 KB가 편했어요. 주거래 은행으로 가는 게 가장 현실적입니다.</p>
        <p className="text-sm text-[#4E5968] leading-relaxed"><b>주의할 점:</b> 환승할 때 순서가 중요합니다. 미래적금 먼저 개설 → 그 다음 도약계좌 특별중도해지. 도약계좌를 먼저 해지하면 환승 혜택을 못 받아요. 실제로 주변에서 순서를 잘못 해서 낭패 본 사람이 있었습니다.</p>
      </Card>
      {afterResult}
      <Card>
        <h2 className="text-base font-extrabold mb-3">❓ 자주 묻는 질문</h2>
        <div className="flex flex-col gap-4">
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 우대금리를 중간에 못 채우면?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 그 항목만 빠지고 나머지는 유지돼요. 예를 들어 급여이체 우대(1.0%)를 못 채워도 소득우대(0.5%)나 재무상담(0.2%)은 그대로 적용됩니다. 기본금리 5%는 무조건 보장이에요.</div></div>
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 지금도 환승할 수 있나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 아쉽지만 환승 신청은 2026년 6월 22일~7월 3일에 끝났습니다. 한 번뿐인 기회였어요. 지금은 도약계좌와 미래적금을 동시에 가입하는 건 안 됩니다.</div></div>
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 어떤 은행이 제일 나아요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 금리만 보면 1그룹 은행이 전부 최대 8%로 같습니다. 차이는 우대 조건 달성 난이도예요. 급여이체, 카드 실적 등 본인이 이미 하고 있는 조건이 많은 은행을 선택하는 게 정답입니다. 3년이나 유지해야 하니까요.</div></div>
        </div>
      </Card>

      <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
        <div className="bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">은행별 우대금리 조건은 2026년 6월 기준이며, 변경될 수 있습니다. 정확한 조건은 해당 은행에서 확인하세요.</div>
      </footer>

      <CtaButton label="만기 수령액 계산하기" onClick={calculate} />
    </>
  );
}

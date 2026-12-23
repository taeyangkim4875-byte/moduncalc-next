'use client';

/**
 * 홈 인터랙티브 대시보드.
 *
 * 홈이 링크 목록이면 방문자는 "무엇을 눌러야 하지"를 먼저 고민한다. 여기서는
 * 내 조건(연봉·나이·대출·전세·몸무게)을 슬라이더로 만지면 월 실수령액·DSR·
 * 청년 혜택·건강 지표가 그 자리에서 바뀌게 해, 계산기를 고르지 않고도
 * 자기 숫자를 먼저 보게 한다.
 *
 * 숫자는 전부 src/utils/homeDashboard.ts 의 순수 함수가 낸다 — 개별 계산기와
 * 같은 함수(netPay, calcLoan)를 쓰므로 /salary, /loan/dsr 과 값이 어긋나지 않는다.
 * 값을 바꾸면 modun_profile 에 저장돼 다른 계산기에서도 이어진다.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import NumberField from './NumberField';
import OptionChips from './OptionChips';
import { getProfileValues, saveProfile, clearProfileKeys, profileLabels } from '@/utils/profile';
import { getHistory, historyHref, HISTORY_EVENT, type HistoryEntry } from '@/utils/calcHistory';
import { getCalc } from '@/data/calculators';
import { won, fmtSalary } from '@/utils/format';
import { trackCalcComplete } from '@/utils/analytics';
import {
  HOME_DEFAULTS,
  HOME_LOAN_TERM,
  salarySummary,
  loanSummary,
  youthBenefits,
  jeonseBurden,
  bmiSummary,
  waterIntake,
  bmrSummary,
  summaryLine,
  type HomeConditions,
  type Gender,
} from '@/utils/homeDashboard';

type TabKey = 'salary' | 'age' | 'loan' | 'jeonse' | 'health';

/** 대시보드 입력 → modun_profile 키. 연동하지 않는 항목(대출기간·성별)은 null. */
const PROFILE_KEY: Record<keyof HomeConditions, string | null> = {
  salary: 'salary',
  age: 'age',
  dependents: 'dependents',
  loanAmount: 'amount',
  loanRate: 'rate',
  loanTerm: null,
  jeonse: 'jeonse',
  height: 'height',
  weight: 'weight',
  gender: null,
};

const shortMoney = (man: number): string =>
  man >= 10000 ? `${(man / 10000).toFixed(1)}억` : `${Math.round(man).toLocaleString('ko-KR')}만`;

const DSR_COLOR: Record<string, string> = {
  safe: '#00C271',
  caution: '#F59E0B',
  over: '#E5484D',
};

/* ── DSR 반원 게이지 (순수 SVG) ─────────────────────────── */
const G_CX = 100;
const G_CY = 92;
const G_R = 76;

function polar(fraction: number, radius = G_R) {
  const f = Math.min(Math.max(fraction, 0), 1);
  const angle = Math.PI * (1 + f);
  return { x: G_CX + radius * Math.cos(angle), y: G_CY + radius * Math.sin(angle) };
}

function arcPath(from: number, to: number) {
  const a = polar(from);
  const b = polar(to);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${G_R} ${G_R} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
}

function DsrGauge({ dsr, color }: { dsr: number; color: string }) {
  const value = Math.min(Math.max(dsr, 0), 100) / 100;
  const marker = polar(value);
  const tick40 = polar(0.4, G_R + 7);
  const tick50 = polar(0.5, G_R + 7);
  return (
    <div className="mx-auto w-full max-w-[190px]">
      <svg viewBox="0 0 200 100" className="h-auto w-full" role="img" aria-label={`DSR ${dsr.toFixed(1)}%`}>
        <path d={arcPath(0, 1)} fill="none" stroke="#EDF0F3" strokeWidth="12" strokeLinecap="round" />
        {value > 0.002 && (
          <path d={arcPath(0, value)} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" />
        )}
        {/* 40%·50% 규제선 — 이 선을 넘으면 색이 바뀐다 */}
        <line x1={polar(0.4).x} y1={polar(0.4).y} x2={tick40.x} y2={tick40.y} stroke="#191F28" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
        <line x1={polar(0.5).x} y1={polar(0.5).y} x2={tick50.x} y2={tick50.y} stroke="#191F28" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
        <circle cx={marker.x} cy={marker.y} r="6.5" fill="#fff" stroke={color} strokeWidth="3" />
      </svg>
      <div className="-mt-1 flex justify-between text-[9.5px] font-bold text-[var(--sub)]">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}

/* ── BMI 구간 막대 (순수 SVG) ───────────────────────────── */
const BMI_MIN = 15;
const BMI_MAX = 35;
const BMI_ZONE = [
  { upTo: 18.5, color: '#3182F6' },
  { upTo: 23, color: '#00C271' },
  { upTo: 25, color: '#F59E0B' },
  { upTo: 30, color: '#E5484D' },
  { upTo: 35, color: '#C62828' },
];

function BmiBar({ bmi, color }: { bmi: number; color: string }) {
  const W = 200;
  const pos = Math.min(Math.max((bmi - BMI_MIN) / (BMI_MAX - BMI_MIN), 0), 1) * W;
  const bounds = [BMI_MIN, ...BMI_ZONE.map(z => z.upTo)];
  const zones = BMI_ZONE.map((z, i) => {
    const lo = bounds[i];
    const x = ((lo - BMI_MIN) / (BMI_MAX - BMI_MIN)) * W;
    const w = ((z.upTo - lo) / (BMI_MAX - BMI_MIN)) * W;
    return { x, w, color: z.color };
  });
  return (
    <svg viewBox="0 0 200 16" className="h-4 w-full" role="img" aria-label={`BMI ${bmi.toFixed(1)}`}>
      {zones.map((z, i) => (
        <rect key={i} x={z.x} y="4" width={Math.max(z.w - 1, 0)} height="8" rx="2" fill={z.color} opacity="0.85" />
      ))}
      <rect x={Math.max(Math.min(pos - 1.5, 197), 0)} y="1" width="3" height="14" rx="1.5" fill="#fff" stroke={color} strokeWidth="1.2" />
    </svg>
  );
}

export default function HomeDashboard() {
  const [c, setC] = useState<HomeConditions>(HOME_DEFAULTS);
  const [tab, setTab] = useState<TabKey>('salary');
  const [example, setExample] = useState(true);
  const [saved, setSaved] = useState(false);
  const [toast, setToast] = useState('');
  const [recent, setRecent] = useState<HistoryEntry[]>([]);
  /** 지금 화면에 불러온(또는 저장된) 내 조건의 profile 키 — 초기화 안내·버튼에 쓴다. */
  const [loadedKeys, setLoadedKeys] = useState<string[]>([]);
  /** 사용자가 이번 방문에서 실제로 바꾼 항목. 이 항목만 저장한다. */
  const dirty = useRef<Set<keyof HomeConditions>>(new Set());
  const panelRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* 첫 렌더는 항상 예시 값으로 그린다(서버 프리렌더와 같아야 hydration 이 맞는다).
     저장된 조건은 마운트 뒤에 읽어 덮어쓴다 — 계산기에서 저장한 값이 있으면
     홈에 들어오자마자 내 숫자가 보인다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const profile = getProfileValues();
    const read = (key: string): number | undefined => {
      const entry = profile[key];
      if (!entry) return undefined;
      const n = Number(entry.value);
      return Number.isFinite(n) ? n : undefined;
    };
    const salary = read('salary');
    const age = read('age');
    const dependents = read('dependents');
    const amount = read('amount');
    const rate = read('rate');
    const jeonse = read('jeonse');
    const height = read('height');
    const weight = read('weight');

    const patch: Partial<HomeConditions> = {};
    const loaded: string[] = [];
    if (salary !== undefined) { patch.salary = Math.min(Math.max(salary, 0), 50000); loaded.push('salary'); }
    if (age !== undefined) { patch.age = Math.min(Math.max(age, 15), 80); loaded.push('age'); }
    if (dependents !== undefined) { patch.dependents = Math.min(Math.max(dependents, 1), 10); loaded.push('dependents'); }
    if (amount !== undefined) { patch.loanAmount = Math.min(Math.max(amount, 0), 100000); loaded.push('amount'); }
    if (rate !== undefined) { patch.loanRate = Math.min(Math.max(rate, 0), 30); loaded.push('rate'); }
    if (jeonse !== undefined) { patch.jeonse = Math.min(Math.max(jeonse, 0), 500000); loaded.push('jeonse'); }
    if (height !== undefined) { patch.height = Math.min(Math.max(height, 130), 210); loaded.push('height'); }
    if (weight !== undefined) { patch.weight = Math.min(Math.max(weight, 30), 150); loaded.push('weight'); }

    if (loaded.length > 0) {
      setC(prev => ({ ...prev, ...patch }));
      setExample(false);
      setLoadedKeys(loaded);
    }

    setRecent(getHistory().slice(0, 3));
    const onHistory = () => setRecent(getHistory().slice(0, 3));
    window.addEventListener(HISTORY_EVENT, onHistory);
    return () => window.removeEventListener(HISTORY_EVENT, onHistory);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  /* 바꾼 항목만 저장한다 — 예전에는 무엇 하나만 만져도 예시 기본값(대출 2억·전세 1.2억·키 175 등)까지
     통째로 modun_profile 에 써서, 계산기에서 쓰던 내 조건을 예시 값으로 덮어썼다. */
  useEffect(() => {
    if (dirty.current.size === 0) return;
    const timer = setTimeout(() => {
      const payload: Record<string, number> = {};
      const keys: string[] = [];
      for (const field of Array.from(dirty.current)) {
        const profileKey = PROFILE_KEY[field];
        const v = c[field];
        if (profileKey && typeof v === 'number' && Number.isFinite(v)) {
          payload[profileKey] = v;
          keys.push(profileKey);
        }
      }
      dirty.current.clear();
      if (keys.length === 0) return;
      saveProfile(payload, 'home-dashboard');
      setSaved(true);
      setLoadedKeys(prev => Array.from(new Set([...prev, ...keys])));
      trackCalcComplete('home-dashboard', summaryLine(c), 'manual');
    }, 500);
    return () => clearTimeout(timer);
  }, [c]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const update = useCallback((patch: Partial<HomeConditions>) => {
    for (const key of Object.keys(patch) as (keyof HomeConditions)[]) dirty.current.add(key);
    setExample(false);
    setC(prev => ({ ...prev, ...patch }));
  }, []);

  /** 이 화면에 불러온 저장 조건을 지우고 예시 값으로 되돌린다. */
  const resetMine = () => {
    if (loadedKeys.length > 0) clearProfileKeys(loadedKeys);
    dirty.current.clear();
    setC(HOME_DEFAULTS);
    setExample(true);
    setSaved(false);
    setLoadedKeys([]);
  };

  const salary = salarySummary(c.salary, c.dependents);
  const loan = loanSummary(c.salary, c.loanAmount, c.loanRate, c.loanTerm);
  const benefits = youthBenefits(c.age, c.salary);
  const burden = jeonseBurden(c.jeonse, c.salary);
  const bmi = bmiSummary(c.height, c.weight);
  const water = waterIntake(c.weight);
  const bmr = bmrSummary(c.gender, c.age, c.height, c.weight);
  const dsrColor = DSR_COLOR[loan.level];

  const tabs = [
    { key: 'salary' as TabKey, label: '연봉', value: `${fmtSalary(c.salary)}원` },
    { key: 'age' as TabKey, label: '나이·가족', value: `${c.age}세·${c.dependents}인` },
    { key: 'loan' as TabKey, label: '대출', value: shortMoney(c.loanAmount) },
    { key: 'jeonse' as TabKey, label: '전세', value: shortMoney(c.jeonse) },
    { key: 'health' as TabKey, label: '건강', value: `${Math.round(c.height)}·${Math.round(c.weight)}` },
  ];

  const copySummary = async () => {
    const text = summaryLine(c);
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch {
        ok = false;
      }
    }
    setToast(ok ? '결과 한 줄을 복사했어요' : '복사가 막혀 있어요. 길게 눌러 선택해 주세요');
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  };

  const startEditing = () => {
    setTab('salary');
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      className="mb-5 rounded-[22px] border border-[var(--line)] bg-white p-4 shadow-[var(--shadow)] sm:p-5"
      aria-label="내 조건 대시보드"
    >
      <div className="mb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <h2 className="text-[15px] font-extrabold tracking-tight">내 조건 대시보드</h2>
          <span className="rounded-full bg-[var(--primary-weak)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--primary-dark)]">
            실시간
          </span>
        </div>
        <p className="mt-1 text-[12px] leading-snug text-[var(--sub)]">
          값을 만지면 월 실수령액·DSR·청년 혜택·건강 지표가 바로 바뀝니다.
        </p>
        {example ? (
          <div className="mt-1.5">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] font-semibold text-[var(--sub)]">
              <span className="rounded-full bg-[#FFF4E5] px-2 py-0.5 text-[10.5px] font-extrabold text-[#B26B00]">예시 값</span>
              <span>예시 값으로 미리보기 중</span>
              <button
                type="button"
                onClick={startEditing}
                className="cursor-pointer border-0 bg-transparent p-0 text-[11px] font-extrabold text-[var(--primary)] underline underline-offset-2"
              >
                내 값으로 바꾸기
              </button>
            </div>
            <p className="mt-1 mb-0 text-[10.5px] leading-snug text-[var(--sub)]">
              다른 계산기에서 입력한 연봉·나이·대출·전세·키·몸무게는 여기와 다음 계산기에 자동으로 이어집니다.
            </p>
          </div>
        ) : (
          <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] font-semibold text-[var(--primary-dark)]">
            <span>
              {saved
                ? '내 조건을 저장했어요 · 다른 계산기에도 이어집니다'
                : loadedKeys.length > 0
                  ? `${profileLabels(loadedKeys)} 불러옴 · 바꾸면 자동 저장돼요`
                  : '내 조건으로 계산 중 · 바꾸면 자동 저장돼요'}
            </span>
            {(loadedKeys.length > 0 || saved) && (
              <button
                type="button"
                onClick={resetMine}
                title="이 화면에 불러온 저장 조건을 지우고 예시 값으로 되돌립니다"
                className="cursor-pointer rounded-full border border-[var(--line)] bg-white px-2 py-0.5 text-[10.5px] font-extrabold text-[var(--sub)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary-dark)]"
              >
                초기화
              </button>
            )}
          </div>
        )}
      </div>

      {/* 조건 탭 — 지금 값이 탭 이름 밑에 같이 보여서, 만지지 않아도 내 조건이 읽힌다 */}
      <div className="grid grid-cols-5 gap-1" role="tablist" aria-label="조건 선택">
        {tabs.map(t => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.key)}
              className={`min-w-0 cursor-pointer rounded-xl border-[1.5px] px-1 py-1.5 text-center transition-colors ${
                active
                  ? 'border-[var(--primary)] bg-[var(--primary-weak)]'
                  : 'border-[var(--line)] bg-white hover:border-[var(--primary)]'
              }`}
            >
              <span className={`block truncate text-[11px] font-extrabold ${active ? 'text-[var(--primary-dark)]' : 'text-[var(--sub)]'}`}>
                {t.label}
              </span>
              <span className={`block truncate text-[10px] font-bold tabular-nums ${active ? 'text-[var(--primary-dark)]' : 'text-[var(--sub)]'}`}>
                {t.value}
              </span>
            </button>
          );
        })}
      </div>

      <div ref={panelRef} className="mt-2 rounded-2xl bg-[var(--bg)] p-3">
        {tab === 'salary' && (
          <NumberField
            label="연봉 (세전)"
            unit="만원"
            thousand
            value={c.salary}
            onChange={v => update({ salary: v })}
            min={0}
            max={30000}
            presets={[3000, 4000, 5000, 6000].map(v => ({ label: v.toLocaleString('ko-KR'), value: v }))}
            slider={{ min: 2000, max: 15000, step: 100, minLabel: '2,000만', maxLabel: '1.5억' }}
            note="비과세 식대 월 20만원을 반영했어요. 부양가족은 '나이' 탭에서 바꿉니다."
          />
        )}

        {tab === 'age' && (
          <div className="flex flex-col gap-3">
            <NumberField
              label="나이 (만)"
              unit="세"
              value={c.age}
              onChange={v => update({ age: v })}
              min={15}
              max={80}
              presets={[25, 30, 35, 40].map(v => ({ label: `${v}세`, value: v }))}
              slider={{ min: 19, max: 59, step: 1, minLabel: '19세', maxLabel: '59세' }}
            />
            <OptionChips<string>
              label="부양가족 수 (본인 포함)"
              columns={5}
              value={String(c.dependents)}
              onChange={v => update({ dependents: Number(v) })}
              options={[1, 2, 3, 4, 5].map(n => ({ value: String(n), label: n === 5 ? '5인+' : `${n}인` }))}
            />
          </div>
        )}

        {tab === 'loan' && (
          <div className="flex flex-col gap-3">
            <NumberField
              label="주담대 잔액"
              unit="만원"
              thousand
              value={c.loanAmount}
              onChange={v => update({ loanAmount: v })}
              min={0}
              max={100000}
              presets={[
                { label: '1억', value: 10000 },
                { label: '2억', value: 20000 },
                { label: '3억', value: 30000 },
                { label: '5억', value: 50000 },
              ]}
              slider={{ min: 0, max: 80000, step: 500, minLabel: '0', maxLabel: '8억' }}
            />
            <NumberField
              label="금리"
              unit="%"
              decimals={1}
              value={c.loanRate}
              onChange={v => update({ loanRate: v })}
              min={0}
              max={15}
              presets={[3.5, 4.2, 5.0].map(v => ({ label: `${v}%`, value: v }))}
              slider={{ min: 1, max: 10, step: 0.1, minLabel: '1%', maxLabel: '10%' }}
              note={`DSR은 ${HOME_LOAN_TERM}년 원리금균등 상환 기준이에요.`}
            />
          </div>
        )}

        {tab === 'jeonse' && (
          <NumberField
            label="전세보증금"
            unit="만원"
            thousand
            value={c.jeonse}
            onChange={v => update({ jeonse: v })}
            min={0}
            max={100000}
            presets={[
              { label: '5,000', value: 5000 },
              { label: '1억', value: 10000 },
              { label: '2억', value: 20000 },
              { label: '3억', value: 30000 },
            ]}
            slider={{ min: 0, max: 50000, step: 500, minLabel: '0', maxLabel: '5억' }}
            note="연봉 대비 몇 배인지로 주거비 부담을 보여 드려요."
          />
        )}

        {tab === 'health' && (
          <div className="flex flex-col gap-3">
            <NumberField
              label="키"
              unit="cm"
              value={c.height}
              onChange={v => update({ height: v })}
              min={130}
              max={210}
              presets={[160, 170, 180].map(v => ({ label: String(v), value: v }))}
              slider={{ min: 140, max: 200, step: 1, minLabel: '140cm', maxLabel: '200cm' }}
            />
            <NumberField
              label="몸무게"
              unit="kg"
              decimals={1}
              value={c.weight}
              onChange={v => update({ weight: v })}
              min={30}
              max={150}
              presets={[55, 65, 75, 85].map(v => ({ label: String(v), value: v }))}
              slider={{ min: 35, max: 130, step: 1, minLabel: '35kg', maxLabel: '130kg' }}
            />
            <OptionChips<Gender>
              label="성별 (기초대사량 계산에 사용)"
              columns={2}
              value={c.gender}
              onChange={v => update({ gender: v })}
              options={[
                { value: 'male', label: '남성' },
                { value: 'female', label: '여성' },
              ]}
            />
          </div>
        )}
      </div>

      {/* 4개 카드 */}
      <div className="mt-3 columns-1 gap-2 sm:columns-2">
        {/* 1. 월 실수령액 */}
        <div className="mb-2 min-w-0 break-inside-avoid rounded-2xl border border-[var(--line)] p-3">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-1 text-[12px] font-bold text-[var(--sub)]">
              <span aria-hidden>💰</span>
              <span className="truncate">월 실수령액</span>
            </span>
            <Link href={`/salary?salary=${c.salary}&age=${c.age}&dependents=${c.dependents}`} className="flex-none text-[11px] font-extrabold text-[var(--primary)] no-underline">
              계산기 →
            </Link>
          </div>
          <div className="text-[24px] font-extrabold leading-tight tracking-tight tabular-nums text-[var(--ink)]">
            {won(salary.netMonth)}
          </div>
          <div className="mt-0.5 text-[11px] font-semibold text-[var(--sub)]">
            실효 공제율 {salary.effectiveRate.toFixed(1)}% · 세전 월 {won(salary.grossMonth)}
          </div>

          <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg)]">
            <span style={{ width: `${salary.netShare}%` }} className="bg-[var(--primary)]" />
            <span style={{ width: `${salary.insuranceShare}%` }} className="bg-[var(--green)]" />
            <span style={{ width: `${salary.taxShare}%` }} className="bg-[#F59E0B]" />
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] font-semibold text-[var(--sub)]">
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
              실수령 {salary.netShare.toFixed(0)}%
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--green)]" />
              4대보험 {salary.insuranceShare.toFixed(0)}%
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
              세금 {salary.taxShare.toFixed(0)}%
            </span>
          </div>
        </div>

        {/* 2. 대출 DSR */}
        <div className="mb-2 min-w-0 break-inside-avoid rounded-2xl border border-[var(--line)] p-3">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-1 text-[12px] font-bold text-[var(--sub)]">
              <span aria-hidden>🏦</span>
              <span className="truncate">대출 DSR</span>
            </span>
            <Link href={`/loan/dsr?income=${c.salary}&existing=0&amount=${c.loanAmount}&rate=${c.loanRate}&term=${HOME_LOAN_TERM}`} className="flex-none text-[11px] font-extrabold text-[var(--primary)] no-underline">
              계산기 →
            </Link>
          </div>

          <DsrGauge dsr={loan.dsr} color={dsrColor} />

          <div className="mt-1 flex flex-wrap items-baseline justify-center gap-x-1.5">
            <span className="text-[26px] font-extrabold leading-none tracking-tight tabular-nums" style={{ color: dsrColor }}>
              {loan.dsr.toFixed(1)}%
            </span>
            <span className="text-[11px] font-extrabold" style={{ color: dsrColor }}>
              {loan.level === 'safe' ? 'DSR 40% 이내' : loan.level === 'caution' ? 'DSR 40% 초과' : 'DSR 50% 초과'}
            </span>
          </div>
          <div className="mt-1 text-center text-[10.5px] font-semibold leading-snug text-[var(--sub)]">
            월 {won(loan.monthly)} · {HOME_LOAN_TERM}년 원리금균등
          </div>

          <div className="mt-2 rounded-xl bg-[var(--bg)] px-2.5 py-1.5 text-[10.5px] font-semibold leading-snug text-[var(--sub)]">
            DSR 40% 한도 {shortMoney(Math.round(loan.maxLoan40 / 10000))}
            <span className="mx-1 text-[var(--line)]">|</span>
            {loan.headroom >= 0
              ? `지금 대출보다 ${shortMoney(Math.round(loan.headroom / 10000))} 여유`
              : `한도보다 ${shortMoney(Math.round(Math.abs(loan.headroom) / 10000))} 초과`}
          </div>
          <div className="mt-1.5 flex gap-2 text-[10.5px] font-bold">
            <Link href={`/loan/dsr?income=${c.salary}&existing=0&amount=${c.loanAmount}&rate=${c.loanRate}&term=${HOME_LOAN_TERM}`} className="text-[var(--primary)] no-underline">DSR 상세</Link>
            <Link href={`/loan?amount=${c.loanAmount}&rate=${c.loanRate}&term=${HOME_LOAN_TERM}`} className="text-[var(--primary)] no-underline">이자 계산</Link>
          </div>
        </div>

        {/* 3. 청년·주거 혜택 */}
        <div className="mb-2 min-w-0 break-inside-avoid rounded-2xl border border-[var(--line)] p-3">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-1 text-[12px] font-bold text-[var(--sub)]">
              <span aria-hidden>🎁</span>
              <span className="truncate">청년·주거 혜택</span>
            </span>
            <a
              href="https://youth.moduncalc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-none text-[11px] font-extrabold text-[var(--primary)] no-underline"
            >
              지원금 →
            </a>
          </div>
          <ul className="flex flex-col gap-1.5 p-0">
            {benefits.map(b => (
              <li key={b.key} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--bg)] px-2.5 py-1.5">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12px] font-bold text-[var(--ink)]">{b.label}</span>
                  <span className="block text-[10px] font-semibold leading-snug text-[var(--sub)]">{b.detail}</span>
                </span>
                <span
                  className={`flex-none rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    b.eligible ? 'bg-[var(--green-weak)] text-[#00995A]' : 'bg-[#F2F4F6] text-[var(--sub)]'
                  }`}
                >
                  {b.eligible ? '가능' : '조건 밖'}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-1.5 text-[10.5px] font-semibold leading-snug text-[var(--sub)]">
            전세 {shortMoney(c.jeonse)}
            {burden > 0 ? ` = 연봉의 ${burden.toFixed(1)}배` : ''}
          </div>
          <div className="mt-1 flex flex-wrap gap-2 text-[10.5px] font-bold">
            <Link href="/savings/doyak" className="text-[var(--primary)] no-underline">도약계좌</Link>
            <Link href="/savings/mirae" className="text-[var(--primary)] no-underline">미래적금</Link>
            <Link href="/realestate/convert" className="text-[var(--primary)] no-underline">전월세 전환</Link>
          </div>
        </div>

        {/* 4. 건강 지표 */}
        <div className="mb-2 min-w-0 break-inside-avoid rounded-2xl border border-[var(--line)] p-3">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-1 text-[12px] font-bold text-[var(--sub)]">
              <span aria-hidden>💪</span>
              <span className="truncate">건강 지표</span>
            </span>
            <Link href={`/health/bmi?height=${c.height}&weight=${c.weight}`} className="flex-none text-[11px] font-extrabold text-[var(--primary)] no-underline">
              계산기 →
            </Link>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-[24px] font-extrabold leading-none tracking-tight tabular-nums" style={{ color: bmi.color }}>
              {bmi.bmi.toFixed(1)}
            </span>
            <span className="text-[12px] font-extrabold" style={{ color: bmi.color }}>{bmi.category}</span>
          </div>
          <div className="mt-2">
            <BmiBar bmi={bmi.bmi} color={bmi.color} />
            <div className="mt-0.5 flex justify-between text-[9.5px] font-semibold text-[var(--sub)]">
              <span>18.5 미만 저체중</span>
              <span>23 이상 과체중</span>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <div className="min-w-0 rounded-xl bg-[var(--bg)] px-2 py-1.5 text-center">
              <div className="truncate text-[13px] font-extrabold tabular-nums text-[var(--ink)]">
                {(water.ml / 1000).toFixed(1)}L
              </div>
              <div className="truncate text-[9.5px] font-bold text-[var(--sub)]">하루 물 · {water.cups}컵</div>
            </div>
            <div className="min-w-0 rounded-xl bg-[var(--bg)] px-2 py-1.5 text-center">
              <div className="truncate text-[13px] font-extrabold tabular-nums text-[var(--ink)]">
                {bmr.bmr.toLocaleString('ko-KR')}
              </div>
              <div className="truncate text-[9.5px] font-bold text-[var(--sub)]">기초대사량 kcal</div>
            </div>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-2 text-[10.5px] font-bold">
            <Link href={`/health/bmi?height=${c.height}&weight=${c.weight}`} className="text-[var(--primary)] no-underline">BMI</Link>
            <Link href="/health/water" className="text-[var(--primary)] no-underline">물 섭취량</Link>
            <Link href={`/health/bmr?gender=${c.gender}&age=${c.age}&height=${c.height}&weight=${c.weight}`} className="text-[var(--primary)] no-underline">기초대사량</Link>
          </div>
        </div>
      </div>

      {/* 요약 복사 + 최근 계산 이어하기 */}
      <div className="mt-3 border-t border-[var(--line)] pt-3">
        <button
          type="button"
          onClick={copySummary}
          className="min-h-[42px] w-full cursor-pointer rounded-xl border-[1.5px] border-[var(--primary)] bg-[var(--primary-weak)] px-3 text-[12.5px] font-extrabold text-[var(--primary-dark)] transition-colors hover:bg-white"
        >
          📋 내 조건 결과 한 줄 복사
        </button>

        {recent.length > 0 && (
          <div className="mt-2">
            <div className="mb-1 text-[10.5px] font-bold text-[var(--sub)]">최근 계산 이어하기</div>
            <div className="flex flex-col gap-1">
              {recent.map(entry => (
                <Link
                  key={`${entry.calcId}-${entry.timestamp}`}
                  href={historyHref(entry)}
                  className="flex min-w-0 items-center justify-between gap-2 rounded-xl bg-[var(--bg)] px-2.5 py-1.5 no-underline transition-colors hover:bg-[var(--primary-weak)]"
                >
                  <span className="min-w-0 truncate text-[11.5px] font-bold text-[var(--ink)]">
                    {getCalc(entry.calcId)?.title ?? entry.calcId}
                  </span>
                  <span className="min-w-0 shrink truncate text-[10.5px] font-semibold text-[var(--sub)]">
                    {entry.primaryOutput}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <p className="mt-2 mb-0 text-[10px] leading-snug text-[var(--sub)]">
          값은 이 브라우저에만 저장되고 서버로 보내지 않아요. 다른 계산기에서 입력한 조건도 여기로 자동 연동됩니다. 2026년 요율·세법 기준.
        </p>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 z-[300] -translate-x-1/2 rounded-full bg-[var(--ink)] px-4 py-2.5 text-[12px] font-bold text-white shadow-[0_8px_24px_rgba(0,0,0,.18)]"
        >
          {toast}
        </div>
      )}
    </section>
  );
}

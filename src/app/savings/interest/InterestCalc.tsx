'use client';
import { useEffect, useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultRow from '@/components/ResultRow';
import { won } from '@/utils/format';
import ResultShare from '@/components/ResultShare';
import RealityLine from '@/components/RealityLine';
import { getParams, readNum, setUrlParam } from '@/utils/params';
import { saveHistory } from '@/utils/calcHistory';

type Kind = 'savings' | 'deposit';
type TaxType = 'normal' | 'free' | 'prefer';

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

export default function InterestCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const [type,setType]=useState<Kind>('savings');
  const [principal,setPrincipal]=useState(100);
  const [rate,setRate]=useState(3.5);
  const [months,setMonths]=useState(12);
  const [taxType,setTaxType]=useState<TaxType>('normal');
  // 사용자가 직접 건드리기 전에는 주소·기록을 남기지 않는다(처음 열었을 때의 기본값 저장 방지).
  const [dirty, setDirty] = useState(false);

  /* 주소로 들어온 값 복원 — 공유 링크를 열면 같은 조건으로 다시 계산된다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const p = getParams();
    if (!Object.keys(p).length) return;
    if (p.type === 'savings' || p.type === 'deposit') setType(p.type);
    if (p.taxType === 'normal' || p.taxType === 'free' || p.taxType === 'prefer') setTaxType(p.taxType);
    const principalParam = readNum(p.principal);
    if (principalParam !== undefined) setPrincipal(clamp(principalParam, 0, 1000));
    const rateParam = readNum(p.rate);
    if (rateParam !== undefined) setRate(clamp(rateParam, 0, 20));
    const monthsParam = readNum(p.months);
    if (monthsParam !== undefined) setMonths(clamp(monthsParam, 1, 60));
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const taxRate = taxType==='normal'?0.154:taxType==='prefer'?0.095:0;

  const calc = () => {
    const p=(principal||0)*10000;
    let interest:number, totalPrincipal:number;
    if(type==='savings'){
      totalPrincipal=p*months;
      interest=p*((rate||0)/100/12)*(months*(months+1)/2);
    }else{
      totalPrincipal=p;
      interest=p*((rate||0)/100)*(months/12);
    }
    const tax=Math.floor(interest*taxRate);
    const afterTaxInterest=Math.floor(interest-tax);
    const total=totalPrincipal+afterTaxInterest;
    return {total,interest:Math.floor(interest),tax,afterTaxInterest,totalPrincipal};
  };

  const r=calc();

  /* 조건이 바뀔 때마다 주소를 맞춰 두면 결과 링크가 그대로 재현된다. */
  function pickType(next: Kind) {
    setDirty(true); setType(next); setUrlParam('type', next);
  }
  function pickTax(next: TaxType) {
    setDirty(true); setTaxType(next); setUrlParam('taxType', next);
  }

  /* 90초 안의 같은 계산은 기록 한 건으로 합쳐진다(calcHistory). */
  useEffect(() => {
    if (!dirty) return;
    const timer = setTimeout(() => {
      saveHistory('/savings/interest', { type, principal, rate, months, taxType }, `만기 ${won(r.total)}`);
    }, 1200);
    return () => clearTimeout(timer);
  }, [dirty, type, principal, rate, months, taxType, r.total]);


  return(<>
    <Card><SectionTitle num="1">거래 정보</SectionTitle>
      <OptionChips<Kind>
        className="mb-4"
        label="거래유형"
        columns={2}
        value={type}
        onChange={pickType}
        options={[{ label: '적금 (매달 납입)', value: 'savings' }, { label: '예금 (목돈 예치)', value: 'deposit' }]}
      />
      <NumberField
        className="mb-4"
        label={type==='savings'?'월 납입액':'원금'}
        unit="만원"
        value={principal}
        thousand
        min={0}
        max={1000}
        presets={[
          { label: '10만', value: 10 },
          { label: '30만', value: 30 },
          { label: '50만', value: 50 },
          { label: '100만', value: 100 },
        ]}
        onChange={v=>{ setDirty(true); setPrincipal(v); setUrlParam('principal', v); }}
        slider={{ min: 0, max: 1000, step: 10, minLabel: '0', maxLabel: '1,000만' }}
      />
      <NumberField
        className="mb-4"
        label="연 이자율"
        unit="%"
        value={rate}
        decimals={2}
        min={0}
        max={10}
        presets={[
          { label: '2.5%', value: 2.5 },
          { label: '3%', value: 3 },
          { label: '3.5%', value: 3.5 },
          { label: '4%', value: 4 },
        ]}
        onChange={v=>{ setDirty(true); setRate(v); setUrlParam('rate', v); }}
      />
      <OptionChips<string>
        className="mb-4"
        label="가입 기간"
        columns={4}
        value={String(months)}
        onChange={v=>{ const m=Number(v); setDirty(true); setMonths(m); setUrlParam('months', m); }}
        options={[
          { label: '6개월', value: '6' },
          { label: '12개월', value: '12' },
          { label: '24개월', value: '24' },
          { label: '36개월', value: '36' },
        ]}
      />
      <OptionChips<TaxType>
        className="mb-0"
        label="이자과세"
        columns={3}
        value={taxType}
        onChange={pickTax}
        options={[
          { label: '일반 15.4%', value: 'normal' },
          { label: '비과세', value: 'free' },
          { label: '세금우대 9.5%', value: 'prefer' },
        ]}
      />
    </Card>

    <div className="text-lg font-extrabold mt-4 mb-3 px-1">만기 수령액</div>
    <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
      <div className="text-center py-2">
        <div className="text-sm font-bold text-[var(--sub)]">세후 만기 수령액</div>
        <div className="text-[38px] font-extrabold text-[var(--primary-dark)] tracking-tight">{won(r.total)}</div>
      </div>
      <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2.5 text-[13.5px]">
        <ResultRow label={`원금 합계 (${type==='savings'?`${months}개월 납입`:'한 번 예치'})`} value={won(r.totalPrincipal)} bold />
        <ResultRow label="세전 이자" value={won(r.interest)} bold />
        <ResultRow label={`이자 과세 (${taxType==='normal'?'15.4%':taxType==='prefer'?'9.5%':'0%'})`} value={`-${won(r.tax)}`} color="var(--red)" bold />
        <ResultRow label="세후 이자" value={won(r.afterTaxInterest)} color="var(--primary-dark)" bold />
        <ResultRow label="월 평균 이자" value={won(Math.round(r.afterTaxInterest/Math.max(months,1)))} bold bg />
      </div>
      <RealityLine amount={r.afterTaxInterest} label="세후 이자" />
      <ResultShare
        title="적금·예금 이자"
        summary={`${type==='savings'?'적금': '예금'} ${principal.toLocaleString()}만원 · 연 ${rate}% · ${months}개월 → 만기 ${won(r.total)}`}
      />
    </div>

    {afterResult}
    <Card>
      <h2 className="text-base font-extrabold mb-2">이 계산기는요</h2>
      <p className="text-sm text-[#4E5968] leading-relaxed">적금 만기 때 실제로 얼마 받는지 궁금하면 여기서 계산해보세요. 세금 떼고 나면 생각보다 적어요.</p>
    </Card>
    <Card>
      <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
      <div className="flex flex-col gap-4">
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 단리와 복리 차이가 뭔가요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 단리는 원금에만 이자가 붙고, 복리는 이자에도 이자가 붙어요. 일반 은행 적금·예금은 단리 기준이에요.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 적금이랑 예금 뭐가 다른가요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 적금은 매달 넣는 거고, 예금은 목돈을 한번에 맡기는 거예요. 같은 금리면 예금이 이자가 더 많아요.</div></div>
      </div>
    </Card>

    <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
      <b className="text-[#6B7684]">계산 가정</b><br/>· 단리 기준 계산 · 이자과세: 일반 15.4%, 세금우대 9.5%, 비과세 0%
      <div className="mt-3.5 bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">참고용 추정 도구입니다. 실제 수령액은 금융기관의 약관에 따라 다를 수 있습니다.</div>
    </footer>
  </>);
}

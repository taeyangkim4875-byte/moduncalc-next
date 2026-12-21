'use client';
import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import CtaButton from '@/components/CtaButton';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultRow from '@/components/ResultRow';
import { won } from '@/utils/format';
import { scrollToResult } from '@/utils/scroll';
import ShareButtons from '@/components/ShareButtons';

type Relation='spouse'|'adult'|'minor'|'other';
const DEDUCTION:Record<Relation,number>={spouse:60000,adult:5000,minor:2000,other:1000};
const RELATION_LABEL:Record<Relation,string>={spouse:'배우자',adult:'직계존비속(성인)',minor:'직계존비속(미성년)',other:'기타친족'};

function calcGiftTax(amount:number,deduction:number){
  const taxBase=Math.max(0,amount-deduction);
  let tax:number;
  if(taxBase<=10000)tax=taxBase*0.1;
  else if(taxBase<=50000)tax=taxBase*0.2-1000;
  else if(taxBase<=100000)tax=taxBase*0.3-6000;
  else if(taxBase<=300000)tax=taxBase*0.4-16000;
  else tax=taxBase*0.5-46000;
  tax=Math.max(0,Math.floor(tax));
  const reportDiscount=Math.floor(tax*0.03);
  const finalTax=tax-reportDiscount;
  return {taxBase,tax,reportDiscount,finalTax};
}

export default function GiftTaxCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const [amount,setAmount]=useState(10000);
  const [relation,setRelation]=useState<Relation>('adult');
  const [marriageBirth,setMarriageBirth]=useState(false);
  const [result,setResult]=useState<{taxBase:number;tax:number;reportDiscount:number;finalTax:number;deduction:number}|null>(null);

  const calc=()=>{
    let deduction=DEDUCTION[relation];
    if(marriageBirth&&(relation==='adult'||relation==='minor'))deduction+=10000;
    const r=calcGiftTax(amount,deduction);
    setResult({...r,deduction});
    scrollToResult();
  };

  return(<>
    <Card><SectionTitle num="1">증여 정보</SectionTitle>
      <NumberField
        className="mb-4"
        label="증여재산가액"
        hint={amount>=10000?`${Math.floor(amount/10000)}억${amount%10000?` ${(amount%10000).toLocaleString()}만`:''}원`:amount.toLocaleString()+'만원'}
        unit="만원"
        value={amount}
        thousand
        min={0}
        max={200000}
        presets={[
          { label: '1,000만', value: 1000 },
          { label: '5,000만', value: 5000 },
          { label: '1억', value: 10000 },
          { label: '5억', value: 50000 },
        ]}
        onChange={setAmount}
        slider={{ min: 0, max: 200000, step: 1000, minLabel: '0', maxLabel: '20억' }}
        note="10년 이내 같은 사람에게 받은 증여는 합산해서 과세합니다."
      />
      <OptionChips<Relation>
        className="mb-0"
        label="증여자와의 관계"
        columns={2}
        value={relation}
        onChange={setRelation}
        options={[
          { value: 'spouse', label: '배우자' },
          { value: 'adult', label: '성인 자녀 (직계존비속)' },
          { value: 'minor', label: '미성년 자녀' },
          { value: 'other', label: '기타 친족' },
        ]}
      />
      <div className="mb-0">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <button onClick={()=>setMarriageBirth(!marriageBirth)} className={`relative w-[46px] h-[28px] rounded-full transition-colors flex-shrink-0 ${marriageBirth?'bg-[var(--primary)]':'bg-[#D1D6DB]'}`}>
            <span className={`absolute w-[22px] h-[22px] left-[3px] top-[3px] bg-white rounded-full shadow-sm transition-transform ${marriageBirth?'translate-x-5':''}`}/>
          </button>
          <span className="text-sm font-bold">혼인·출산 공제 적용</span>
          <span className="text-xs text-[var(--sub)] font-medium">직계존비속만, 추가 1억 공제</span>
        </label>
      </div>
    </Card>

    {result && (
      <div id="calc-result">
        <div className="text-lg font-extrabold mt-4 mb-3 px-1">증여세 계산 결과</div>
        <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
          <span className="inline-flex text-[11px] font-extrabold py-1 px-2.5 rounded-lg mb-2.5 bg-[var(--primary-weak)] text-[var(--primary-dark)]">
            {RELATION_LABEL[relation]} · 공제 {won(result.deduction*10000)}
          </span>
          <div className="text-center py-2">
            <div className="text-sm font-bold text-[var(--sub)]">최종 납부세액</div>
            <div className="text-[38px] font-extrabold text-[var(--primary-dark)] tracking-tight">{won(result.finalTax*10000)}</div>
          </div>
          <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2.5 text-[13.5px]">
            <ResultRow label="증여재산가액" value={won(amount*10000)} bold />
            <ResultRow label="증여공제" value={`-${won(result.deduction*10000)}`} bold />
            <ResultRow label="과세표준" value={won(result.taxBase*10000)} bold />
            <ResultRow label="산출세액" value={won(result.tax*10000)} bold />
            <ResultRow label="신고세액공제 (3%)" value={`-${won(result.reportDiscount*10000)}`} color="var(--primary-dark)" bold />
            <ResultRow label="최종 납부세액" value={won(result.finalTax*10000)} bold bg />
          </div>
        </div>
      </div>
    )}
    {result && <ShareButtons title="증여세 계산 결과" />}

    {!result && <Card className="text-center text-[var(--sub)] text-sm py-8">버튼을 누르면 증여세를 계산해 드려요.</Card>}

    <Card>
      <div className="text-[13px] font-extrabold mb-2">📋 관계별 증여공제 한도 (10년 합산)</div>
      <table className="w-full border-collapse text-[13px]">
        <thead><tr className="border-b-[1.5px] border-[var(--line)]"><th className="text-left py-2 text-xs text-[var(--sub)] font-bold">관계</th><th className="text-right py-2 text-xs text-[var(--sub)] font-bold">공제 한도</th></tr></thead>
        <tbody>
          {([['배우자','6억원'],['직계존비속(성인)','5,000만원'],['직계존비속(미성년)','2,000만원'],['기타친족','1,000만원']] as const).map(([rel,amt])=>(
            <tr key={rel} className="border-b border-[var(--line)]"><td className="py-2 font-bold">{rel}</td><td className="text-right py-2 font-bold">{amt}</td></tr>
          ))}
        </tbody>
      </table>
    </Card>

    <Card>
      <div className="text-[13px] font-extrabold mb-2">📋 증여세율표</div>
      <table className="w-full border-collapse text-[13px]">
        <thead><tr className="border-b-[1.5px] border-[var(--line)]"><th className="text-left py-2 text-xs text-[var(--sub)] font-bold">과세표준</th><th className="text-right py-2 text-xs text-[var(--sub)] font-bold">세율</th><th className="text-right py-2 text-xs text-[var(--sub)] font-bold">누진공제</th></tr></thead>
        <tbody>
          {([['1억 이하','10%','-'],['1~5억','20%','1,000만원'],['5~10억','30%','6,000만원'],['10~30억','40%','1억6,000만원'],['30억 초과','50%','4억6,000만원']] as const).map(([base,rate,ded])=>(
            <tr key={base} className="border-b border-[var(--line)]"><td className="py-2 font-bold">{base}</td><td className="text-right py-2 font-bold">{rate}</td><td className="text-right py-2 font-bold">{ded}</td></tr>
          ))}
        </tbody>
      </table>
    </Card>

    {afterResult}
    <Card>
      <h2 className="text-base font-extrabold mb-3">이 계산기는요</h2>
      <p className="text-sm text-[#4E5968] leading-relaxed">자녀한테 증여할 때 세금 얼마 나오는지 미리 계산해보세요. 관계별 공제 한도가 다르고, 10년 합산 기준이에요.</p>
    </Card>
    <Card>
      <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
      <div className="flex flex-col gap-4">
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 10년 합산이란?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 같은 사람한테 10년 이내에 받은 증여는 모두 합산해서 과세해요.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 혼인·출산 공제란?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 결혼이나 출산 전후 2년 이내에 부모님한테 증여받으면 1억원 추가 공제돼요.</div></div>
      </div>
    </Card>

    <CtaButton label="증여세 계산하기" onClick={calc}/>

    <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
      <b className="text-[#6B7684]">계산 가정</b><br/>· 2026년 기준 세율 적용 · 신고세액공제 3% 반영 · 10년 합산 공제 기준
      <div className="mt-3.5 bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">참고용 추정 도구입니다. 정확한 세액은 국세청(nts.go.kr) 또는 세무 전문가에게 확인하세요.</div>
    </footer>
  </>);
}

'use client';
import { useState, useEffect } from 'react';
import ChainBanner from '@/components/ChainBanner';
import { getParams, numParam } from '@/utils/params';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultRow from '@/components/ResultRow';
import { won } from '@/utils/format';

type Season='normal'|'summer'|'winter';

const TIERS:{[k in Season]:{limit:number;base:number;unit:number}[]}={
  normal:[{limit:200,base:910,unit:120.0},{limit:400,base:1600,unit:214.6},{limit:Infinity,base:7300,unit:307.3}],
  summer:[{limit:300,base:910,unit:120.0},{limit:450,base:1600,unit:214.6},{limit:Infinity,base:7300,unit:307.3}],
  winter:[{limit:200,base:910,unit:120.0},{limit:400,base:1600,unit:214.6},{limit:Infinity,base:7300,unit:307.3}],
};

function calcElectric(kwh:number,season:Season){
  const tiers=TIERS[season];
  let remaining=kwh, tierIdx=0, energyCharge=0, baseCharge=0;
  const breakdown:{label:string;kwh:number;charge:number}[]=[];
  let prevLimit=0;
  for(let i=0;i<tiers.length&&remaining>0;i++){
    const t=tiers[i];
    const tierKwh=Math.min(remaining,t.limit-prevLimit);
    if(tierKwh>0){
      const charge=Math.round(tierKwh*t.unit);
      energyCharge+=charge;
      tierIdx=i;
      breakdown.push({label:`${i+1}구간 (${prevLimit}~${t.limit===Infinity?'':t.limit}kWh)`,kwh:tierKwh,charge});
    }
    remaining-=tierKwh;
    prevLimit=t.limit;
  }
  baseCharge=tiers[tierIdx].base;
  const subtotal=baseCharge+energyCharge;
  const vat=Math.round(subtotal*0.1);
  const fund=Math.round(subtotal*0.037);
  const total=subtotal+vat+fund;
  return {baseCharge,energyCharge,vat,fund,total,breakdown};
}

export default function ElectricCalc({ afterResult }: { afterResult?: React.ReactNode }){
  const [kwh,setKwh]=useState(300);
  const [season,setSeason]=useState<Season>('normal');

  // /daily/ev 에서 월 충전량을 넘겨받아 사용량에 반영한다.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(()=>{
    const p=getParams();
    const kwhV = numParam(p, 'kwh');
    if (kwhV !== undefined) setKwh(kwhV);
  },[]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const r=calcElectric(kwh,season);
  // 지금 사용량이 몇 구간에 걸쳐 있는지, 다음 구간까지 얼마나 남았는지 — 요금이 튀는 지점을 보여 준다.
  const tierLimit = season==='summer'?300:200;
  const nextLimit = r.breakdown.length>=2 ? (season==='summer'?450:400) : tierLimit;
  const usedTier = Math.min(r.breakdown.length || 1, TIERS[season].length);
  const toNext = kwh < nextLimit ? Math.max(0, nextLimit - kwh) : 0;
  const perKwh = kwh>0 ? Math.round(r.total/kwh) : 0;

  return(<>
    <ChainBanner />
    <Card><SectionTitle num="1">사용량 입력</SectionTitle>
      <NumberField
        className="mb-4"
        label="월 사용량"
        hint="고지서의 사용량(kWh)"
        unit="kWh"
        value={kwh}
        thousand
        min={0}
        max={2000}
        presets={[
          { label: '200', value: 200 },
          { label: '300', value: 300 },
          { label: '400', value: 400 },
          { label: '500', value: 500 },
        ]}
        onChange={setKwh}
        slider={{ min: 0, max: 1000, step: 10, minLabel: '0', maxLabel: '1,000kWh' }}
      />
      <OptionChips<Season>
        className="mb-0"
        label="적용 시기"
        columns={3}
        value={season}
        onChange={setSeason}
        options={[
          { value: 'normal', label: '일반 (3~6, 9~11월)' },
          { value: 'summer', label: '하계 (7~8월)' },
          { value: 'winter', label: '동계 (12~2월)' },
        ]}
      />
    </Card>

    <div className="text-lg font-extrabold mt-4 mb-3 px-1">예상 전기요금</div>
    <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
      <div className="flex flex-wrap justify-center gap-1.5">
        <span className="inline-flex rounded-lg bg-[var(--primary-weak)] px-2 py-1 text-[11px] font-extrabold text-[var(--primary-dark)]">{usedTier}구간 적용</span>
        <span className="inline-flex rounded-lg bg-[var(--bg)] px-2 py-1 text-[11px] font-extrabold text-[var(--sub)]">kWh당 평균 {perKwh.toLocaleString()}원</span>
      </div>
      <div className="text-center py-2">
        <div className="text-sm font-bold text-[var(--sub)]">총 전기요금</div>
        <div className="text-[38px] font-extrabold text-[var(--primary-dark)] tracking-tight tabular-nums break-words">{won(r.total)}</div>
        <div className="text-sm text-[var(--sub)]">{kwh.toLocaleString()}kWh · {season==='summer'?'하계':season==='winter'?'동계':'일반'} 기준</div>
      </div>
      <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2.5 text-[13.5px]">
        <ResultRow label="기본요금" value={won(r.baseCharge)} bold />
        <ResultRow label="전력량요금" value={won(r.energyCharge)} bold />
        <ResultRow label="부가가치세 (10%)" value={won(r.vat)} bold />
        <ResultRow label="전력산업기반기금 (3.7%)" value={won(r.fund)} bold />
        <ResultRow label="합계" value={won(r.total)} bold bg />
      </div>
      <p className="mt-3 mb-0 rounded-xl bg-[var(--bg)] px-3 py-2 text-[11.5px] leading-snug text-[var(--sub)]">
        {kwh === 0
          ? '사용량을 넣으면 구간별 요금과 합계가 바로 나옵니다.'
          : toNext > 0
            ? `${nextLimit}kWh까지 ${toNext.toLocaleString()}kWh 남았습니다. 이 선을 넘기면 다음 구간 단가가 적용됩니다.`
            : `${nextLimit}kWh를 넘겨 다음 구간 단가가 적용되고 있습니다.`}
      </p>
    </div>

    <Card>
      <div className="text-[13px] font-extrabold mb-2">📋 구간별 사용량</div>
      <table className="w-full border-collapse text-[13px]">
        <thead><tr className="border-b-[1.5px] border-[var(--line)]"><th className="text-left py-2 text-xs text-[var(--sub)] font-bold">구간</th><th className="text-right py-2 text-xs text-[var(--sub)] font-bold">사용량</th><th className="text-right py-2 text-xs text-[var(--sub)] font-bold">요금</th></tr></thead>
        <tbody>
          {r.breakdown.map((b,i)=>(
            <tr key={i} className="border-b border-[var(--line)]"><td className="py-2 font-bold">{b.label}</td><td className="text-right py-2 font-bold">{b.kwh}kWh</td><td className="text-right py-2 font-bold">{won(b.charge)}</td></tr>
          ))}
        </tbody>
      </table>
    </Card>

    <Card>
      <div className="text-[13px] font-extrabold mb-2">📋 누진제 요금 구간표 ({season==='summer'?'하계':'일반/동계'})</div>
      <table className="w-full border-collapse text-[13px]">
        <thead><tr className="border-b-[1.5px] border-[var(--line)]"><th className="text-left py-2 text-xs text-[var(--sub)] font-bold">구간</th><th className="text-right py-2 text-xs text-[var(--sub)] font-bold">기본료</th><th className="text-right py-2 text-xs text-[var(--sub)] font-bold">단가(원/kWh)</th></tr></thead>
        <tbody>
          {TIERS[season].map((t,i)=>(
            <tr key={i} className="border-b border-[var(--line)]"><td className="py-2 font-bold">{i+1}구간 ({i===0?'0':TIERS[season][i-1].limit+1}~{t.limit===Infinity?'':t.limit}kWh)</td><td className="text-right py-2 font-bold">{t.base.toLocaleString()}원</td><td className="text-right py-2 font-bold">{t.unit}원</td></tr>
          ))}
        </tbody>
      </table>
    </Card>

    {afterResult}

    <Card>
      <h2 className="text-base font-extrabold mb-3">전기세 폭탄, 누진제 때문입니다</h2>
      <div className="text-sm text-[#4E5968] leading-relaxed flex flex-col gap-2.5">
        <p>여름에 에어컨 좀 틀었다가 전기세 폭탄 맞아본 적 있으신가요? 누진제 때문인데, 사용량이 늘수록 단가가 확 올라가거든요. 200kWh까지는 kWh당 120원인데, 400kWh 넘으면 307원이에요. 거의 3배.</p>
        <p>그래서 이 계산기를 만들었습니다. 우리 집 사용량 넣으면 구간별로 얼마나 나오는지 바로 보이니까, 어디서 요금이 확 뛰는지 감이 오거든요. 부가세(10%)랑 기반기금(3.7%)까지 다 포함해서 계산해요.</p>
      </div>
    </Card>
    <Card>
      <h2 className="text-base font-extrabold mb-3">전기세 관련 궁금한 것들</h2>
      <div className="flex flex-col gap-4">
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">여름에는 요금이 좀 낮아지나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">7~8월에는 에어컨 때문에 다들 전기를 많이 쓰니까, 1구간을 200kWh에서 300kWh로 넓혀줘요. 그래도 많이 쓰면 폭탄 맞긴 하지만, 안 넓혀주는 것보다는 낫죠.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">전기세 줄이는 현실적인 방법은?</div><div className="text-sm text-[#4E5968] leading-relaxed">솔직히 에어컨 26도, 히터 20도 이 원칙만 지켜도 많이 줄어요. 그리고 누진제 2구간 넘지 않는 게 핵심이에요. 200kWh 근처에서 관리하면 단가가 확 뛰는 걸 막을 수 있거든요. 멀티탭 끄기 같은 건 솔직히 효과가 미미하고, 에어컨 사용 시간 줄이는 게 제일 큽니다.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">가게나 사무실도 누진제인가요?</div><div className="text-sm text-[#4E5968] leading-relaxed">아니요, 누진제는 가정용(주택용)만 해당돼요. 사무실이나 가게는 일반용·산업용 요금이 따로 있어서 구조가 달라요. 이 계산기는 가정용 기준이니까 참고해주세요.</div></div>
      </div>
    </Card>

    <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
      <b className="text-[#6B7684]">계산 가정</b><br/>· 주택용(저압) 전기요금 기준 · 부가세 10%, 기반기금 3.7%
      <div className="mt-3.5 bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">참고용 추정 도구입니다. 정확한 요금은 한국전력공사(kepco.co.kr)에서 확인하세요.</div>
    </footer>
  </>);
}

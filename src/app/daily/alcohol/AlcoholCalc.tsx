'use client';
import { useState, useEffect } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import ResultPanel from '@/components/ResultPanel';
import ShareButtons from '@/components/ShareButtons';

const PRESETS=[
  {name:'소주 1잔',ml:50,abv:16.5},
  {name:'소주 1병',ml:360,abv:16.5},
  {name:'맥주 500ml',ml:500,abv:4.5},
  {name:'맥주 1000ml',ml:1000,abv:4.5},
  {name:'와인 1잔',ml:150,abv:12},
  {name:'직접입력',ml:0,abv:0},
];

export default function AlcoholCalc({ afterResult }: { afterResult?: React.ReactNode }){
  const [gender,setGender]=useState<'male'|'female'>('male');
  const [weight,setWeight]=useState('70');
  const [preset,setPreset]=useState(0);
  const [abv,setAbv]=useState('16.5');
  const [ml,setMl]=useState('50');
  const [elapsed,setElapsed]=useState('0');

  const handlePreset=(i:number)=>{
    setPreset(i);
    if(i<5){setMl(String(PRESETS[i].ml));setAbv(String(PRESETS[i].abv));}
  };

  const w=+weight||0, a=+abv||0, m=+ml||0, e=+elapsed||0;
  const pureAlcohol=m*(a/100)*0.7894;
  const genderFactor=gender==='male'?0.68:0.55;
  const bac=w>0?pureAlcohol/(w*genderFactor*10):0;
  const decayRate=0.015;
  const currentBac=Math.max(0,bac-e*decayRate);
  const remainHours=currentBac>0?currentBac/decayRate:0;
  /* 현재 시각은 브라우저에서만 안다. 렌더 중 new Date() 를 쓰면 정적 프리렌더(빌드 시각)와
     hydration 값이 달라져 React 오류(#418)가 나고, 남은 시간이 0이 아닐 때 빌드 시각이
     잠깐 보인다. 그래서 마운트 뒤 effect 에서 한 번만 읽는다. */
  const [now,setNow]=useState<Date|null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(()=>{ setNow(new Date()); },[]);
  const driveTime=now?new Date(now.getTime()+remainHours*3600000):null;
  const fmt=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
  const hasInput=m>0&&w>0&&a>0;

  const dangerColor=currentBac>=0.08?'text-red-600':currentBac>=0.03?'text-orange-500':'text-green-600';

  return(<>
    <Card><SectionTitle num="🍺">음주 정보 입력</SectionTitle>
      <div className="mb-4">
        <label className="block text-xs font-bold text-[var(--sub)] mb-1">성별</label>
        <div className="flex gap-2">
          <button onClick={()=>setGender('male')} className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-[1.5px] transition-colors ${gender==='male'?'border-[var(--primary)] bg-[var(--primary-weak)] text-[var(--primary)]':'border-[var(--line)] text-[var(--sub)]'}`}>남성</button>
          <button onClick={()=>setGender('female')} className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-[1.5px] transition-colors ${gender==='female'?'border-[var(--primary)] bg-[var(--primary-weak)] text-[var(--primary)]':'border-[var(--line)] text-[var(--sub)]'}`}>여성</button>
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-xs font-bold text-[var(--sub)] mb-1">체중 (kg)</label>
        <input type="number" value={weight || ''} onChange={e=>setWeight(e.target.value)} min={40} max={120} inputMode="numeric"
          className="w-full py-3 px-3 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)] text-center"/>
      </div>
      <div className="mb-4">
        <label className="block text-xs font-bold text-[var(--sub)] mb-2">음주량 프리셋</label>
        <div className="grid grid-cols-3 gap-2">
          {PRESETS.map((p,i)=>(
            <button key={i} onClick={()=>handlePreset(i)} className={`py-2 rounded-xl text-xs font-bold border-[1.5px] transition-colors ${preset===i?'border-[var(--primary)] bg-[var(--primary-weak)] text-[var(--primary)]':'border-[var(--line)] text-[var(--sub)]'}`}>{p.name}</button>
          ))}
        </div>
      </div>
      <div className="flex gap-2 mb-4">
        <div className="flex-1">
          <label className="block text-xs font-bold text-[var(--sub)] mb-1">알코올 도수 (%)</label>
          <input type="number" value={abv || ''} onChange={e=>setAbv(e.target.value)} step={0.1} inputMode="decimal"
            className="w-full py-3 px-3 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)] text-center"/>
        </div>
        <div className="flex-1">
          <label className="block text-xs font-bold text-[var(--sub)] mb-1">음주량 (ml)</label>
          <input type="number" value={ml || ''} onChange={e=>setMl(e.target.value)} inputMode="numeric"
            className="w-full py-3 px-3 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)] text-center"/>
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-[var(--sub)] mb-1">마지막 음주 후 경과 시간</label>
        <input type="number" value={elapsed || ''} onChange={e=>setElapsed(e.target.value)} min={0} max={24} step={0.5} inputMode="decimal"
          className="w-full py-3 px-3 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)] text-center"/>
      </div>
    </Card>

    {hasInput&&<Card><SectionTitle num="📊">계산 결과</SectionTitle>
      <ResultPanel className="mt-3" value={`${currentBac.toFixed(4)}%`} sub="현재 추정 혈중알코올농도"/>
      <div className="grid grid-cols-2 gap-2.5 mt-3">
        <ResultPanel value={remainHours>0?`${Math.floor(remainHours)}시간 ${Math.round((remainHours%1)*60)}분`:'즉시 가능'} sub="운전 가능까지 남은 시간"/>
        <ResultPanel value={remainHours>0?(driveTime?fmt(driveTime):'계산 중…'):'지금 가능'} sub="운전 가능 예상 시점"/>
      </div>
      <div className={`mt-4 p-3 rounded-xl text-center font-bold text-sm ${currentBac>=0.03?'bg-red-50':'bg-green-50'}`}>
        <span className={dangerColor}>
          {currentBac>=0.08?'면허취소 기준 (0.08%) 초과':currentBac>=0.03?'면허정지 기준 (0.03%) 초과':'단속 기준 이하 (0.03% 미만)'}
        </span>
      </div>
      <div className="mt-3 text-xs text-[var(--sub)] leading-relaxed bg-yellow-50 rounded-xl p-3">
        <strong>단속 기준 안내:</strong> 혈중알코올농도 0.03% 이상 → 면허정지 / 0.08% 이상 → 면허취소
      </div>
      <div className="mt-2 text-xs text-red-500 leading-relaxed bg-red-50 rounded-xl p-3">
        이 결과는 Widmark 공식에 의한 추정치이며, 실제 분해속도는 개인차가 큽니다. 절대적인 기준으로 사용하지 마세요.
      </div>
    </Card>}

    {afterResult}
    <Card>
      <h2 className="text-base font-extrabold mb-2">이 계산기는요</h2>
      <p className="text-sm text-[#4E5968] leading-relaxed">술 마시고 언제 운전할 수 있는지 궁금할 때 쓰세요. 소주 한 병이면 6시간은 기다려야 해요.</p>
    </Card>

    <Card>
      <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
      <div className="flex flex-col gap-4">
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 해장국 먹으면 빨리 깨나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 숙취 해소에는 도움이 되지만, 알코올 분해 속도 자체는 안 빨라져요. 시간만이 답이에요.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 이 결과를 법적 근거로 쓸 수 있나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 아니요, 참고용 추정치예요. 실제 농도는 체질에 따라 크게 달라지거든요.</div></div>
      </div>
    </Card>
  </>);
}

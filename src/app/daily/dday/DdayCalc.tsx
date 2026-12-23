'use client';
import { useEffect, useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import ResultPanel from '@/components/ResultPanel';
import ShareButtons from '@/components/ShareButtons';
import { useClientToday } from '@/hooks/useClientToday';
const DAYS=['일','월','화','수','목','금','토'];
const pad2=(n:number)=>String(n).padStart(2,'0');
const toISO=(d:Date)=>`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
/** 'YYYY-MM-DD' → 로컬 자정 Date. 비었거나 잘못된 값이면 null. */
function parseDate(s:string):Date|null{ if(!s) return null; const d=new Date(s+'T00:00:00'); return Number.isNaN(d.getTime())?null:d; }
export default function DdayCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  /* 오늘 날짜는 마운트 뒤에 채운다 — 빌드한 날이 HTML 에 박혀 hydration 이 어긋나지 않게. */
  const today=useClientToday();
  const [from,setFrom]=useState('');const [to,setTo]=useState('');
  const [addFrom,setAddFrom]=useState('');const [addDays,setAddDays]=useState(100);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(()=>{ if(!today) return; const s=toISO(today); setFrom(p=>p||s); setAddFrom(p=>p||s); },[today]);
  const dday=()=>{const a=parseDate(from),b=parseDate(to);if(!a||!b)return null;const diff=Math.round((b.getTime()-a.getTime())/864e5);const abs=Math.abs(diff),w=Math.floor(abs/7),r=abs%7;return{diff,abs,w,r,day:DAYS[b.getDay()],date:to};};
  const dateAdd=()=>{const d=parseDate(addFrom);if(!d)return null;const out=new Date(d.getTime());out.setDate(out.getDate()+addDays);return{date:toISO(out),day:DAYS[out.getDay()]};};
  const dd=dday();const da=dateAdd();
  return(<>
    <Card><SectionTitle num="📅">D-day 계산</SectionTitle>
      <div className="mb-4"><label className="block text-sm font-bold mb-2">기준 날짜</label><input type="date" value={from} onChange={e=>setFrom(e.target.value)} className="w-full py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-[15px] font-bold outline-none focus:border-[var(--primary)]"/></div>
      <div className="mb-0"><label className="block text-sm font-bold mb-2">목표 날짜</label><input type="date" value={to} onChange={e=>setTo(e.target.value)} className="w-full py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-[15px] font-bold outline-none focus:border-[var(--primary)]"/></div>
      {dd&&<ResultPanel className="mt-3" value={dd.diff>0?`D-${dd.diff}`:dd.diff<0?`D+${dd.abs}`:'D-Day'} sub={`${dd.abs}일 (${dd.w}주 ${dd.r}일) · ${dd.date} (${dd.day}요일)`}/>}
    </Card>
    <Card><SectionTitle num="📆">날짜 더하기/빼기</SectionTitle>
      <div className="mb-4"><label className="block text-sm font-bold mb-2">시작 날짜</label><input type="date" value={addFrom} onChange={e=>setAddFrom(e.target.value)} className="w-full py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-[15px] font-bold outline-none focus:border-[var(--primary)]"/></div>
      <div className="mb-0"><label className="block text-sm font-bold mb-2">더할 일수</label><div className="flex items-center gap-2.5"><input type="number" value={addDays || ''} onChange={e=>setAddDays(+e.target.value||0)} className="flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]"/><span className="text-sm font-bold text-[var(--sub)]">일</span></div></div>
      <ResultPanel className="mt-3" value={da?da.date:'—'} sub={da?`${da.day}요일`:'시작 날짜를 고르면 날짜를 계산합니다'}/>
    </Card>
    {afterResult}
    <Card>
      <h2 className="text-base font-extrabold mb-3">이 계산기는요</h2>
      <p className="text-sm text-[#4E5968] leading-relaxed">두 날짜 사이 며칠인지, 날짜 더하기 빼기 바로 계산해요. 시험, 기념일, 프로젝트 마감 관리할 때 유용해요.</p>
    </Card>
    <Card>
      <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
      <div className="flex flex-col gap-4">
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. D-day와 D+day의 차이는?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. D-30은 30일 남았다는 뜻이고, D+100은 100일이 지났다는 뜻이에요.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 음수 일수를 입력하면?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. -100을 입력하면 100일 전 날짜를 구할 수 있어요.</div></div>
      </div>
    </Card>
  </>);
}

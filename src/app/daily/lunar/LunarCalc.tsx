'use client';
import { useState, useMemo } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import ShareButtons from '@/components/ShareButtons';
import { LUNAR_YEARS, getLunarYear, lunarToSolar } from '@/data/lunar';
import { useClientToday } from '@/hooks/useClientToday';

const DAYS = ['일', '월', '화', '수', '목', '금', '토'];
/** 서버 프리렌더·hydration 첫 렌더에서 쓰는 고정 날짜 — 마운트 뒤 실제 오늘로 바뀌다. */
const SSR_REF = new Date(2026, 0, 1);
const fmtDate = (s: string) => {
  const d = new Date(s + 'T00:00:00');
  return `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} (${DAYS[d.getDay()]})`;
};
const diffDays = (target: string, base: Date) => {
  const t = new Date(target + 'T00:00:00');
  return Math.ceil((t.getTime() - base.getTime()) / 864e5);
};
const ddayText = (n: number) => (n > 0 ? `D-${n}` : n === 0 ? 'D-Day' : `D+${Math.abs(n)}`);

/** 음력 생일·제사로 가장 많이 찾는 날짜. 누르면 바로 양력으로 바뀐다. */
const PRESETS = [
  { label: '설날 (1/1)', month: 1, day: 1 },
  { label: '정월대보름 (1/15)', month: 1, day: 15 },
  { label: '단오 (5/5)', month: 5, day: 5 },
  { label: '백중 (7/15)', month: 7, day: 15 },
  { label: '추석 (8/15)', month: 8, day: 15 },
];

export default function LunarCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const [year, setYear] = useState(LUNAR_YEARS[0].year);
  const [lunarMonth, setLunarMonth] = useState(8);
  const [lunarDay, setLunarDay] = useState(15);

  const data = getLunarYear(year) ?? LUNAR_YEARS[0];

  /* 오늘 날짜는 마운트 뒤에 읽는다 — 빌드한 날 기준 '다음 명절 D-day'가 HTML 에
     굳어 hydration 이 어긋나는 것을 막는다. 그 전까지는 고정 날짜(SSR_REF)로 계산한다. */
  const today = useClientToday();
  const base = today ?? SSR_REF;

  /**
   * '다음 음력 명절'은 연도 표에 들어 있는 모든 해를 이어 붙여 고른다.
   * 12월에 들어오면 그 해 명절이 다 지나 있으므로 자동으로 다음 해 설날이 잡힌다.
   */
  const nextHoliday = useMemo(() => {
    const all = LUNAR_YEARS.flatMap(y => y.holidays);
    return all.find(h => new Date(h.solar + 'T00:00:00') >= base) ?? all[all.length - 1];
  }, [base]);

  const daysUntilNext = diffDays(nextHoliday.solar, base);

  const monthStart = data.months.find(m => m.month === lunarMonth);
  const dayExists = Boolean(monthStart) && lunarDay >= 1 && lunarDay <= (monthStart?.days ?? 0);
  const birthdaySolar = dayExists ? lunarToSolar(year, lunarMonth, lunarDay) : null;

  return (
    <>
      <Card>
        <div className="text-center py-3">
          <div className="text-sm text-[var(--sub)] font-bold mb-1">다음 음력 명절</div>
          <div className="text-2xl font-extrabold text-[var(--primary-dark)]">{nextHoliday.emoji} {nextHoliday.name}</div>
          <div className="text-[44px] font-extrabold tracking-tight mt-1" style={{ color: daysUntilNext > 0 ? 'var(--primary-dark)' : '#00C271' }}>
            {ddayText(daysUntilNext)}
          </div>
          <div className="text-sm text-[var(--sub)] mt-1">{fmtDate(nextHoliday.solar)} (음력 {nextHoliday.lunar})</div>
        </div>
      </Card>

      <Card>
        <SectionTitle num="🗓️">변환할 해 고르기</SectionTitle>
        <div className="flex gap-2 mb-4">
          {LUNAR_YEARS.map(y => (
            <button
              key={y.year}
              onClick={() => setYear(y.year)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-[1.5px] transition-all ${year === y.year ? 'border-[var(--primary)] bg-[var(--primary)] text-white' : 'border-[var(--line)] bg-white text-[var(--sub)]'}`}
            >
              {y.year}년
            </button>
          ))}
        </div>
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="border-b-[1.5px] border-[var(--line)]">
              <th className="text-left py-2 text-xs text-[var(--sub)] font-bold">명절</th>
              <th className="text-center py-2 text-xs text-[var(--sub)] font-bold">음력</th>
              <th className="text-right py-2 text-xs text-[var(--sub)] font-bold">양력</th>
              <th className="text-right py-2 text-xs text-[var(--sub)] font-bold">D-day</th>
            </tr>
          </thead>
          <tbody>
            {data.holidays.map(h => {
              const dd = diffDays(h.solar, base);
              return (
                <tr key={h.name} className="border-b border-[var(--line)]">
                  <td className="py-2.5 font-bold">{h.emoji} {h.name}</td>
                  <td className="text-center py-2.5 text-[var(--sub)]">{h.lunar}</td>
                  <td className="text-right py-2.5 font-bold">{h.solar.slice(5).replace('-', '.')}</td>
                  <td className="text-right py-2.5 font-bold" style={{ color: dd > 0 ? 'var(--primary-dark)' : dd === 0 ? '#00C271' : 'var(--sub)' }}>{ddayText(dd)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <Card>
        <SectionTitle num="🎂">음력 생일 → {year}년 양력 변환</SectionTitle>
        <div className="mb-3">
          <div className="text-xs font-bold text-[var(--sub)] mb-1.5">자주 찾는 날짜 — 누르면 바로</div>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map(p => {
              const active = lunarMonth === p.month && lunarDay === p.day;
              return (
                <button
                  key={p.label}
                  onClick={() => { setLunarMonth(p.month); setLunarDay(p.day); }}
                  className={`min-h-[38px] rounded-xl border-[1.5px] px-2.5 text-[12px] font-bold transition-all ${active ? 'border-[var(--primary)] bg-[var(--primary)] text-white' : 'border-[var(--line)] bg-white text-[var(--sub)] hover:border-[var(--primary)] hover:text-[var(--primary-dark)]'}`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex gap-3 mb-3">
          <div className="flex-1">
            <label className="block text-sm font-bold mb-2">음력 월</label>
            <select value={lunarMonth} onChange={e => setLunarMonth(+e.target.value)} className="w-full py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-[15px] font-bold outline-none appearance-none bg-white">
              {Array.from({ length: 12 }, (_, i) => i + 1).map(m => <option key={m} value={m}>{m}월</option>)}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-bold mb-2">음력 일</label>
            <div className="flex items-center gap-2.5"><input type="number" value={lunarDay || ''} onChange={e => setLunarDay(+e.target.value || 0)} min={1} max={30} className="flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]" /><span className="text-sm font-bold text-[var(--sub)]">일</span></div>
          </div>
        </div>
        {birthdaySolar && (
          <div className="bg-[var(--primary-weak)] rounded-[14px] p-4 text-center">
            <div className="text-xs text-[var(--sub)] font-bold">{year}년 양력 날짜</div>
            <div className="text-xl font-extrabold text-[var(--primary-dark)] mt-1">{fmtDate(birthdaySolar)}</div>
            <div className="text-xs text-[var(--sub)] mt-1">음력 {lunarMonth}월 {lunarDay}일 · {year}년은 {monthStart?.days}일까지</div>
            {diffDays(birthdaySolar, base) > 0 && <div className="text-sm font-bold text-[var(--primary-dark)] mt-2">{ddayText(diffDays(birthdaySolar, base))}</div>}
          </div>
        )}
        {!birthdaySolar && (
          <div className="text-center text-sm text-[#E5484D] mt-2">
            {year}년 음력 {lunarMonth}월은 {monthStart?.days}일까지입니다. 그 달 마지막 날을 생일로 보는 게 관례예요.
          </div>
        )}
      </Card>

      <Card>
        <SectionTitle num="📊">{year}년 월별 음력 대조표</SectionTitle>
        <p className="text-xs text-[var(--sub)] mb-3">각 음력 월이 시작되는 양력 날짜입니다. 음력 1일이 궁금하면 이 표에서 찾으세요.</p>
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="border-b-[1.5px] border-[var(--line)]">
              <th className="text-left py-2 text-xs text-[var(--sub)] font-bold">음력</th>
              <th className="text-center py-2 text-xs text-[var(--sub)] font-bold">양력 시작일</th>
              <th className="text-right py-2 text-xs text-[var(--sub)] font-bold">일수</th>
            </tr>
          </thead>
          <tbody>
            {data.months.map(m => (
              <tr key={m.month} className="border-b border-[var(--line)]">
                <td className="py-2 font-bold">{m.month}월</td>
                <td className="text-center py-2">{fmtDate(m.solar)}</td>
                <td className="text-right py-2 font-bold">{m.days}일</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <ShareButtons title="음력 양력 변환 결과" />

      {afterResult}
      <Card>
        <h2 className="text-base font-extrabold mb-3">이 계산기는요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed">설날·추석 날짜 확인부터 음력 생일 양력 변환까지 한 화면에서 됩니다. 2026년과 2027년 음력 데이터가 들어 있어요. 명절 날짜는 한국천문연구원 음양력 기준입니다.</p>
      </Card>
      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
        <div className="flex flex-col gap-4">
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 음력 30일생인데 29일까지만 있는 달이면?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 관례적으로 그 달의 마지막 날인 29일을 생일로 봐요. 위에서 날짜를 고르면 그 달이 29일까지인지도 같이 알려드립니다.</div></div>
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 다른 연도 변환도 되나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 지금은 2026년과 2027년을 지원해요. 그 밖의 연도는 한국천문연구원 음양력 변환 서비스를 이용해 주세요.</div></div>
        </div>
      </Card>
    </>
  );
}

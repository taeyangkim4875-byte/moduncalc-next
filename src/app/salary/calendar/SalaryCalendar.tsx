'use client';

import { useState, useEffect } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NextStepCards from '@/components/NextStepCards';

function getWorkDaysInMonth(year: number, month: number) {
  let count = 0;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= daysInMonth; d++) {
    const day = new Date(year, month, d).getDay();
    if (day !== 0 && day !== 6) count++;
  }
  return count;
}

function getWorkDaysBetween(year: number, month: number, fromDay: number, toDay: number) {
  let count = 0;
  for (let d = fromDay; d <= toDay; d++) {
    const day = new Date(year, month, d).getDay();
    if (day !== 0 && day !== 6) count++;
  }
  return count;
}

export default function SalaryCalendar({ afterResult }: { afterResult?: React.ReactNode }) {
  const [salary, setSalary] = useState(4500);
  const [payday, setPayday] = useState(25);
  const [mounted, setMounted] = useState(false);

  /* localStorage(외부 시스템)에서 이전 입력값을 복원하는 구간.
     브라우저 전용 값이라 렌더 중에는 읽을 수 없고(정적 프리렌더와 hydration 불일치),
     effect 안에서 state를 채우는 방법뿐이라 이 effect에 한해 규칙을 해제한다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const saved = localStorage.getItem('salary-calendar');
    if (saved) {
      try {
        const { salary: s, payday: p } = JSON.parse(saved);
        if (s) setSalary(s);
        if (p) setPayday(p);
      } catch {}
    }
    setMounted(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('salary-calendar', JSON.stringify({ salary, payday }));
    }
  }, [salary, payday, mounted]);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const day = today.getDate();

  const monthlyPay = ((salary || 0) * 10000) / 12;
  const workDaysTotal = getWorkDaysInMonth(year, month);
  const dailyPay = monthlyPay / workDaysTotal;

  // D-day 계산
  let nextPayday: Date;
  const paydayThisMonth = Math.min(payday, new Date(year, month + 1, 0).getDate());
  if (day <= paydayThisMonth) {
    nextPayday = new Date(year, month, paydayThisMonth);
  } else {
    const nextMonth = month + 1;
    const nextYear = nextMonth > 11 ? year + 1 : year;
    const actualMonth = nextMonth > 11 ? 0 : nextMonth;
    const paydayNext = Math.min(payday, new Date(nextYear, actualMonth + 1, 0).getDate());
    nextPayday = new Date(nextYear, actualMonth, paydayNext);
  }

  const diffMs = nextPayday.getTime() - today.getTime();
  const dDay = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  // 이번 기간 동안 번 돈 계산
  const startDay = day > paydayThisMonth ? paydayThisMonth + 1 : 1;
  const workDaysElapsed = getWorkDaysBetween(year, month, startDay, day);
  const earnedSoFar = workDaysElapsed * dailyPay;
  const progress = Math.min((earnedSoFar / monthlyPay) * 100, 100);

  // 달력 데이터
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0=일
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
  const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

  if (!mounted) return null;

  return (
    <>
      <Card>
        <SectionTitle num="⚙️">설정</SectionTitle>
        <div className="mb-3">
          <label className="block text-sm font-bold mb-2">
            세전 연봉 <span className="text-xs text-[var(--sub)] font-medium ml-1">{salary.toLocaleString()}만원</span>
          </label>
          <div className="flex items-center gap-2.5">
            <input
              type="number"
              value={salary}
              onChange={e => setSalary(+e.target.value)}
              className="flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]"
            />
            <span className="text-sm font-bold text-[var(--sub)]">만원</span>
          </div>
          <input type="range" min={2000} max={15000} step={100} value={salary} onChange={e => setSalary(+e.target.value)} className="w-full mt-3.5" />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">월급날</label>
          <div className="flex items-center gap-2.5">
            <select
              value={payday}
              onChange={e => setPayday(+e.target.value)}
              className="flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)] bg-white"
            >
              {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                <option key={d} value={d}>{d}일</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* D-day 히어로 */}
      <Card className="!p-6">
        <div className="text-center">
          <div className="text-xs font-bold text-[var(--sub)] mb-1">월급날까지</div>
          <div className="text-[56px] font-extrabold text-[var(--primary-dark)] tracking-tight leading-tight">
            {dDay === 0 ? '🎉 오늘!' : `D-${dDay}`}
          </div>
          <div className="text-sm text-[var(--sub)] mt-2">
            {nextPayday.getMonth() + 1}월 {nextPayday.getDate()}일 ({weekdays[nextPayday.getDay()]})
          </div>
          {dDay <= 3 && dDay > 0 && (
            <div className="mt-3 text-sm font-bold text-[var(--green)]">곧 월급날이에요! 💪</div>
          )}
          {dDay === 0 && (
            <div className="mt-3 text-sm font-bold text-[var(--green)]">오늘 월급이 들어옵니다! 🎊</div>
          )}
        </div>
      </Card>

      {/* 수입 진행률 */}
      <Card>
        <SectionTitle num="📊">이번 달 수입 현황</SectionTitle>
        <div className="mb-3">
          <div className="flex justify-between text-sm mb-1.5">
            <span className="font-semibold text-[var(--sub)]">진행률</span>
            <span className="font-extrabold text-[var(--primary-dark)]">{progress.toFixed(1)}%</span>
          </div>
          <div className="w-full h-4 bg-[var(--bg)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--primary)] rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-[var(--bg)] rounded-xl p-3 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold">지금까지 번 돈</div>
            <div className="text-lg font-extrabold text-[var(--primary-dark)]">{Math.round(earnedSoFar).toLocaleString()}원</div>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-3 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold">이번 달 월급</div>
            <div className="text-lg font-extrabold text-[var(--primary-dark)]">{Math.round(monthlyPay).toLocaleString()}원</div>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-3 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold">오늘 일당</div>
            <div className="text-lg font-extrabold text-[var(--primary-dark)]">{Math.round(dailyPay).toLocaleString()}원</div>
          </div>
          <div className="bg-[var(--bg)] rounded-xl p-3 text-center">
            <div className="text-[10px] text-[var(--sub)] font-bold">근무일 경과</div>
            <div className="text-lg font-extrabold text-[var(--primary-dark)]">{workDaysElapsed}/{workDaysTotal}일</div>
          </div>
        </div>
      </Card>

      {/* 미니 달력 */}
      <Card>
        <SectionTitle num="📅">{year}년 {monthNames[month]}</SectionTitle>
        <div className="grid grid-cols-7 gap-1 text-center text-xs">
          {weekdays.map(w => (
            <div key={w} className={`font-bold py-1 ${w === '일' ? 'text-red-400' : w === '토' ? 'text-blue-400' : 'text-[var(--sub)]'}`}>{w}</div>
          ))}
          {calendarDays.map((d, i) => {
            if (d === null) return <div key={`empty-${i}`} />;
            const isToday = d === day;
            const isPayday = d === paydayThisMonth;
            const isWeekend = new Date(year, month, d).getDay() === 0 || new Date(year, month, d).getDay() === 6;
            const isPast = d < day && !isWeekend;

            return (
              <div
                key={d}
                className={`py-1.5 rounded-lg text-[12px] font-semibold relative
                  ${isToday ? 'bg-[var(--primary)] text-white' : ''}
                  ${isPayday && !isToday ? 'bg-[var(--green-weak)] text-[var(--green)] ring-1 ring-[var(--green)]' : ''}
                  ${isPast && !isToday && !isPayday ? 'text-[var(--sub)]' : ''}
                  ${isWeekend && !isToday ? 'text-[var(--line)]' : ''}
                  ${!isToday && !isPayday && !isWeekend && !isPast ? 'text-[var(--ink)]' : ''}
                `}
              >
                {d}
                {isPayday && !isToday && <span className="absolute -top-0.5 -right-0.5 text-[8px]">💰</span>}
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-3 text-[11px] text-[var(--sub)]">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[var(--primary)]" /> 오늘</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[var(--green-weak)] ring-1 ring-[var(--green)]" /> 월급날</span>
        </div>
      </Card>

      {afterResult}
      <Card>
        <h2 className="text-base font-extrabold mb-2">이 계산기는요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed">월급날까지 며칠 남았는지 매일 확인하고 싶어서 만들었어요.</p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
        <div className="flex flex-col gap-4">
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 근무일은 어떻게 계산하나요?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">A. 주말을 빼고 평일만 세요. 공휴일은 따로 반영하지 않아요.</div>
          </div>
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 데이터는 어디에 저장되나요?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">A. 브라우저에만 저장돼요. 서버로는 전송되지 않으니 안심하세요.</div>
          </div>
        </div>
      </Card>

      <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
        <div className="bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">
          세전 연봉 기준이며, 실제 수령액과 다를 수 있습니다.
        </div>
      </footer>

      <NextStepCards from="/salary/calendar" outputs={{ salary }} />
    </>
  );
}

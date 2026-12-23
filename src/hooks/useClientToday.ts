'use client';

import { useEffect, useState } from 'react';

/**
 * 오늘 날짜(기기 시간대 기준 자정) — 마운트 전에는 null.
 *
 * 정적 페이지는 빌드한 날의 날짜가 HTML 에 박힌다. 방문하는 날이 빌드한 날과
 * 다르면 서버 HTML 과 첫 클라이언트 렌더의 날짜(예: "다음 명절 D-12")가 어긋나
 * hydration 오류(React #418)가 나고, 빌드 시각 기준 날짜가 잠깐 보인다.
 * 그래서 첫 렌더는 null(고정 파생값)로 두고, 마운트 뒤 실제 오늘 날짜로 바꾼다.
 */
export function useClientToday(): Date | null {
  const [today, setToday] = useState<Date | null>(null);
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const now = new Date();
    setToday(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */
  return today;
}

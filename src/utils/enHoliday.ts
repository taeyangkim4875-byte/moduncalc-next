/**
 * 영문 공휴일 달력의 "징검다리 휴가(Bridging Day)" 계산.
 *
 * 공휴일 범위 [startDate, endDate] 앞/뒤로 연차를 N일 붙였을 때의 휴일 기간과
 * 총 일수를 돌려준다. 주말은 안쪽이든 양 끝이든 자동으로 휴일로 포함한다.
 *   - 월요일에 시작하면 앞 주말(토·일)을 포함 (start - 2일)
 *   - 일요일에 시작하면 토요일을 포함 (start - 1일)
 *   - 금요일에 끝나면 뒤 주말(토·일)을 포함 (end + 2일)
 *   - 토요일에 끝나면 일요일을 포함 (end + 1일)
 */

export type BridgeSide = 'before' | 'after';

function parseLocal(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function extendBreak(
  startIso: string,
  endIso: string,
  leaveDays: number,
  side: BridgeSide,
): { from: Date; to: Date; totalDays: number } {
  const from = parseLocal(startIso);
  const to = parseLocal(endIso);
  let remaining = Math.max(0, Math.round(leaveDays));

  if (remaining > 0) {
    if (side === 'before') {
      const d = new Date(from);
      while (remaining > 0) {
        d.setDate(d.getDate() - 1);
        from.setTime(d.getTime());
        if (d.getDay() !== 0 && d.getDay() !== 6) remaining -= 1;
      }
    } else {
      const d = new Date(to);
      while (remaining > 0) {
        d.setDate(d.getDate() + 1);
        to.setTime(d.getTime());
        if (d.getDay() !== 0 && d.getDay() !== 6) remaining -= 1;
      }
    }
  }

  if (from.getDay() === 1) from.setDate(from.getDate() - 2);
  else if (from.getDay() === 0) from.setDate(from.getDate() - 1);
  if (to.getDay() === 5) to.setDate(to.getDate() + 2);
  else if (to.getDay() === 6) to.setDate(to.getDate() + 1);

  const totalDays = Math.round((to.getTime() - from.getTime()) / 86_400_000) + 1;
  return { from, to, totalDays };
}

export const won = (n: number): string =>
  Math.round(n).toLocaleString('ko-KR') + '원';

export const manWon = (n: number): string =>
  Math.round(n / 10000).toLocaleString('ko-KR') + '만';

export const fmtPct = (p: number): string =>
  p < 1 ? p.toFixed(2) : p < 10 ? p.toFixed(1) : Math.round(p).toString();

export const fmtSalary = (s: number): string => {
  if (s >= 10000) {
    const uk = Math.floor(s / 10000);
    const rest = s % 10000;
    return rest > 0 ? `${uk}억 ${rest.toLocaleString('ko-KR')}만` : `${uk}억`;
  }
  return `${s.toLocaleString('ko-KR')}만`;
};

/**
 * 큰 원화 금액을 억·만원 단위로 읽기 쉽게 — 1억 이상은 억원(소수 첫째 자리, .0 생략),
 * 그 아래는 만원, 1만원 미만은 원. 기호가 필요하면 호출부에서 붙인다.
 * 예: 261826551 → '2.6억원', 37121633 → '3,712만원', 5000 → '5,000원'
 */
export const compactWon = (n: number): string => {
  if (!Number.isFinite(n)) return '0원';
  const abs = Math.abs(n);
  // 만원으로 반올림하면 10,000만원이 되는 값도 억원으로 올려 "10,000만원" 이라는 어색한 표기를 막는다.
  if (abs >= 100000000 || (abs >= 10000 && Math.round(abs / 10000) >= 10000)) {
    const uk = (abs / 100000000).toFixed(1).replace(/\.0$/, '');
    return `${uk}억원`;
  }
  if (abs >= 10000) return `${Math.round(abs / 10000).toLocaleString('ko-KR')}만원`;
  return `${Math.round(abs).toLocaleString('ko-KR')}원`;
};

/**
 * 숫자 입력 문자열 처리 (NumberField 전용).
 *
 * 화면의 입력란은 type="text" 라서 사용자가 붙여넣기·한글 자판·소수점을 섞어 넣을 수
 * 있다. 계산기는 에러로 막지 않고 조용히 걸러내는 쪽이 낫기 때문에(숫자 하나 넣다가
 * 빨간 경고를 보는 일이 없다), 규칙을 여기 모아 두고 테스트한다.
 */

/** 입력 문자열에서 숫자만 남긴다. 소수 자릿수를 넘는 부분은 잘라낸다. */
export function sanitizeNumberInput(raw: string, decimals = 0): string {
  let s = raw.replace(decimals > 0 ? /[^\d.]/g : /[^\d]/g, '');
  if (decimals > 0) {
    const first = s.indexOf('.');
    if (first >= 0) s = s.slice(0, first + 1) + s.slice(first + 1).replace(/\./g, '');
    const [int = '', frac] = s.split('.');
    if (frac !== undefined) s = `${int}.${frac.slice(0, decimals)}`;
  }
  return s;
}

/** 걸러낸 문자열을 숫자로. 비었거나 소수점만 있으면 0. */
export function parseNumberInput(s: string): number {
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
}

/** 값을 입력란에 보여 줄 문자열로. 0 은 빈 칸으로 두어 placeholder 가 보이게 한다. */
export function formatNumberValue(value: number, thousand: boolean, decimals = 0): string {
  if (!value) return '';
  const rounded = decimals > 0 ? Number(value.toFixed(decimals)) : Math.round(value);
  return thousand ? rounded.toLocaleString('ko-KR') : String(rounded);
}

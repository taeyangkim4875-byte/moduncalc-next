import { describe, it, expect } from 'vitest';
import { sanitizeNumberInput, parseNumberInput, formatNumberValue } from '../numberInput';

describe('sanitizeNumberInput', () => {
  it('문자와 기호를 버리고 숫자만 남긴다', () => {
    expect(sanitizeNumberInput('1,234,567원')).toBe('1234567');
    expect(sanitizeNumberInput('abc')).toBe('');
    expect(sanitizeNumberInput('-12')).toBe('12'); // 음수는 다루지 않는다(계산기 입력 범위)
    expect(sanitizeNumberInput('１２')).toBe(''); // 전각 숫자는 걸러진다
  });

  it('정수 필드에서는 소수점을 버린다', () => {
    expect(sanitizeNumberInput('3.75')).toBe('375');
    expect(sanitizeNumberInput('3.7.5', 0)).toBe('375');
  });

  it('소수 필드는 점 하나만, 자릿수까지 유지한다', () => {
    expect(sanitizeNumberInput('3.75', 2)).toBe('3.75');
    expect(sanitizeNumberInput('3.759', 2)).toBe('3.75');
    expect(sanitizeNumberInput('3..7', 1)).toBe('3.7');
    expect(sanitizeNumberInput('.5', 1)).toBe('.5');
  });

  it('빈 값과 점만 있는 값은 그대로 둔다(값은 parse 단계에서 0)', () => {
    expect(sanitizeNumberInput('')).toBe('');
    expect(sanitizeNumberInput('.', 1)).toBe('.');
  });
});

describe('parseNumberInput', () => {
  it('숫자로 바꾸고, 해석할 수 없으면 0', () => {
    expect(parseNumberInput('1234567')).toBe(1234567);
    expect(parseNumberInput('3.75')).toBe(3.75);
    expect(parseNumberInput('')).toBe(0);
    expect(parseNumberInput('.')).toBe(0);
  });
});

describe('formatNumberValue', () => {
  it('0 은 빈 칸(placeholder 노출)', () => {
    expect(formatNumberValue(0, true)).toBe('');
    expect(formatNumberValue(0, false)).toBe('');
  });

  it('천 단위 콤마는 thousand 일 때만', () => {
    expect(formatNumberValue(30000, true)).toBe('30,000');
    expect(formatNumberValue(30000, false)).toBe('30000');
  });

  it('소수 자릿수만큼 자르고 꼬리 0 을 없앤다', () => {
    expect(formatNumberValue(3.756, false, 2)).toBe('3.76');
    expect(formatNumberValue(70.5, false, 1)).toBe('70.5');
    expect(formatNumberValue(70, false, 1)).toBe('70');
  });
});

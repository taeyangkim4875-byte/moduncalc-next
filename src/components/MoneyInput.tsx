'use client';

import NumberField, { type NumberPreset } from './NumberField';

/**
 * 금액 입력 필드 (원 단위).
 *
 * 천 단위 콤마를 보여주되 값은 정수로 다룬다. 실제 그리기·입력 처리는 NumberField 가
 * 맡는다(모바일 키패드, 지우기, 폭 넘침 방지, 프리셋). 이 컴포넌트는 "원" 기본값과
 * 기존 호출부의 시그니처만 유지한다.
 */

interface MoneyInputProps {
  label?: string;
  value: number;
  onChange: (v: number) => void;
  placeholder?: string;
  unit?: string;
  hint?: string;
  className?: string;
  /** 만원·10만원 단위 빠른 입력 */
  presets?: NumberPreset[];
}

export default function MoneyInput({
  label,
  value,
  onChange,
  placeholder = '0',
  unit = '원',
  hint,
  className = 'mb-4',
  presets,
}: MoneyInputProps) {
  return (
    <NumberField
      className={className}
      label={label}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      unit={unit}
      thousand
      presets={presets}
      note={hint}
    />
  );
}

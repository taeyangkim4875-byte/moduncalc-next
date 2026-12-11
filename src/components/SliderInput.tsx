'use client';

import { useRef, useCallback } from 'react';
import { trackSliderInteract } from '@/utils/analytics';
import NumberField, { type NumberPreset } from './NumberField';

/**
 * 슬라이더 + 숫자 입력.
 *
 * 예전 구현은 input type="number" 에 flex-1 과 w-full 을 함께 주어 flex 안에 두었다.
 * flex-1 과 w-full 이 서로 다른 기준(flex-basis 0% vs width 100%)으로 폭을 주장하고
 * min-width:auto 까지 겹쳐, 좁은 화면에서 단위(만원·%)가 카드 밖으로 밀려났다.
 * (2026-12-12 모바일 점검에서 82개 페이지가 이 패턴으로 넘쳤다.)
 *
 * 지금은 표시·입력·프리셋·초기화를 NumberField 가 맡는다 — 숫자는 inputMode 로
 * 키패드가 뜨고, 지우기 버튼과 빠른 값이 붙고, 폭은 min-w-0 로 남는 만큼만 쓴다.
 * 이 컴포넌트는 슬라이더 인터랙션 추적(trackId)과 라벨 규칙만 유지한다.
 */
interface SliderInputProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  hint?: string;
  minLabel?: string;
  maxLabel?: string;
  className?: string;
  trackId?: string;
  /** 자주 쓰는 값 (대출 3천·1억 등) */
  presets?: NumberPreset[];
  decimals?: number;
  thousand?: boolean;
}

export default function SliderInput({
  label, value, onChange, min, max, step = 1,
  unit, hint, minLabel, maxLabel, className = 'mb-4', trackId,
  presets, decimals = step % 1 !== 0 ? 1 : 0, thousand = false,
}: SliderInputProps) {
  const moveCount = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  const handleChange = useCallback((v: number) => {
    onChange(v);
    if (!trackId) return;
    moveCount.current++;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      trackSliderInteract(trackId, String(moveCount.current));
      moveCount.current = 0;
    }, 1000);
  }, [onChange, trackId]);

  return (
    <NumberField
      className={className}
      label={label}
      hint={hint}
      value={value}
      onChange={handleChange}
      unit={unit}
      decimals={decimals}
      thousand={thousand}
      presets={presets}
      slider={{ min, max, step, minLabel, maxLabel }}
    />
  );
}

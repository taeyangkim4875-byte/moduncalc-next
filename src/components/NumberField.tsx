'use client';

import { useId, useState } from 'react';
import { usePathname } from 'next/navigation';
import { sanitizeNumberInput, parseNumberInput, formatNumberValue } from '@/utils/numberInput';
import { isEnPath } from '@/utils/locale';

/**
 * 숫자 입력 필드 (금액·비율·무게 공용).
 *
 * 왜 컴포넌트로 묶었나
 * -------------------
 * 사이트의 계산기 100여 곳이 `<input className="flex-1 …"><span>만원</span>` 한 줄을
 * 각자 복사해 쓰고 있었다. 그 사본마다 (1) flex 아이템의 min-width:auto 때문에 좁은
 * 화면에서 카드 밖으로 삐져나갔고, (2) type=number 의 스피너가 모바일에서 자리만
 * 차지했고, (3) 빠른 입력·지우기가 없어 숫자를 하나하나 지워야 했다.
 * 여기 한 곳에서 그 셋을 모두 처리한다.
 *
 * 동작 규칙
 * ---------
 * - 값은 number 로 주고받는다. 화면에 보이는 글자는 내부 상태로 들고 있어서
 *   "3." 처럼 아직 숫자가 아닌 중간 상태에서도 커서가 튀지 않는다.
 *   표시 문자열이 현재 값과 같은 숫자면 그대로 두고, 밖에서 값이 바뀌면(프리셋·초기화)
 *   다시 포맷한다.
 * - type="text" + inputMode 로 숫자 키패드를 띄운다. type=number 는 콤마를 못 넣고
 *   스피너 때문에 폭도 흔들린다.
 * - 잘못된 입력은 조용히 걸러낸다(문자 제거, 소수점 하나만). 에러 메시지로 막지 않는다.
 * - 프리셋은 한 번에 끝나는 값만 둔다(예: 연봉 3,000·5,000만원). 터치 타겟 40px 이상.
 */

export interface NumberPreset {
  label: string;
  value: number;
}

interface NumberFieldProps {
  label?: React.ReactNode;
  /** 라벨 오른쪽에 붙는 작은 안내 (예: 현재 값 요약) */
  hint?: string;
  value: number;
  onChange: (v: number) => void;
  unit?: string;
  placeholder?: string;
  presets?: NumberPreset[];
  /** 프리셋 줄 앞에 붙는 작은 제목 */
  presetsLabel?: string;
  min?: number;
  max?: number;
  /** 소수 허용 자릿수. 0 이면 정수만 */
  decimals?: number;
  /** 천 단위 콤마 표시 */
  thousand?: boolean;
  /** 필드 아래 작은 설명 */
  note?: React.ReactNode;
  className?: string;
  /** 값이 0이 아닐 때 지우기 버튼 */
  clearable?: boolean;
  /** 같은 카드 안의 슬라이더와 묶을 때 */
  slider?: { min: number; max: number; step: number; minLabel?: string; maxLabel?: string };
  ariaLabel?: string;
}

export default function NumberField({
  label,
  hint,
  value,
  onChange,
  unit,
  placeholder = '0',
  presets,
  presetsLabel,
  min,
  max,
  decimals = 0,
  thousand = false,
  note,
  className = '',
  clearable = true,
  slider,
  ariaLabel,
}: NumberFieldProps) {
  const id = useId();
  const isEn = isEnPath(usePathname());
  const quickLabel = presetsLabel ?? (isEn ? 'Quick fill' : '빠른 입력');
  const [text, setText] = useState('');

  const clamp = (n: number) => {
    let v = n;
    if (min !== undefined && v < min) v = min;
    if (max !== undefined && v > max) v = max;
    return v;
  };

  const toText = (n: number) => formatNumberValue(n, thousand, decimals);

  const parsed = parseNumberInput(sanitizeNumberInput(text, decimals));
  // 입력 중인 글자가 지금 값과 같은 숫자를 가리키면 그대로 보여 준다("3." 유지).
  // 금액(thousand)은 글자를 치는 도중에도 콤마를 유지해 자릿수를 읽기 쉽게 한다.
  const display =
    text !== '' && parsed === value
      ? thousand
        ? parsed.toLocaleString(isEn ? 'en-US' : 'ko-KR')
        : text
      : toText(value);

  const handleChange = (raw: string) => {
    const s = sanitizeNumberInput(raw, decimals);
    setText(s);
    // 입력 중에는 범위를 강제하지 않는다("1"→"15" 로 치는 도중에 값이 튀지 않도록).
    // 범위 보정은 포커스를 벗어날 때 commit 에서 한다.
    onChange(parseNumberInput(s));
  };

  const commit = () => {
    if (value < (min ?? -Infinity) || value > (max ?? Infinity)) onChange(clamp(value));
    setText(''); // 다음 렌더에서 값 기준으로 다시 포맷
  };

  const setValue = (n: number) => {
    setText('');
    onChange(clamp(n));
  };

  const activePreset = (p: NumberPreset) => p.value === value;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span className="text-sm font-bold text-[var(--ink)]">{label}</span>
          {hint && <span className="text-xs font-semibold text-[var(--sub)]">{hint}</span>}
        </label>
      )}

      {/* 입력 + 단위. 여백은 필드 안쪽에서 주고, 삐져나감은 min-w-0 로 막는다. */}
      <div className="flex items-center gap-2">
        <div className="flex min-w-0 flex-1 items-center rounded-xl border-[1.5px] border-[var(--line)] bg-white transition-colors focus-within:border-[var(--primary)]">
          <input
            id={id}
            type="text"
            inputMode={decimals > 0 ? 'decimal' : 'numeric'}
            enterKeyHint="done"
            autoComplete="off"
            aria-label={ariaLabel ?? (typeof label === 'string' ? label : undefined)}
            value={display}
            placeholder={placeholder}
            onChange={e => handleChange(e.target.value)}
            onBlur={commit}
            className="min-w-0 flex-1 rounded-xl bg-transparent px-3.5 py-3 text-right text-[17px] font-bold tabular-nums text-[var(--ink)] outline-none placeholder:font-semibold placeholder:text-[var(--sub)]"
          />
          {clearable && value !== 0 && (
            <button
              type="button"
              aria-label={isEn ? 'Clear input' : '입력 지우기'}
              onClick={() => setValue(0)}
              className="mr-1 grid h-9 w-9 flex-none place-items-center rounded-lg border-0 bg-transparent text-[13px] text-[var(--sub)] transition-colors hover:bg-[var(--bg)] hover:text-[var(--ink)] cursor-pointer"
            >
              ✕
            </button>
          )}
          {unit && (
            <span className="flex-none pl-0.5 pr-3.5 text-[13px] font-bold text-[var(--sub)]">{unit}</span>
          )}
        </div>
      </div>

      {presets && presets.length > 0 && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="sr-only">{quickLabel}</span>
          {presets.map(p => {
            const active = activePreset(p);
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => setValue(p.value)}
                aria-pressed={active}
                className={`flex min-h-[40px] items-center rounded-xl border-[1.5px] px-2.5 text-[12px] font-bold transition-all cursor-pointer tabular-nums ${
                  active
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                    : 'border-[var(--line)] bg-white text-[var(--sub)] hover:border-[var(--primary)] hover:text-[var(--primary-dark)]'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      )}

      {slider && (
        <div className="mt-3">
          <input
            type="range"
            min={slider.min}
            max={slider.max}
            step={slider.step}
            value={value}
            aria-label={ariaLabel ?? (typeof label === 'string' ? (isEn ? `${label} slider` : `${label} 슬라이더`) : undefined)}
            onChange={e => setValue(+e.target.value)}
            className="h-6 w-full cursor-pointer"
          />
          {(slider.minLabel || slider.maxLabel) && (
            <div className="mt-0.5 flex justify-between text-[10px] font-semibold text-[var(--sub)]">
              <span>{slider.minLabel}</span>
              <span>{slider.maxLabel}</span>
            </div>
          )}
        </div>
      )}

      {note && <p className="m-0 mt-1.5 text-[11px] leading-snug text-[var(--sub)]">{note}</p>}
    </div>
  );
}

'use client';

/**
 * 옵션 칩 묶음 (활동량·계절·단위·변환 방향 등).
 *
 * 계산기마다 같은 모양의 토글 버튼을 손으로 그려 왔는데, 높이가 py-2 라 32~34px 에
 * 그쳐 모바일에서 옆 버튼을 잘못 누르기 쉬웠다(권장 44px). 여기서는 최소 42px,
 * 두 줄로 접히면 각 칩이 같은 폭을 갖도록 flex-wrap 대신 grid 를 기본으로 쓴다.
 */
interface OptionChipsProps<T extends string | number> {
  label?: React.ReactNode;
  options: { value: T; label: React.ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  /** 한 줄에 놓을 개수. 지정하면 grid, 없으면 내용에 맞춰 흐르는 flex */
  columns?: number;
  className?: string;
}

export default function OptionChips<T extends string | number>({
  label,
  options,
  value,
  onChange,
  columns,
  className = '',
}: OptionChipsProps<T>) {
  return (
    <div className={className}>
      {label && <div className="mb-1 block text-xs font-bold text-[var(--sub)]">{label}</div>}
      <div
        role="group"
        aria-label={typeof label === 'string' ? label : undefined}
        className={columns ? 'grid gap-1.5' : 'flex flex-wrap gap-1.5'}
        style={columns ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : undefined}
      >
        {options.map(o => {
          const active = o.value === value;
          return (
            <button
              key={String(o.value)}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value)}
              className={`min-h-[42px] min-w-0 rounded-xl border-[1.5px] px-2.5 text-[12.5px] font-bold leading-tight transition-all cursor-pointer ${
                active
                  ? 'border-[var(--primary)] bg-[var(--primary-weak)] text-[var(--primary-dark)]'
                  : 'border-[var(--line)] bg-white text-[var(--sub)] hover:border-[var(--primary)]'
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

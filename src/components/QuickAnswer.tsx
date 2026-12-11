/**
 * 첫 화면 즉답 블록.
 *
 * 이 페이지들은 네이버에서 노출은 큰데 클릭이 안 나오는 쪽이다(평수 0.4%,
 * 음력 0.9%). 이유의 절반은 네이버가 자체 위젯으로 답을 해 버린다는 것 —
 * 그래서 페이지 안에서도 '답'을 첫 화면에 먼저 놓는다. 계산기를 만지기 전에
 * 결론 숫자가 보이면, 검색 결과 스니펫과 첫 화면이 같은 이야기를 하게 되고
 * 들어온 사람도 바로 쓸 수 있다.
 *
 * 서버 컴포넌트다. 숫자는 빌드 시점에 HTML로 남아 로봇도 읽는다.
 */

export type QuickAnswerRow = {
  label: string;
  value: string;
};

interface QuickAnswerProps {
  /** 위에 붙는 작은 제목 (기본값 '먼저 답부터') */
  title?: string;
  /** 한두 문장. 핵심 숫자는 <strong> 로 강조해서 넘긴다. */
  lead: React.ReactNode;
  rows?: QuickAnswerRow[];
  note?: string;
}

export default function QuickAnswer({ title = '먼저 답부터', lead, rows, note }: QuickAnswerProps) {
  return (
    <section className="mb-3.5 rounded-[14px] border-[1.5px] border-[var(--primary-weak)] bg-white px-4 py-3.5">
      <div className="text-[10.5px] font-extrabold tracking-wide text-[var(--primary)]">{title}</div>
      <p className="m-0 mt-1 text-[13.5px] leading-relaxed text-[var(--ink)]">{lead}</p>
      {rows && rows.length > 0 && (
        <dl className="m-0 mt-2.5 flex flex-col gap-0 border-t border-[var(--line)]">
          {rows.map(row => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-3 border-b border-[var(--line)] py-1.5 last:border-b-0"
            >
              <dt className="m-0 flex-none text-[12px] font-semibold text-[var(--sub)]">{row.label}</dt>
              <dd className="m-0 text-right text-[12.5px] font-extrabold text-[var(--ink)] tabular-nums">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {note && <p className="m-0 mt-2 text-[11px] leading-snug text-[var(--sub)]">{note}</p>}
    </section>
  );
}

import Link from 'next/link';
import Card from './Card';
import { EN_NOTES } from '@/data/enNotes';

/**
 * 영문 계산기 페이지에 붙는 "How this is calculated" 블록.
 *
 * 영문 계산기는 한국 기준으로 계산하면서도 숫자만 보여주면 왜 그 숫자가 나왔는지
 * 알 수 없습니다. 산식·2026년 기준·공식 확인 경로를 함께 보여 주려고 만들었습니다.
 * 등록되지 않은 경로에서는 아무것도 그리지 않습니다.
 */
export default function EnCalcNote({ route }: { route: string }) {
  const note = EN_NOTES[route];
  if (!note) return null;

  return (
    <Card>
      <h2 className="text-base font-extrabold mb-3">How this is calculated</h2>
      {note.intro && (
        <p className="text-sm text-[#4E5968] leading-relaxed mb-3">{note.intro}</p>
      )}
      {note.formula && note.formula.length > 0 && (
        <div className="bg-[var(--bg)] rounded-xl p-3.5 flex flex-col gap-1 text-[13px] text-[var(--ink)] leading-relaxed mb-3">
          {note.formula.map(line => (
            <div key={line}>{line}</div>
          ))}
        </div>
      )}
      <ul className="list-disc pl-5 flex flex-col gap-2 text-sm text-[#4E5968] leading-relaxed">
        {note.points.map(point => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {note.sources && note.sources.length > 0 && (
        <p className="mt-3 text-[13px] text-[var(--sub)] leading-relaxed">
          Official sources:{' '}
          {note.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ' · '}
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
              >
                {s.name}
              </a>
            </span>
          ))}
          {' — '}
          {note.koPath ? (
            <>
              the Korean version of this calculator is at{' '}
              <Link
                href={note.koPath}
                className="font-bold text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
              >
                moduncalc.com{note.koPath}
              </Link>
              .
            </>
          ) : (
            'rates and thresholds are reviewed against the official notices listed above before each update.'
          )}
        </p>
      )}
    </Card>
  );
}

'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import ShareButtons from '@/components/ShareButtons';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';

const PYEONG_TO_SQM = 3.3058;

/**
 * 원클릭 프리셋.
 *
 * '평수 계산' 검색은 대부분 24·34·44평(공급면적) 아니면 59·84㎡(전용면적) 다섯
 * 숫자 중 하나로 끝난다. 숫자를 직접 입력하게 두면 네이버 자체 변환 위젯과
 * 다를 게 없으니, 가장 많이 찾는 값은 한 번에 눌러 결과를 보게 한다.
 */
const PRESETS: { label: string; value: number; direction: 'toSqm' | 'toPyeong' }[] = [
  { label: '24평', value: 24, direction: 'toSqm' },
  { label: '34평', value: 34, direction: 'toSqm' },
  { label: '44평', value: 44, direction: 'toSqm' },
  { label: '59㎡', value: 59, direction: 'toPyeong' },
  { label: '84㎡', value: 84, direction: 'toPyeong' },
];

export default function PyeongCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const [direction, setDirection] = useState<'toSqm' | 'toPyeong'>('toSqm');
  const [value, setValue] = useState(33);

  const result = direction === 'toSqm'
    ? (value || 0) * PYEONG_TO_SQM
    : (value || 0) / PYEONG_TO_SQM;

  const fmt = (n: number) => parseFloat(n.toFixed(2)).toLocaleString();

  const aptRef = [
    { name: '24평형 (국민주택)', supply: '79㎡', exclusive: '59㎡', desc: '방 2~3개, 신혼부부 선호' },
    { name: '33평형', supply: '109㎡', exclusive: '84㎡', desc: '방 3개, 가장 인기 평형' },
    { name: '43평형', supply: '142㎡', exclusive: '114㎡', desc: '방 4개, 대형 평형' },
    { name: '51평형', supply: '169㎡', exclusive: '135㎡', desc: '방 4~5개, 프리미엄' },
  ];

  return (
    <>
      <Card>
        <SectionTitle num="1">변환 방향</SectionTitle>
        <OptionChips<'toSqm' | 'toPyeong'>
          className="mb-4"
          columns={2}
          value={direction}
          onChange={setDirection}
          options={[
            { value: 'toSqm', label: '평 → ㎡' },
            { value: 'toPyeong', label: '㎡ → 평' },
          ]}
        />
        <NumberField
          className="mb-0"
          label={direction === 'toSqm' ? '평수' : '제곱미터(㎡)'}
          unit={direction === 'toSqm' ? '평' : '㎡'}
          value={value}
          decimals={1}
          presets={
            direction === 'toSqm'
              ? PRESETS.filter(p => p.direction === 'toSqm').map(p => ({ label: p.label, value: p.value }))
              : PRESETS.filter(p => p.direction === 'toPyeong').map(p => ({ label: p.label, value: p.value }))
          }
          onChange={setValue}
          note={
            direction === 'toSqm'
              ? '1평 = 3.3058㎡ 로 계산합니다. 3.3 으로 어림하면 큰 면적에서 1~2㎡ 틀어집니다.'
              : '1㎡ = 0.3025평 입니다. 전용면적 기준으로 보면 광고의 평형보다 작게 나옵니다.'
          }
        />
      </Card>

      <div className="mb-3.5 rounded-[18px] border-[1.5px] border-[var(--primary)] bg-white p-5 shadow-[var(--shadow)]">
        <div className="text-center">
          <div className="text-[11px] font-bold tracking-wide text-[var(--sub)]">변환 결과</div>
          {/* 숫자와 단위를 한 줄에 두되 단위를 작게 — 375px 에서도 크기 숫자가 잘리지 않는다 */}
          <div className="mt-1 flex flex-wrap items-baseline justify-center gap-x-1.5">
            <span className="text-[42px] font-extrabold leading-none tracking-tight text-[var(--primary-dark)] tabular-nums">
              {fmt(result)}
            </span>
            <span className="text-base font-bold text-[var(--sub)]">{direction === 'toSqm' ? '㎡' : '평'}</span>
          </div>
          <div className="mt-2 text-[12.5px] font-semibold text-[var(--sub)]">
            {direction === 'toSqm'
              ? `${fmt(value || 0)}평 = ${fmt(result)}㎡`
              : `${fmt(value || 0)}㎡ = ${fmt(result)}평`}
          </div>
        </div>
      </div>

      <ShareButtons title="평수 변환 결과" />

      <Card>
        <SectionTitle num="📋">평수 ↔ ㎡ 빠른 참조표</SectionTitle>
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="border-b-2 border-[var(--line)]">
              <th className="py-2 text-left text-xs text-[var(--sub)] font-bold">평</th>
              <th className="py-2 text-right text-xs text-[var(--sub)] font-bold">㎡</th>
              <th className="py-2 text-right text-xs text-[var(--sub)] font-bold">평</th>
              <th className="py-2 text-right text-xs text-[var(--sub)] font-bold">㎡</th>
            </tr>
          </thead>
          <tbody>
            {[
              [1, 3.3, 25, 82.6],
              [5, 16.5, 30, 99.2],
              [10, 33.1, 33, 109.1],
              [15, 49.6, 40, 132.2],
              [20, 66.1, 50, 165.3],
            ].map(([p1, s1, p2, s2]) => (
              <tr key={p1} className="border-b border-[var(--line)]">
                <td className="py-2 font-bold">{p1}평</td>
                <td className="py-2 text-right">{s1}㎡</td>
                <td className="py-2 font-bold">{p2}평</td>
                <td className="py-2 text-right">{s2}㎡</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card>
        <SectionTitle num="📋">아파트 평형별 실제 면적</SectionTitle>
        <div className="flex flex-col gap-3">
          {aptRef.map(apt => (
            <div key={apt.name} className="bg-[var(--bg)] rounded-[14px] p-3.5">
              <div className="text-sm font-extrabold mb-1">{apt.name}</div>
              <div className="flex gap-4 text-[12px] text-[var(--sub)]">
                <span>공급: {apt.supply}</span>
                <span>전용: {apt.exclusive}</span>
              </div>
              <div className="text-[11px] text-[#8B95A1] mt-1">{apt.desc}</div>
            </div>
          ))}
        </div>
      </Card>

      {afterResult}
      <Card>
        <h2 className="text-base font-extrabold mb-3">이 계산기는요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed">33평이 몇 제곱미터인지 바로 변환돼요. 부동산 볼 때 필수. 1평 = 3.3058㎡ 기준이에요.</p>
      </Card>

      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
        <div className="flex flex-col gap-4">
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 전용면적과 공급면적의 차이는?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">A. 전용면적은 실제 거주 공간이고, 공급면적은 복도·계단 등 공용면적을 포함한 거예요. 전용면적이 공급면적의 70~80% 정도예요.</div>
          </div>
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 33평형 아파트의 실제 크기는?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">A. 공급면적 109㎡, 전용면적은 약 84㎡(약 25.4평)예요. 방 3개, 화장실 2개 규모입니다.</div>
          </div>
        </div>
      </Card>

      <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
        <div className="bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">
          1평 = 3.3058㎡ 기준으로 계산합니다. 실제 부동산 거래 시에는 등기부등본의 면적을 확인하세요.
        </div>
      </footer>
    </>
  );
}

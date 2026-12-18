'use client';

import { useEffect, useRef } from 'react';
import { getParams, setParams, readNum, clampNum } from '@/utils/params';
import { saveHistory } from '@/utils/calcHistory';

/**
 * 영문 계산기 공용 훅.
 *
 * - useEnParams: 첫 진입 시 주소의 입력값(공유 링크)을 읽어 계산기 상태에 반영한다.
 * - useEnCalcSync: 입력이 바뀔 때마다 주소에 입력값을 남기고(공유 링크가 같은 결과를
 *   다시 열 수 있게) 최근 계산 기록(localStorage)에 결과를 저장한다.
 * - useEnHistoryOnly: 글이나 긴 선택지를 다루는 도구용 — 주소에는 남기지 않고 기록에만 저장.
 *
 * 한국어 계산기는 '계산하기' 버튼을 눌렀을 때 setParams 를 불렀지만, 영문 계산기는
 * 첫 화면부터 결과가 바로 보이는 라이브 계산이라 입력이 멈추면 짧게 디바운스해
 * 같은 일을 한다(기록은 saveHistory 안에서 90초 내 같은 계산기를 한 건으로 합친다).
 */

export function getEnParam(p: Record<string, string>, key: string, min?: number, max?: number): number | undefined {
  const n = readNum(p[key]);
  if (n === undefined) return undefined;
  if (min !== undefined || max !== undefined) {
    return clampNum(n, min ?? -Infinity, max ?? Infinity);
  }
  return n;
}

export function getEnBool(p: Record<string, string>, key: string): boolean | undefined {
  if (!(key in p)) return undefined;
  return p[key] === 'true' || p[key] === '1';
}

export function getEnStr(p: Record<string, string>, key: string): string | undefined {
  if (!(key in p)) return undefined;
  return p[key].slice(0, 80);
}

/** 마운트 시 한 번만 주소의 입력값을 적용한다. */
export function useEnParams(apply: (p: Record<string, string>) => void): void {
  const applied = useRef(false);
  const applyRef = useRef(apply);

  useEffect(() => {
    applyRef.current = apply;
  });

  useEffect(() => {
    if (applied.current) return;
    applied.current = true;
    const p = getParams();
    if (Object.keys(p).length > 0) applyRef.current(p);
  }, []);
}

/**
 * 글이나 긴 선택지를 다루는 도구용 — 주소에는 남기지 않고 최근 계산 기록에만 저장한다.
 * (입력 글이 길면 주소가 지저분해지기 때문)
 */
export function useEnHistoryOnly(
  calcId: string,
  inputs: Record<string, string | number | boolean>,
  primaryOutput: string,
): void {
  const first = useRef(true);
  const serialized = JSON.stringify(inputs);

  useEffect(() => {
    if (!primaryOutput) return;
    if (first.current) { first.current = false; return; }
    const parsed = JSON.parse(serialized) as Record<string, string | number | boolean>;
    const t = setTimeout(() => saveHistory(calcId, parsed, primaryOutput), 450);
    return () => clearTimeout(t);
  }, [calcId, primaryOutput, serialized]);
}

/**
 * 입력값을 주소·프로필·최근 계산 기록에 동기화한다.
 * primaryOutput 이 비어 있으면(아직 결과를 만들 수 없을 때) 기록하지 않는다.
 */
export function useEnCalcSync(
  calcId: string,
  state: Record<string, string | number | boolean>,
  primaryOutput: string,
): void {
  const first = useRef(true);
  const serialized = JSON.stringify(state);

  useEffect(() => {
    if (!primaryOutput) return;
    // 첫 렌더에서는 기본값 그대로 주소를 더럽히지 않고, 사용자가 값을 바꿨을 때만
    // 주소에 남긴다. 단, 이미 주소에 파라미터가 있으면(공유 링크) 그대로 둔다.
    if (first.current) {
      first.current = false;
      if (typeof window === 'undefined' || window.location.search.length <= 1) return;
    }
    const parsed = JSON.parse(serialized) as Record<string, string | number | boolean>;
    const t = setTimeout(() => {
      setParams(parsed, { calcId, primaryOutput });
    }, 450);
    return () => clearTimeout(t);
  }, [calcId, primaryOutput, serialized]);
}

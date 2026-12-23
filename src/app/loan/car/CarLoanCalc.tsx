'use client';

import { useState, useEffect } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import CtaButton from '@/components/CtaButton';
import { won } from '@/utils/format';
import { scrollToResult } from '@/utils/scroll';
import ShareButtons from '@/components/ShareButtons';
import { getParams, setParams, numParam, clampNum } from '@/utils/params';

export default function CarLoanCalc({ afterResult }: { afterResult?: React.ReactNode }) {
  const [price, setPrice] = useState(3000);
  const [carType, setCarType] = useState<'normal'|'light'|'ev'>('normal');
  const [downPay, setDownPay] = useState(500);
  const [rate, setRate] = useState(5.9);
  const [term, setTerm] = useState(48);
  const [result, setResult] = useState<{
    loanAmt: number; monthly: number; totalInt: number; totalRepay: number;
    acqTax: number; eduTax: number; totalTax: number; totalCost: number;
  } | null>(null);
  const [autoCalc, setAutoCalc] = useState(false);

  /* URL 쿼리스트링(외부 시스템)에서 초기값을 복원하는 구간.
     브라우저 전용 값이라 렌더 중에는 읽을 수 없고(정적 프리렌더와 hydration 불일치),
     effect 안에서 state를 채우는 방법뿐이라 아래 두 effect에 한해 규칙을 해제한다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const p = getParams();
    if (!Object.keys(p).length) return;
    const priceV = numParam(p, 'price');
    if (priceV !== undefined) setPrice(priceV);
    if (p.carType) setCarType(p.carType as 'normal'|'light'|'ev');
    const downPayV = numParam(p, 'downPay');
    if (downPayV !== undefined) setDownPay(downPayV);
    const rateV = numParam(p, 'rate');
    if (rateV !== undefined) setRate(rateV);
    const termV = numParam(p, 'term');
    if (termV !== undefined) setTerm(clampNum(termV, 1, 120));
    setAutoCalc(true);
  }, []);

  useEffect(() => {
    if (autoCalc) { calc(); setAutoCalc(false); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoCalc]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function calc() {
    const priceWon = (price || 0) * 10000;
    const downWon = (downPay || 0) * 10000;
    const loanAmt = Math.max(0, priceWon - downWon);

    // 취득세 계산 (2026 기준)
    const acqTaxRate = 0.07; // 일반 승용차 7%
    let acqTax = Math.round(priceWon * acqTaxRate);

    if (carType === 'light') {
      // 경차: 취득세 75만원까지 면제 (2027년까지)
      acqTax = Math.max(0, acqTax - 750000);
    } else if (carType === 'ev') {
      // 전기차: 취득세 140만원까지 면제 (2026년까지)
      acqTax = Math.max(0, acqTax - 1400000);
    }

    // 지방교육세: 취득세의 20% (경차·전기차 면제분 제외 후 계산)
    const eduTax = Math.round(acqTax * 0.2);
    const totalTax = acqTax + eduTax;

    // 할부 계산 (원리금균등)
    const r = (rate || 0) / 100 / 12;
    let monthly: number, totalInt: number;
    if (r > 0 && loanAmt > 0 && term > 0) {
      monthly = loanAmt * r * Math.pow(1 + r, term) / (Math.pow(1 + r, term) - 1);
      totalInt = monthly * term - loanAmt;
    } else {
      // 기간(term)이 0이면 위 분모가 0이 돼 Infinity·NaN 이 나온다 — 무이자 분할로 빠진다.
      monthly = term > 0 ? loanAmt / term : 0;
      totalInt = 0;
    }

    const totalRepay = loanAmt + totalInt;
    const totalCost = priceWon + totalTax + totalInt;

    setResult({ loanAmt, monthly: Math.round(monthly), totalInt: Math.round(totalInt), totalRepay: Math.round(totalRepay), acqTax, eduTax, totalTax, totalCost: Math.round(totalCost) });
    setParams({ price, carType, downPay, rate, term });
    scrollToResult();
  }

  return (
    <>
      <Card>
        <SectionTitle num="1">차량 정보</SectionTitle>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">차량 가격 <span className="text-xs text-[var(--sub)] font-medium ml-1">{price.toLocaleString()}만원</span></label>
          <div className="flex items-center gap-2.5">
            <input type="number" value={price || ''} onChange={e => setPrice(+e.target.value)} className="flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]" />
            <span className="text-sm font-bold text-[var(--sub)]">만원</span>
          </div>
          <input type="range" min={500} max={15000} step={100} value={price} onChange={e => setPrice(+e.target.value)} className="w-full mt-3.5" />
        </div>
        <div className="mb-0">
          <label className="block text-sm font-bold mb-2">차량 유형</label>
          <div className="flex gap-2">
            {([['normal', '일반 승용차'], ['light', '경차'], ['ev', '전기차']] as const).map(([v, l]) => (
              <button key={v} onClick={() => setCarType(v)} className={`flex-1 py-2.5 border-[1.5px] rounded-xl text-sm font-bold cursor-pointer transition-all ${carType === v ? 'bg-[var(--primary-weak)] border-[var(--primary)] text-[var(--primary-dark)]' : 'bg-white border-[var(--line)] text-[var(--sub)]'}`}>{l}</button>
            ))}
          </div>
          {carType === 'light' && <div className="text-xs text-[var(--green)] font-semibold mt-2">경차: 취득세 75만원까지 면제</div>}
          {carType === 'ev' && <div className="text-xs text-[var(--green)] font-semibold mt-2">전기차: 취득세 140만원까지 면제</div>}
        </div>
      </Card>

      <Card>
        <SectionTitle num="2">할부 조건</SectionTitle>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">선수금(다운페이) <span className="text-xs text-[var(--sub)] font-medium ml-1">{downPay.toLocaleString()}만원</span></label>
          <div className="flex items-center gap-2.5">
            <input type="number" value={downPay || ''} onChange={e => setDownPay(+e.target.value)} className="flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]" />
            <span className="text-sm font-bold text-[var(--sub)]">만원</span>
          </div>
          <input type="range" min={0} max={Math.max(price, 100)} step={50} value={downPay} onChange={e => setDownPay(+e.target.value)} className="w-full mt-3.5" />
          <div className="text-xs text-[var(--sub)] mt-1">할부 원금: {Math.max(0, (price || 0) - (downPay || 0)).toLocaleString()}만원</div>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2">할부 이자율 (연)</label>
          <div className="flex items-center gap-2.5">
            <input type="number" value={rate || ''} min={0} max={20} step={0.1} onChange={e => setRate(+e.target.value)} className="flex-1 py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-base font-bold outline-none focus:border-[var(--primary)]" />
            <span className="text-sm font-bold text-[var(--sub)]">%</span>
          </div>
          <div className="text-xs text-[var(--sub)] mt-1">캐피탈사 5~8%, 은행 4~6%, 무이자 0%</div>
        </div>
        <div className="mb-0">
          <label className="block text-sm font-bold mb-2">할부 기간</label>
          <select value={term} onChange={e => setTerm(+e.target.value)} className="w-full py-3 px-3.5 border-[1.5px] border-[var(--line)] rounded-xl text-[15px] font-bold outline-none appearance-none bg-white">
            <option value={12}>12개월 (1년)</option>
            <option value={24}>24개월 (2년)</option>
            <option value={36}>36개월 (3년)</option>
            <option value={48}>48개월 (4년)</option>
            <option value={60}>60개월 (5년)</option>
            <option value={72}>72개월 (6년)</option>
          </select>
        </div>
      </Card>

      {result && (
        <div id="calc-result">
          <div className="text-lg font-extrabold mt-4 mb-3 px-1">할부 납입 정보</div>
          <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
            <span className="inline-flex text-[11px] font-extrabold py-1 px-2.5 rounded-lg mb-2.5 bg-[var(--primary-weak)] text-[var(--primary-dark)]">원리금균등 · {term}개월</span>
            <div className="text-center py-2">
              <div className="text-sm font-bold text-[var(--sub)]">월 납입액</div>
              <div className="text-[38px] font-extrabold text-[var(--primary-dark)] tracking-tight">{won(result.monthly)}</div>
            </div>
            <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2.5 text-[13.5px]">
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">할부 원금</span><span className="font-bold">{won(result.loanAmt)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">총 이자</span><span className="font-bold text-[#E5484D]">{won(result.totalInt)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">총 상환액</span><span className="font-bold">{won(result.totalRepay)}</span></div>
            </div>
          </div>

          <div className="text-lg font-extrabold mt-4 mb-3 px-1">취등록세</div>
          <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5">
            <div className="flex flex-col gap-2.5 text-[13.5px]">
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">취득세 (7%){carType !== 'normal' ? ' - 감면' : ''}</span><span className="font-bold">{won(result.acqTax)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--sub)] font-semibold">지방교육세 (취득세×20%)</span><span className="font-bold">{won(result.eduTax)}</span></div>
              <div className="flex justify-between border-t border-[var(--line)] pt-2"><span className="font-extrabold">취등록세 합계</span><span className="font-extrabold">{won(result.totalTax)}</span></div>
            </div>
          </div>

          <div className="bg-[var(--primary-weak)] rounded-xl p-4 text-center mb-3.5">
            <div className="text-xs text-[var(--primary-dark)] font-bold">총 구매 비용 (차량가 + 취등록세 + 이자)</div>
            <div className="text-2xl font-extrabold text-[var(--primary-dark)]">{won(result.totalCost)}</div>
          </div>
        </div>
      )}
      {result && <ShareButtons title="자동차 할부 계산" />}

      {!result && <Card className="text-center text-[var(--sub)] text-sm py-8">버튼을 누르면 할부 납입액과 취등록세를 계산해 드려요.</Card>}

      {afterResult}
      <Card>
        <h2 className="text-base font-extrabold mb-2">이 계산기는요</h2>
        <p className="text-sm text-[#4E5968] leading-relaxed">자동차 할부 월 납입액이 궁금하면 여기서 바로 계산해보세요. 취등록세까지 포함이에요.</p>
      </Card>
      <Card>
        <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
        <div className="flex flex-col gap-4">
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 무이자 할부는 정말 이자가 0원인가요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 이자는 0%이지만 차량 할인이 적거나 없는 경우가 많아요. 현금 구매 할인이랑 비교해보세요.</div></div>
          <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 할부 기간은 몇 개월이 적당한가요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 보통 36~48개월을 많이 선택해요. 60개월 넘으면 총 이자가 꽤 커지거든요.</div></div>
        </div>
      </Card>

      <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
        <div className="bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">
          추정치입니다. 실제 할부 조건은 금융사·딜러마다 다르며, 공채 매입비·보험료 등 부대비용은 별도입니다.
        </div>
      </footer>

      <CtaButton label="할부 납입액 계산하기" onClick={calc} />
    </>
  );
}

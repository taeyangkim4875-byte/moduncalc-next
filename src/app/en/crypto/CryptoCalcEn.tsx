'use client';

import { useState } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultShare from '@/components/ResultShare';
import { getEnParam, getEnStr, useEnParams, useEnCalcSync } from '@/utils/enCalc';

type InputMode = 'quantity' | 'investment';

export default function CryptoCalcEn() {
  const [inputMode, setInputMode] = useState<InputMode>('investment');
  const [buyPrice, setBuyPrice] = useState('50000000');
  const [currentPrice, setCurrentPrice] = useState('55000000');
  const [quantity, setQuantity] = useState('0.02');
  const [investment, setInvestment] = useState('1000000');
  const [feeRate, setFeeRate] = useState('0.05');

  useEnParams(p => {
    const m = getEnStr(p, 'inputMode'); if (m === 'quantity' || m === 'investment') setInputMode(m);
    const a = getEnParam(p, 'buyPrice', 0, 1e12); if (a !== undefined) setBuyPrice(String(a));
    const b = getEnParam(p, 'currentPrice', 0, 1e12); if (b !== undefined) setCurrentPrice(String(b));
    const c = getEnParam(p, 'quantity', 0, 1e9); if (c !== undefined) setQuantity(String(c));
    const d = getEnParam(p, 'investment', 0, 1e12); if (d !== undefined) setInvestment(String(d));
    const e = getEnParam(p, 'feeRate', 0, 10); if (e !== undefined) setFeeRate(String(e));
  });

  const buy = +buyPrice || 0;
  const current = +currentPrice || 0;
  const fee = +feeRate || 0;

  const qty = inputMode === 'quantity'
    ? (+quantity || 0)
    : buy > 0 ? (+investment || 0) / buy : 0;

  const investmentAmount = inputMode === 'investment' ? (+investment || 0) : qty * buy;
  const currentValue = qty * current;
  const buyFee = investmentAmount * (fee / 100);
  const sellFee = currentValue * (fee / 100);
  const totalFee = buyFee + sellFee;
  const grossPL = currentValue - investmentAmount;
  const netPL = grossPL - totalFee;
  const returnRate = investmentAmount > 0 ? (grossPL / investmentAmount) * 100 : 0;
  const netReturnRate = investmentAmount > 0 ? (netPL / investmentAmount) * 100 : 0;

  const isProfit = netPL >= 0;

  useEnCalcSync('/en/crypto', { inputMode, buyPrice: buy, currentPrice: current, quantity, investment, feeRate: fee }, buy > 0 && current > 0 ? `Net P&L ${Math.round(netPL).toLocaleString()} KRW (${netReturnRate.toFixed(2)}%)` : '');
  const summary = `Buy ${buy.toLocaleString()} → now ${current.toLocaleString()} · ${qty.toFixed(4)} units → net ${Math.round(netPL).toLocaleString()} KRW (${netReturnRate.toFixed(2)}%)`;

  return (
    <>
      <Card className="!p-3">
        <OptionChips<InputMode>
          columns={2}
          value={inputMode}
          onChange={setInputMode}
          options={[
            { value: 'investment', label: 'By Investment' },
            { value: 'quantity', label: 'By Quantity' },
          ]}
        />
      </Card>

      <Card>
        <SectionTitle num="1">Trade Details</SectionTitle>
        <div className="flex flex-col gap-4">
          <NumberField label="Buy Price (per unit)" value={buy} onChange={v => setBuyPrice(String(v))} unit="₩" thousand min={0} max={1e12} placeholder="e.g. 50000000" presets={[{ label: '₩1M', value: 1_000_000 }, { label: '₩50M', value: 50_000_000 }, { label: '₩100M', value: 100_000_000 }]} />
          {inputMode === 'quantity' ? (
            <NumberField label="Quantity" value={+quantity || 0} onChange={v => setQuantity(String(v))} unit="units" decimals={4} min={0} max={1e9} placeholder="e.g. 0.5" presets={[{ label: '0.01', value: 0.01 }, { label: '0.05', value: 0.05 }, { label: '0.1', value: 0.1 }]} />
          ) : (
            <NumberField label="Total Investment" value={+investment || 0} onChange={v => setInvestment(String(v))} unit="₩" thousand min={0} max={1e12} placeholder="e.g. 1000000" presets={[{ label: '₩500K', value: 500_000 }, { label: '₩1M', value: 1_000_000 }, { label: '₩5M', value: 5_000_000 }, { label: '₩10M', value: 10_000_000 }]} />
          )}
          <NumberField label="Current Price (per unit)" value={current} onChange={v => setCurrentPrice(String(v))} unit="₩" thousand min={0} max={1e12} placeholder="e.g. 55000000" presets={[{ label: '₩50M', value: 50_000_000 }, { label: '₩60M', value: 60_000_000 }, { label: '₩100M', value: 100_000_000 }]} />
          <NumberField label="Fee Rate" value={fee} onChange={v => setFeeRate(String(v))} unit="%" decimals={3} min={0} max={10} presets={[{ label: '0.01%', value: 0.01 }, { label: '0.04%', value: 0.04 }, { label: '0.05%', value: 0.05 }, { label: '0.1%', value: 0.1 }]} />
        </div>
      </Card>

      {/* Result */}
      <Card className="!p-5">
        <div className="text-center mb-3">
          <div className="text-xs font-bold text-[var(--sub)] mb-1">Net Profit (After Fees)</div>
          <div className={`text-[40px] font-extrabold tracking-tight leading-none tabular-nums ${isProfit ? 'text-[#10B981]' : 'text-[#E5484D]'}`}>
            {isProfit ? '+' : ''}{Math.round(netPL).toLocaleString()}
          </div>
          <div className={`text-lg font-bold mt-1 ${isProfit ? 'text-[#10B981]' : 'text-[#E5484D]'}`}>
            {isProfit ? '+' : ''}{netReturnRate.toFixed(2)}%
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          {[
            { label: 'Investment', value: Math.round(investmentAmount).toLocaleString() },
            { label: 'Quantity', value: qty > 0 ? qty.toFixed(8) : '0' },
            { label: 'Current Value', value: Math.round(currentValue).toLocaleString() },
            { label: 'Return (before fees)', value: `${returnRate >= 0 ? '+' : ''}${returnRate.toFixed(2)}%` },
            { label: 'Gross P&L', value: `${grossPL >= 0 ? '+' : ''}${Math.round(grossPL).toLocaleString()}` },
            { label: 'Total Fees', value: `-${Math.round(totalFee).toLocaleString()}` },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg)] px-3 py-2.5">
              <span className="text-[13px] font-semibold">{item.label}</span>
              <span className="text-[13px] font-bold tabular-nums">{item.value}</span>
            </div>
          ))}
        </div>
        <ResultShare title="Crypto Profit Calculator" summary={summary} />
      </Card>

      {/* Korean Exchange Fees */}
      <Card>
        <SectionTitle num="2">Korean Exchange Fee Comparison</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[12.5px]">
            <thead>
              <tr className="border-b-2 border-[var(--line)]">
                <th className="py-2 text-left text-[var(--sub)] font-bold">Exchange</th>
                <th className="py-2 text-right text-[var(--sub)] font-bold">Fee</th>
                <th className="py-2 text-right text-[var(--sub)] font-bold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Upbit (업비트)', '0.05%', '#1 in Korea by volume'],
                ['Bithumb (빗썸)', '0.04%', '0.01% with coupons'],
                ['Coinone (코인원)', '0.20%', 'Tiered pricing'],
                ['Korbit (코빗)', '0.20%', 'Tiered pricing'],
                ['Binance', '0.10%', '25% off with BNB'],
              ].map(([name, fee, note]) => (
                <tr key={name as string} className="border-b border-[var(--line)]">
                  <td className="py-1.5 font-semibold">{name}</td>
                  <td className="py-1.5 text-right font-bold">{fee}</td>
                  <td className="py-1.5 text-right text-[var(--sub)]">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Guide */}
      <Card>
        <h2 className="text-base font-extrabold mb-3">Crypto Investment Guide</h2>
        <div className="text-sm text-[#4E5968] leading-relaxed flex flex-col gap-3">
          <p><b>Crypto Tax in Korea:</b> Cryptocurrency taxation has been postponed multiple times and was scheduled for 2027, but further delays are possible. When implemented, gains exceeding 2.5 million KRW per year will be taxed at 22% (including local tax). Foreign exchange users must also report.</p>
          <p><b>Korean Exchanges:</b> Upbit is the largest Korean exchange by trading volume, followed by Bithumb. Korean exchanges require real-name bank accounts (실명확인 계좌) linked to the exchange. Foreign nationals may face restrictions on opening KRW trading accounts.</p>
          <p><b>Investment Risks:</b> Cryptocurrency is extremely volatile and you may lose your entire investment. Only invest money you can afford to lose. Avoid leverage/margin trading as a beginner. Diversify your portfolio and beware of phishing scams - only use official exchange websites and apps.</p>
        </div>
      </Card>

      {/* FAQ */}
      <Card>
        <h2 className="text-base font-extrabold mb-3">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-4">
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. Is cryptocurrency taxed in Korea?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">A. Crypto taxation has been postponed multiple times. Originally set for 2027, further delays are possible. When implemented, gains over 2.5 million KRW/year will be taxed at 22%.</div>
          </div>
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. What are the fees on Korean exchanges?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">A. Upbit charges 0.05%, Bithumb 0.04% (as low as 0.01% with coupons), Coinone 0.2%, and Binance 0.1%. Fees vary by exchange and payment method.</div>
          </div>
          <div>
            <div className="text-sm font-bold text-[var(--ink)] mb-1">Q. How is the return calculated?</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">A. Return = (Current Price - Buy Price) / Buy Price x 100. Net profit deducts both buy-side and sell-side transaction fees from the gross profit.</div>
          </div>
        </div>
      </Card>

      <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
        <div className="bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">
          Results are for reference only. Actual returns may differ due to exchange fee policies, slippage, and taxes. Investment decisions are your own responsibility.
        </div>
      </footer>
    </>
  );
}

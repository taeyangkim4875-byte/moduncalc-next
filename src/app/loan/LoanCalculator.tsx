'use client';
import { useState, useEffect, useRef } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import CtaButton from '@/components/CtaButton';
import SliderInput from '@/components/SliderInput';
import OptionChips from '@/components/OptionChips';
import ResultRow from '@/components/ResultRow';
import ResultShare from '@/components/ResultShare';
import RealityLine from '@/components/RealityLine';
import { won } from '@/utils/format';
import { scrollToResult } from '@/utils/scroll';
import ShareButtons from '@/components/ShareButtons';
import { getParamsWithProfile, setParams, readNum, clampNum } from '@/utils/params';
import { calcLoan } from '@/utils/loan';
import LoanExtras from './LoanExtras';
import ChainBanner from '@/components/ChainBanner';
import JourneyBreadcrumb from '@/components/JourneyBreadcrumb';
import ProfileBanner from '@/components/ProfileBanner';
import MissingBenefits from '@/components/MissingBenefits';
import { clearProfileKeys } from '@/utils/profile';
import SavePrompt from '@/components/SavePrompt';
import NextStepCards from '@/components/NextStepCards';
import ModeToggle from '@/components/ModeToggle';
import TrustBadge from '@/components/TrustBadge';
import EmbedCode from '@/components/EmbedCode';
import { trackCalcComplete, trackPrefillUsed } from '@/utils/analytics';

export default function LoanCalculator({ afterResult }: { afterResult?: React.ReactNode }){
  const [amount,setAmount]=useState(30000);
  const [rate,setRate]=useState(3.5);
  const [term,setTerm]=useState(30);
  const [grace,setGrace]=useState(0);
  const [result,setResult]=useState<{eq:{monthly:number;totalInt:number;total:number};pr:{first:number;last:number;totalInt:number;total:number};graceInt:number;saving:number}|null>(null);
  const [autoCalc,setAutoCalc]=useState(false);
  const [profileFilled, setProfileFilled] = useState<string[]>([]);
  const calcSource = useRef<'manual'|'chain'|'profile'>('manual');

  /* URL 쿼리스트링(외부 시스템)에서 초기값을 복원하는 구간.
     브라우저 전용 값이라 렌더 중에는 읽을 수 없고(정적 프리렌더와 hydration 불일치),
     effect 안에서 state를 채우는 방법뿐이라 아래 두 effect에 한해 규칙을 해제한다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(()=>{
    const { params: p, profileKeys } = getParamsWithProfile();
    if(!Object.keys(p).length)return;
    const amountParam = readNum(p.amount);
    const rateParam = readNum(p.rate);
    const termParam = readNum(p.term);
    const graceParam = readNum(p.grace);
    if(amountParam !== undefined)setAmount(clampNum(amountParam, 0, 100000));
    if(rateParam !== undefined)setRate(clampNum(rateParam, 0, 30));
    if(termParam !== undefined)setTerm(clampNum(termParam, 1, 50));
    if(graceParam !== undefined)setGrace(clampNum(graceParam, 0, 120));
    const filled = profileKeys.filter(k => ['amount', 'rate', 'term'].includes(k));
    setProfileFilled(filled);
    trackPrefillUsed(filled);
    calcSource.current = filled.length > 0 ? 'profile' : 'chain';
    setAutoCalc(true);
  },[]);

  useEffect(()=>{
    if(autoCalc){calc();setAutoCalc(false);}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[autoCalc]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function calc() {
    const plan = calcLoan(amount, rate, term, grace);
    setResult({
      eq: { monthly: plan.eqMonthly, totalInt: plan.eqTotalInterest, total: plan.eqTotal },
      pr: { first: plan.prFirst, last: plan.prLast, totalInt: plan.prTotalInterest, total: plan.prTotal },
      graceInt: plan.graceInterest,
      saving: plan.saving,
    });
    setParams({amount,rate,term,grace}, { primaryOutput: `월 ${won(plan.eqMonthly)}` });
    trackCalcComplete('loan', `월 ${won(plan.eqMonthly)}`, calcSource.current);
    calcSource.current = 'manual';
    scrollToResult();
  }

  return(<>
    <ChainBanner />
    <JourneyBreadcrumb currentHref="/loan" />
    <ProfileBanner
      filledKeys={profileFilled}
      onReset={() => {
        clearProfileKeys(profileFilled);
        setProfileFilled([]);
        setResult(null);
        setAmount(30000); setRate(3.5); setTerm(30); setGrace(0);
      }}
    />
    <ModeToggle forwardHref="/loan" reverseHref="/loan/reverse" mode="forward" forwardLabel="대출금 → 월 상환액" reverseLabel="월 상환액 → 대출 한도" />
    <TrustBadge />
    <Card><SectionTitle num="1">대출 정보 입력</SectionTitle>
      <SliderInput
        label="대출 금액"
        hint={`${amount>=10000?`${Math.floor(amount/10000)}억${amount%10000?` ${(amount%10000).toLocaleString()}만`:''}`:amount.toLocaleString()+'만'}원`}
        value={amount}
        onChange={v=>setAmount(v||0)}
        min={0}
        max={100000}
        step={500}
        unit="만원"
        thousand
        trackId="loan.amount"
        presets={[
          { label: '3,000만', value: 3000 },
          { label: '5,000만', value: 5000 },
          { label: '1억', value: 10000 },
          { label: '2억', value: 20000 },
          { label: '3억', value: 30000 },
        ]}
      />
      <SliderInput
        label="연 이자율"
        value={rate}
        onChange={v=>setRate(v||0)}
        min={0}
        max={20}
        step={0.1}
        unit="%"
        trackId="loan.rate"
        presets={[
          { label: '3%', value: 3 },
          { label: '4%', value: 4 },
          { label: '5%', value: 5 },
          { label: '6%', value: 6 },
        ]}
      />
      <div className="mb-4">
        <OptionChips<string>
          label="대출 기간"
          columns={4}
          value={String(term)}
          onChange={v=>setTerm(Number(v))}
          options={[5,10,15,20,25,30].map(y=>({ value: String(y), label: `${y}년` }))}
        />
      </div>
      <div className="mb-0">
        <OptionChips<string>
          label="거치기간"
          columns={4}
          value={String(grace)}
          onChange={v=>setGrace(Number(v))}
          options={[
            { value: '0', label: '없음' },
            { value: '6', label: '6개월' },
            { value: '12', label: '1년' },
            { value: '24', label: '2년' },
          ]}
        />
      </div>
    </Card>
    {result&&<div id="calc-result">
      <div className="text-lg font-extrabold mt-4 mb-3 px-1">상환 비교</div>
      <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
        <span className="inline-flex text-[11px] font-extrabold py-1 px-2.5 rounded-lg mb-2.5 bg-[var(--primary-weak)] text-[var(--primary-dark)]">원리금균등상환</span>
        <div className="text-sm text-[var(--sub)] mb-1">매월 동일한 금액 납부</div>
        <div className="text-3xl font-extrabold tracking-tight">{won(result.eq.monthly)}<span className="text-base font-bold ml-1">/월</span></div>
        <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2">
          <ResultRow label="총 이자" value={won(result.eq.totalInt)} color="#E5484D" />
          <ResultRow label="총 상환액" value={won(result.eq.total)} />
        </div>
        <RealityLine amount={result.eq.monthly} label="월 상환액" />
      </div>
      <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-transparent">
        <span className="inline-flex text-[11px] font-extrabold py-1 px-2.5 rounded-lg mb-2.5 bg-[var(--violet-weak)] text-[var(--violet)]">원금균등상환</span>
        <div className="text-sm text-[var(--sub)] mb-1">매월 줄어드는 금액 납부</div>
        <div className="text-3xl font-extrabold tracking-tight">{won(result.pr.first)}<span className="text-base font-bold ml-1">/첫 달</span></div>
        <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2">
          <ResultRow label="마지막 달" value={won(result.pr.last)} />
          <ResultRow label="총 이자" value={won(result.pr.totalInt)} color="#E5484D" />
          <ResultRow label="총 상환액" value={won(result.pr.total)} />
        </div>
      </div>
      {result.saving>0&&<div className="bg-[var(--green-weak)] rounded-xl p-3.5 text-center mb-3.5">
        <div className="text-xs font-bold text-[var(--green)]">원금균등이 이자 절감</div>
        <div className="text-xl font-extrabold text-[var(--green)]">{won(result.saving)} 절약</div>
      </div>}
      <ResultShare
        title="대출 상환"
        summary={`대출 ${amount.toLocaleString()}만원 · 연 ${rate}% · ${term}년 → 월 ${won(result.eq.monthly)}`}
      />
      {grace>0&&<div className="text-xs text-[var(--sub)] text-center">거치기간 {grace}개월 이자: {won(result.graceInt)}</div>}
    </div>}
    {afterResult}
    {result && <LoanExtras key={`${amount}-${rate}-${term}-${grace}`} amount={amount} rate={rate} term={term} grace={grace} />}
    {result && <MissingBenefits route="/loan" amount={amount} />}
    {result && <NextStepCards from="/loan" outputs={{ amount }} />}
    <SavePrompt />
    {result && <ShareButtons title="대출 상환 비교" />}
    <EmbedCode href="/loan" />
    {!result&&<Card className="text-center text-[var(--sub)] text-sm py-8">버튼을 누르면 상환 방식별 납입액을 비교해 드려요.</Card>}
    <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
      <div className="mt-3.5 bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">실제 대출 금리·조건은 금융기관마다 다릅니다. 참고용으로만 활용하세요.</div>
    </footer>
    <Card>
      <h2 className="text-base font-extrabold mb-3">원리금균등 vs 원금균등, 뭐가 나을까</h2>
      <div className="text-sm text-[#4E5968] leading-relaxed flex flex-col gap-2.5">
        <p>대출 받을 때 원리금균등이 나은지 원금균등이 나은지 항상 헷갈리잖아요. 총 이자 차이가 생각보다 커요.</p>
        <p>원리금균등은 매달 같은 금액을 내니까 계획 세우기 편해요. 근데 총 이자를 더 많이 내게 됩니다. 원금균등은 처음에 많이 내고 점점 줄어드는 방식인데, 총 이자는 확실히 적어요.</p>
        <p>3억원 30년 대출이면 두 방식의 이자 차이가 수백만원 이상 나거든요. 초반에 여유가 있으면 원금균등이 유리하고, 월 납입액을 일정하게 맞추고 싶으면 원리금균등을 선택하면 됩니다. 위에서 직접 비교해보세요.</p>
      </div>
    </Card>
    <Card>
      <h2 className="text-base font-extrabold mb-3">대출할 때 궁금한 것들</h2>
      <div className="flex flex-col gap-4">
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">결국 어떤 방식이 이득인가요?</div><div className="text-sm text-[#4E5968] leading-relaxed">총 이자만 보면 원금균등이 확실히 유리해요. 근데 초반에 납입액이 커서 생활비가 빠듯할 수 있거든요. 본인 소득 상황에 맞춰서 고르는 게 맞아요. 솔직히 여유가 되면 원금균등 추천합니다.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">거치기간은 쓰는 게 좋나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">거치기간 동안은 이자만 내니까 월 부담이 적어 보여요. 근데 그 기간 동안 원금이 안 줄어드니까 이자가 계속 쌓여요. 아쉽긴 하지만, 꼭 필요한 경우가 아니면 거치기간 없이 바로 상환 시작하는 게 낫습니다.</div></div>
      </div>
    </Card>

    <CtaButton label="월 납입액 계산하기" onClick={calc}/>
  </>);
}

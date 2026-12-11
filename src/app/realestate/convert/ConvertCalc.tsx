'use client';
import { useState, useEffect } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import CtaButton from '@/components/CtaButton';
import { won } from '@/utils/format';
import { scrollToResult } from '@/utils/scroll';
import ShareButtons from '@/components/ShareButtons';
import { getParamsWithProfile, setParams, readNum, clampNum } from '@/utils/params';
import RentExtras from './RentExtras';
import ChainBanner from '@/components/ChainBanner';
import JourneyBreadcrumb from '@/components/JourneyBreadcrumb';
import ProfileBanner from '@/components/ProfileBanner';
import SavePrompt from '@/components/SavePrompt';
import NextStepCards from '@/components/NextStepCards';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';

export default function ConvertCalc({ afterResult }: { afterResult?: React.ReactNode }){
  const [dir,setDir]=useState<'j2m'|'m2j'>('j2m');
  const [jeonse,setJeonse]=useState(30000);
  const [deposit,setDeposit]=useState(5000);
  const [rent,setRent]=useState(50);
  const [rate,setRate]=useState(4.5);
  const [result,setResult]=useState<{value:number;label:string;annual:number}|null>(null);
  const [autoCalc,setAutoCalc]=useState(false);
  const [profileFilled, setProfileFilled] = useState<string[]>([]);

  /* URL 쿼리스트링(외부 시스템)에서 초기값을 복원하는 구간.
     브라우저 전용 값이라 렌더 중에는 읽을 수 없고(정적 프리렌더와 hydration 불일치),
     effect 안에서 state를 채우는 방법뿐이라 아래 두 effect에 한해 규칙을 해제한다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(()=>{
    const { params: p, profileKeys } = getParamsWithProfile();
    if(!Object.keys(p).length)return;
    if(p.dir === 'j2m' || p.dir === 'm2j')setDir(p.dir);
    const jeonseParam = readNum(p.jeonse);
    const depositParam = readNum(p.deposit);
    const rentParam = readNum(p.rent);
    const rateParam = readNum(p.rate);
    if(jeonseParam !== undefined)setJeonse(clampNum(jeonseParam, 0, 500000));
    if(depositParam !== undefined)setDeposit(clampNum(depositParam, 0, 500000));
    if(rentParam !== undefined)setRent(clampNum(rentParam, 0, 1000));
    if(rateParam !== undefined)setRate(clampNum(rateParam, 0, 30));
    setProfileFilled(profileKeys.filter(k => ['jeonse','deposit'].includes(k)));
    setAutoCalc(true);
  },[]);

  useEffect(()=>{
    if(autoCalc){calc();setAutoCalc(false);}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[autoCalc]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function calc() {
    if(dir==='j2m'){
      const monthly=(jeonse-deposit)*10000*rate/100/12;
      setResult({value:monthly,label:'월세',annual:monthly*12});
      setParams({dir,jeonse,deposit,rate}, { primaryOutput: won(monthly) });
      scrollToResult();
    }else{
      const r=rate>0?rate/100:0.01;
      const total=deposit*10000+rent*10000*12/r;
      setResult({value:total,label:'전세 환산금',annual:rent*10000*12});
      setParams({dir,deposit,rent,rate}, { primaryOutput: won(total) });
      scrollToResult();
    }
  }

  return(<>
    <ChainBanner />
    <JourneyBreadcrumb currentHref="/realestate/convert" />
    <ProfileBanner filledKeys={profileFilled} />
    <Card><SectionTitle num="1">전환 정보</SectionTitle>
      <OptionChips<'j2m' | 'm2j'>
        className="mb-4"
        label="전환 방향"
        columns={2}
        value={dir}
        onChange={setDir}
        options={[
          { value: 'j2m', label: '전세 → 월세' },
          { value: 'm2j', label: '월세 → 전세' },
        ]}
      />
      {dir==='j2m'?<>
        <NumberField
          className="mb-4"
          label="전세보증금"
          unit="만원"
          thousand
          value={jeonse}
          onChange={setJeonse}
          presets={[{label:'1억',value:10000},{label:'2억',value:20000},{label:'3억',value:30000},{label:'5억',value:50000}]}
        />
        <NumberField
          className="mb-4"
          label="월세 보증금"
          unit="만원"
          thousand
          value={deposit}
          onChange={setDeposit}
          presets={[{label:'500만',value:500},{label:'1,000만',value:1000},{label:'2,000만',value:2000},{label:'5,000만',value:5000}]}
        />
      </>:<>
        <NumberField
          className="mb-4"
          label="보증금"
          unit="만원"
          thousand
          value={deposit}
          onChange={setDeposit}
          presets={[{label:'500만',value:500},{label:'1,000만',value:1000},{label:'2,000만',value:2000},{label:'5,000만',value:5000}]}
        />
        <NumberField
          className="mb-4"
          label="월세"
          unit="만원"
          thousand
          value={rent}
          onChange={setRent}
          presets={[{label:'50만',value:50},{label:'70만',value:70},{label:'100만',value:100},{label:'150만',value:150}]}
        />
      </>}
      <NumberField
        className="mb-0"
        label="전환율"
        unit="%"
        decimals={1}
        value={rate}
        onChange={setRate}
        presets={[{label:'2.5%',value:2.5},{label:'3%',value:3},{label:'3.5%',value:3.5},{label:'4%',value:4},{label:'5%',value:5}]}
        note="법정 상한은 한국은행 기준금리 + 2%p입니다. 보증금을 늘리면 월세가 그만큼 줄어듭니다."
      />
    </Card>
    {result&&<div id="calc-result" className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
      <div className="text-center py-2">
        <div className="text-sm font-bold text-[var(--sub)]">{result.label}</div>
        <div className="text-[38px] font-extrabold text-[var(--primary-dark)] tracking-tight">{won(result.value)}{dir==='j2m'&&<span className="text-base font-bold">/월</span>}</div>
        <div className="text-sm text-[var(--sub)]">연간 {won(result.annual)}</div>
      </div>
    </div>}
    {result && (
      <RentExtras dir={dir} jeonse={jeonse} deposit={deposit} rent={rent} rate={rate} />
    )}
    {result && <NextStepCards from="/realestate/convert" outputs={{ jeonse }} />}
    <SavePrompt />
    {result && <ShareButtons title="전월세 전환 결과" />}
    {!result&&<Card className="text-center text-[var(--sub)] text-sm py-8">버튼을 누르면 전환 결과를 알려드려요.</Card>}
    {afterResult}
    <Card>
      <h2 className="text-base font-extrabold mb-3">이 계산기는요</h2>
      <p className="text-sm text-[#4E5968] leading-relaxed">전세 3억이면 월세로 얼마인지 바로 변환돼요. 전환율 기준으로 계산하며, 반대 변환도 가능해요.</p>
    </Card>

    <Card>
      <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
      <div className="flex flex-col gap-4">
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 법정전환율이란?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 한국은행 기준금리 + 2%예요. 임대인은 이 상한을 초과해서 전환할 수 없어요.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 전세와 월세 중 어느 쪽이 유리한가요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 자금이 충분하면 전세가 유리하고, 전세대출 이자가 높으면 월세가 나을 수 있어요. 금리랑 자금 상황을 같이 봐야 해요.</div></div>
      </div>
    </Card>

    <CtaButton label="전환 계산하기" onClick={calc}/>
  </>);
}

'use client';
import { useState, useEffect } from 'react';
import Card, { SectionTitle } from '@/components/Card';
import CtaButton from '@/components/CtaButton';
import NumberField from '@/components/NumberField';
import OptionChips from '@/components/OptionChips';
import ResultRow from '@/components/ResultRow';
import { scrollToResult } from '@/utils/scroll';
import ShareButtons from '@/components/ShareButtons';
import { getParamsWithProfile, setParams, numParam } from '@/utils/params';
import ChainBanner from '@/components/ChainBanner';
import JourneyBreadcrumb from '@/components/JourneyBreadcrumb';
import ProfileBanner from '@/components/ProfileBanner';
import SavePrompt from '@/components/SavePrompt';
import NextStepCards from '@/components/NextStepCards';

export default function BmrCalculator({ afterResult }: { afterResult?: React.ReactNode }){
  const [gender,setGender]=useState<'male'|'female'>('male');
  const [age,setAge]=useState(30);
  const [height,setHeight]=useState(170);
  const [weight,setWeight]=useState(70);
  const [activity,setActivity]=useState(1.55);
  const [result,setResult]=useState<{bmr:number;tdee:number;diet:number}|null>(null);
  const [autoCalc,setAutoCalc]=useState(false);
  const [profileFilled, setProfileFilled] = useState<string[]>([]);

  /* URL 쿼리스트링(외부 시스템)에서 초기값을 복원하는 구간.
     브라우저 전용 값이라 렌더 중에는 읽을 수 없고(정적 프리렌더와 hydration 불일치),
     effect 안에서 state를 채우는 방법뿐이라 아래 두 effect에 한해 규칙을 해제한다. */
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(()=>{
    const { params: p, profileKeys }=getParamsWithProfile();
    if(!Object.keys(p).length)return;
    if(p.gender)setGender(p.gender as 'male'|'female');
    const ageV = numParam(p, 'age');
    if (ageV !== undefined) setAge(ageV);
    const heightV = numParam(p, 'height');
    if (heightV !== undefined) setHeight(heightV);
    const weightV = numParam(p, 'weight');
    if (weightV !== undefined) setWeight(weightV);
    const activityV = numParam(p, 'activity');
    if (activityV !== undefined) setActivity(activityV);
    setProfileFilled(profileKeys.filter(k => ['height','weight','age'].includes(k)));
    setAutoCalc(true);
  },[]);

  useEffect(()=>{
    if(autoCalc){calc();setAutoCalc(false);}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[autoCalc]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function calc() {
    const bmr=gender==='male'?10*weight+6.25*height-5*age+5:10*weight+6.25*height-5*age-161;
    const tdee=bmr*activity;
    setResult({bmr:Math.round(bmr),tdee:Math.round(tdee),diet:Math.round(tdee-500)});
    setParams({gender,age,height,weight,activity}, { primaryOutput: `${Math.round(bmr)} kcal` });
    scrollToResult();
  }

  return(<>
    <ChainBanner />
    <JourneyBreadcrumb currentHref="/health/bmr" />
    <ProfileBanner filledKeys={profileFilled} />
    <Card><SectionTitle num="1">신체 정보</SectionTitle>
      <OptionChips<'male'|'female'>
        className="mb-4"
        label="성별"
        columns={2}
        value={gender}
        onChange={setGender}
        options={[{ value: 'male', label: '남성' }, { value: 'female', label: '여성' }]}
      />
      <NumberField
        className="mb-4"
        label="나이"
        unit="세"
        value={age}
        min={10}
        max={100}
        presets={[{ label: '20대', value: 28 }, { label: '30대', value: 35 }, { label: '40대', value: 45 }, { label: '50대', value: 55 }]}
        onChange={setAge}
      />
      <NumberField
        className="mb-4"
        label="키"
        unit="cm"
        value={height}
        min={130}
        max={210}
        presets={[{ label: '160', value: 160 }, { label: '170', value: 170 }, { label: '180', value: 180 }]}
        onChange={setHeight}
      />
      <NumberField
        className="mb-4"
        label="체중"
        unit="kg"
        value={weight}
        decimals={1}
        min={30}
        max={150}
        presets={[{ label: '50', value: 50 }, { label: '60', value: 60 }, { label: '70', value: 70 }, { label: '80', value: 80 }]}
        onChange={setWeight}
      />
      <OptionChips<string>
        className="mb-0"
        label="활동량"
        columns={2}
        value={String(activity)}
        onChange={v => setActivity(Number(v))}
        options={[
          { value: '1.2', label: '거의 없음 (좌식)' },
          { value: '1.375', label: '가볍게 (주 1~3회)' },
          { value: '1.55', label: '보통 (주 3~5회)' },
          { value: '1.725', label: '활발 (주 6~7회)' },
          { value: '1.9', label: '매우 활발 (선수급)' },
        ]}
      />
    </Card>
    {result&&<div id="calc-result">
      <div className="text-lg font-extrabold mt-4 mb-3 px-1">칼로리 결과</div>
      <div className="bg-white rounded-[18px] shadow-[var(--shadow)] p-5 mb-3.5 border-[1.5px] border-[var(--primary)]">
        <div className="text-center py-2">
          <div className="text-sm font-bold text-[var(--sub)]">기초대사량 (BMR)</div>
          <div className="text-[44px] font-extrabold tracking-tight text-[var(--primary-dark)] tabular-nums leading-none">
            {result.bmr}<span className="ml-1 text-base font-bold text-[var(--sub)]">kcal</span>
          </div>
          <div className="mt-2 text-[12.5px] font-semibold text-[var(--sub)]">가만히 있어도 하루에 쓰는 열량</div>
        </div>
        <div className="mt-4 border-t border-[var(--line)] pt-3.5 flex flex-col gap-2.5 text-[13.5px]">
          <ResultRow label="일일 소비 (TDEE)" value={`${result.tdee.toLocaleString()} kcal`} bold />
          <ResultRow label="감량 목표 (-500)" value={`${result.diet.toLocaleString()} kcal`} bold />
          <ResultRow label="활동계수" value={`×${activity}`} bold bg />
        </div>
      </div>
    </div>}
    {result && <NextStepCards from="/health/bmr" outputs={{ height, weight }} />}
    <SavePrompt />
    {result && <ShareButtons title="칼로리 결과" />}
    {!result&&<Card className="text-center text-[var(--sub)] text-sm py-8">버튼을 누르면 칼로리를 계산해 드려요.</Card>}
    <footer className="mt-2 px-1.5 pt-4 text-[11.5px] text-[var(--sub)] leading-relaxed">
      <div className="mt-3.5 bg-[#FBFCFD] border border-[var(--line)] rounded-xl p-3.5 text-[11px] text-[#8B95A1]">Mifflin-St Jeor 공식 기준 추정치입니다.</div>
    </footer>
    {afterResult}

    <Card>
      <h2 className="text-base font-extrabold mb-2">이 계산기는요</h2>
      <p className="text-sm text-[#4E5968] leading-relaxed">다이어트 시작하려면 기초대사량부터 알아야 해요. 이것도 모르고 무작정 굶으면 오히려 살 쪄요.</p>
    </Card>

    <Card>
      <h2 className="text-base font-extrabold mb-3">자주 묻는 질문</h2>
      <div className="flex flex-col gap-4">
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 기초대사량을 높이려면 어떻게 해야 하나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. 근육량을 늘리는 게 가장 효과적이에요. 근력 운동을 꾸준히 하면 기초대사량이 올라가요.</div></div>
        <div><div className="text-sm font-bold text-[var(--ink)] mb-1">Q. 다이어트 시 얼마나 줄여야 하나요?</div><div className="text-sm text-[#4E5968] leading-relaxed">A. TDEE에서 300~500kcal 정도만 줄이세요. 기초대사량 이하로 먹으면 요요가 올 수 있거든요.</div></div>
      </div>
    </Card>

    <CtaButton label="칼로리 계산하기" onClick={calc}/>
  </>);
}

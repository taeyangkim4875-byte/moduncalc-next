/**
 * 영문 계산기 결과 아래에 붙는 "What to check next" 여정 카드 데이터.
 *
 * 한국어판 NextStepCards/chains 와 같은 역할이지만, 영문 계산기는 파라미터 이름이
 * 계산기마다 달라서(예: 연봉은 salary(만원/년), 건강보험료는 salary(만원/월))
 * 오가는 값의 단위를 여기서 맞춰 준다. 매핑이 없는 단계는 주소만 그대로 넘긴다.
 *
 * 원칙
 * - 'to' 는 calculators.ts 의 ALL_EN 에 있는 경로만 쓴다(테스트로 막는다).
 * - 한 계산기에서 최대 3개까지만 보여 준다.
 * - divide/multiply/round 는 숫자 값에만 적용한다. true/false 는 그대로 넘긴다.
 */

export interface EnParamMap {
  /** 현재 계산기의 쿼리 파라미터 이름 */
  from: string;
  /** 다음 계산기의 쿼리 파라미터 이름 */
  to: string;
  divide?: number;
  multiply?: number;
  round?: boolean;
}

export interface EnNextStepDef {
  to: string;
  /** 카드 제목 (보통 다음 계산기의 도구 이름) */
  label: string;
  /** 왜 이걸 이어서 볼지 한 줄 */
  reason: string;
  map?: EnParamMap[];
  /** 매핑과 별개로 항상 붙이는 고정 파라미터 */
  query?: Record<string, string>;
}

/**
 * 계산기별 다음 단계. 키는 현재 페이지 경로다.
 * 입력값을 넘길 수 있는 곳은 map 을 붙여 다음 계산기가 바로 결과를 보여 주게 한다.
 */
export const EN_NEXT_STEPS: Record<string, EnNextStepDef[]> = {
  // ── Money & Tax ──────────────────────────────────────────────
  '/en/salary': [
    {
      to: '/en/tax-comparison',
      label: '19% Flat vs Progressive Tax',
      reason: 'Check whether the 19% flat tax saves you money on this salary.',
      map: [
        { from: 'salary', to: 'salary' },
        { from: 'dependents', to: 'dependents' },
        { from: 'nontax', to: 'nontax' },
      ],
    },
    {
      to: '/en/rent',
      label: 'Jeonse vs Wolse',
      reason: 'See how much of this monthly pay a Korean housing deposit would cost.',
    },
    {
      to: '/en/pension-refund',
      label: 'Pension Refund',
      reason: 'If you leave Korea, this is the national pension you can claim back.',
      map: [{ from: 'salary', to: 'monthlySalary', divide: 12, round: true }],
    },
  ],
  '/en/tax-comparison': [
    {
      to: '/en/salary',
      label: 'Salary Calculator',
      reason: 'See the monthly take-home pay behind this comparison.',
      map: [
        { from: 'salary', to: 'salary' },
        { from: 'dependents', to: 'dependents' },
        { from: 'nontax', to: 'nontax' },
      ],
    },
    {
      to: '/en/income-tax',
      label: 'Income Tax Brackets',
      reason: 'Break the same salary down bracket by bracket.',
      map: [
        { from: 'salary', to: 'grossMan' },
        { from: 'dependents', to: 'dependents' },
        { from: 'nontax', to: 'mealAllowance' },
      ],
    },
    {
      to: '/en/tax-calendar',
      label: 'Tax Calendar',
      reason: 'Know when the flat-tax election and year-end settlement happen.',
    },
  ],
  '/en/income-tax': [
    {
      to: '/en/tax-comparison',
      label: '19% Flat vs Progressive Tax',
      reason: 'Compare this result with the 19% flat rate for foreign workers.',
      map: [
        { from: 'grossMan', to: 'salary' },
        { from: 'dependents', to: 'dependents' },
        { from: 'mealAllowance', to: 'nontax' },
      ],
    },
    {
      to: '/en/salary',
      label: 'Salary Calculator',
      reason: 'Add the four social insurances to see your monthly take-home.',
      map: [
        { from: 'grossMan', to: 'salary' },
        { from: 'dependents', to: 'dependents' },
        { from: 'mealAllowance', to: 'nontax' },
      ],
    },
    {
      to: '/en/tax-calendar',
      label: 'Tax Calendar',
      reason: 'Filing deadlines for employees and freelancers in Korea.',
    },
  ],
  '/en/tax-calendar': [
    {
      to: '/en/income-tax',
      label: 'Income Tax',
      reason: 'Estimate the tax behind the May filing deadline.',
    },
    {
      to: '/en/tax-comparison',
      label: '19% Flat vs Progressive Tax',
      reason: 'Pick the election that saves more before your settlement.',
    },
    {
      to: '/en/salary',
      label: 'Salary Calculator',
      reason: 'See what your employer withholds each month.',
    },
  ],
  '/en/salary-negotiation': [
    {
      to: '/en/salary',
      label: 'Salary Calculator',
      reason: 'Turn an offer into monthly take-home pay.',
    },
    {
      to: '/en/tax-comparison',
      label: '19% Flat vs Progressive Tax',
      reason: 'Check which tax method fits the offer.',
    },
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'See how far that salary goes month to month.',
    },
  ],
  '/en/severance': [
    {
      to: '/en/pension-refund',
      label: 'Pension Refund',
      reason: 'Leaving Korea? Check the national pension you can claim as well.',
      map: [{ from: 'monthlySalary', to: 'monthlySalary' }],
    },
    {
      to: '/en/salary',
      label: 'Salary Calculator',
      reason: 'See the take-home pay behind this monthly salary.',
      map: [{ from: 'monthlySalary', to: 'salary', multiply: 12 }],
    },
    {
      to: '/en/income-tax',
      label: 'Income Tax',
      reason: 'Compare retirement income tax with ordinary income tax.',
      map: [{ from: 'monthlySalary', to: 'grossMan', multiply: 12 }],
    },
  ],
  '/en/pension-refund': [
    {
      to: '/en/severance',
      label: 'Severance Pay',
      reason: 'Your final payout includes statutory severance — estimate it too.',
      map: [{ from: 'monthlySalary', to: 'monthlySalary' }],
    },
    {
      to: '/en/salary',
      label: 'Salary Calculator',
      reason: 'See the take-home pay behind this monthly salary.',
      map: [{ from: 'monthlySalary', to: 'salary', multiply: 12 }],
    },
    {
      to: '/en/exchange-tip',
      label: 'Exchange Tips',
      reason: 'Compare the best way to send the refund home.',
    },
  ],
  '/en/health-insurance': [
    {
      to: '/en/salary',
      label: 'Salary Calculator',
      reason: 'Add tax and the other insurances to see your take-home pay.',
      map: [{ from: 'salary', to: 'salary', multiply: 12 }],
    },
    {
      to: '/en/hospital',
      label: 'Hospital Costs',
      reason: 'See what a clinic visit costs with NHI.',
    },
    {
      to: '/en/visa-check',
      label: 'Visa Checker',
      reason: 'Your visa status decides whether NHI enrolment is required.',
    },
  ],
  '/en/compound': [
    {
      to: '/en/crypto',
      label: 'Crypto Profit',
      reason: 'Compare a savings rate with a volatile crypto return.',
    },
    {
      to: '/en/gold',
      label: 'Gold Price',
      reason: 'Check what a gram of gold costs in Korea today.',
    },
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'See how much you can realistically set aside each month.',
    },
  ],
  '/en/crypto': [
    {
      to: '/en/compound',
      label: 'Compound Interest',
      reason: 'See what the same money would do at a steady rate.',
    },
    {
      to: '/en/income-tax',
      label: 'Income Tax',
      reason: 'Crypto gains face tax — check your wider tax picture.',
    },
    {
      to: '/en/gold',
      label: 'Gold Price',
      reason: 'Compare with gold, the other asset Koreans buy in grams.',
    },
  ],
  '/en/gold': [
    {
      to: '/en/crypto',
      label: 'Crypto Profit',
      reason: 'Compare gold with a crypto position.',
    },
    {
      to: '/en/compound',
      label: 'Compound Interest',
      reason: 'See how gold savings would grow over time.',
    },
    {
      to: '/en/exchange-tip',
      label: 'Exchange Tips',
      reason: 'Buying in dollars? Check where the won rate is best.',
    },
  ],
  '/en/exchange-tip': [
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'See what your budget looks like in won.',
    },
    {
      to: '/en/gold',
      label: 'Gold Price',
      reason: 'Compare the won with what a gram of gold costs here.',
    },
    {
      to: '/en/pension-refund',
      label: 'Pension Refund',
      reason: 'Leaving Korea? Plan how to send your pension lump sum home.',
    },
  ],

  // ── Housing ──────────────────────────────────────────────────
  '/en/rent': [
    {
      to: '/en/move-in-cost',
      label: 'Move-in Cost',
      reason: 'Add up everything you need on move-in day, not just the rent.',
      map: [
        { from: 'depositWon', to: 'deposit' },
        { from: 'monthlyRentWon', to: 'monthlyRent' },
      ],
    },
    {
      to: '/en/electricity',
      label: 'Electricity Bill',
      reason: 'Korea bills electricity by usage tier — estimate your share.',
    },
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'See this rent inside a full monthly budget.',
    },
  ],
  '/en/move-in-cost': [
    {
      to: '/en/rent',
      label: 'Jeonse vs Wolse',
      reason: 'Compare the deposit and monthly rent you just entered.',
      map: [
        { from: 'deposit', to: 'wolseDeposit', divide: 10000, round: true },
        { from: 'monthlyRent', to: 'wolse', divide: 10000, round: true },
      ],
      query: { mode: 'toJeonse' },
    },
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'Fit these setup costs into your first-month budget.',
    },
    {
      to: '/en/electricity',
      label: 'Electricity Bill',
      reason: 'Add your first utility bill to the move-in plan.',
    },
  ],
  '/en/electricity': [
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'Add this bill to your monthly budget.',
    },
    {
      to: '/en/rent',
      label: 'Jeonse vs Wolse',
      reason: 'See how housing compares with your utilities.',
    },
    {
      to: '/en/grocery',
      label: 'Grocery Prices',
      reason: 'See what the rest of the month costs.',
    },
  ],
  '/en/pyeong': [
    {
      to: '/en/rent',
      label: 'Jeonse vs Wolse',
      reason: 'Now estimate what that apartment costs to rent.',
    },
    {
      to: '/en/paint',
      label: 'Paint Calculator',
      reason: 'Planning to repaint? Check how much paint the room needs.',
    },
    {
      to: '/en/move-in-cost',
      label: 'Move-in Cost',
      reason: 'See the full cost of moving into that space.',
    },
  ],
  '/en/paint': [
    {
      to: '/en/pyeong',
      label: 'Pyeong Converter',
      reason: 'Check the room size in the Korean pyeong unit.',
    },
    {
      to: '/en/move-in-cost',
      label: 'Move-in Cost',
      reason: 'Add the rest of your move-in costs.',
    },
    {
      to: '/en/rent',
      label: 'Jeonse vs Wolse',
      reason: 'Compare your housing options before you sign.',
    },
  ],

  // ── Living in Korea ──────────────────────────────────────────
  '/en/cost-of-living': [
    {
      to: '/en/salary',
      label: 'Salary Calculator',
      reason: 'See what gross salary you need to cover this budget.',
    },
    {
      to: '/en/rent',
      label: 'Jeonse vs Wolse',
      reason: 'Rent is usually the biggest line — compare the two systems.',
    },
    {
      to: '/en/grocery',
      label: 'Grocery Prices',
      reason: 'Check what your weekly shop should cost.',
    },
  ],
  '/en/grocery': [
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'Put your grocery spend into a full monthly budget.',
    },
    {
      to: '/en/delivery-fee',
      label: 'Delivery Cost',
      reason: 'Ordering in? Compare delivery with cooking at home.',
    },
    {
      to: '/en/tip-calculator',
      label: 'Tipping Guide',
      reason: 'Eating out? See why the tip is 0% in Korea.',
    },
  ],
  '/en/subway': [
    {
      to: '/en/emergency',
      label: 'Emergency Numbers',
      reason: 'Save 112, 119 and 1345 in your phone before you need them.',
    },
    {
      to: '/en/tip-calculator',
      label: 'Tipping Guide',
      reason: 'Taxis and restaurants: no tip needed in Korea.',
    },
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'See transit inside a full monthly budget.',
    },
  ],
  '/en/internet-speed': [
    {
      to: '/en/phone-cost',
      label: 'Phone Plans',
      reason: 'Compare a home internet plan with a mobile plan.',
    },
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'Add internet to your monthly budget.',
    },
    {
      to: '/en/electricity',
      label: 'Electricity Bill',
      reason: 'See your other monthly utility.',
    },
  ],
  '/en/phone-cost': [
    {
      to: '/en/internet-speed',
      label: 'Internet Plans',
      reason: 'Compare mobile with home broadband plans.',
    },
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'Add your phone bill to a monthly budget.',
    },
    {
      to: '/en/electricity',
      label: 'Electricity Bill',
      reason: 'See your other monthly bills.',
    },
  ],
  '/en/delivery-fee': [
    {
      to: '/en/grocery',
      label: 'Grocery Prices',
      reason: 'Compare cooking at home with delivery.',
    },
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'Add delivery to your monthly spending plan.',
    },
    {
      to: '/en/exchange-tip',
      label: 'Exchange Tips',
      reason: 'Sending a parcel abroad? Check money transfer options too.',
    },
  ],
  '/en/hospital': [
    {
      to: '/en/health-insurance',
      label: 'Health Insurance',
      reason: 'See what NHI costs on your salary.',
    },
    {
      to: '/en/emergency',
      label: 'Emergency Numbers',
      reason: 'Know when to call 119 — ambulances are free.',
    },
    {
      to: '/en/korean-phrases',
      label: 'Korean Phrases',
      reason: 'Copy-ready phrases for the clinic counter.',
      query: { tab: 'emergency' },
    },
  ],
  '/en/emergency': [
    {
      to: '/en/hospital',
      label: 'Hospital Costs',
      reason: 'What a clinic or ER visit costs with NHI.',
    },
    {
      to: '/en/health-insurance',
      label: 'Health Insurance',
      reason: 'Check whether your NHI is in place.',
    },
    {
      to: '/en/korean-phrases',
      label: 'Korean Phrases',
      reason: 'Emergency phrases to copy and show someone.',
      query: { tab: 'emergency' },
    },
  ],
  '/en/weather': [
    {
      to: '/en/public-holiday',
      label: 'Public Holidays',
      reason: 'Plan around Korea’s red days.',
    },
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'Seasonal heating and cooling show up in your budget.',
    },
    {
      to: '/en/emergency',
      label: 'Emergency Numbers',
      reason: 'Heatwaves, typhoons and who to call.',
    },
  ],

  // ── Visa ─────────────────────────────────────────────────────
  '/en/visa-check': [
    {
      to: '/en/f2-visa-points',
      label: 'F-2-7 Visa Points',
      reason: 'Heading for a residence visa? Score yourself.',
    },
    {
      to: '/en/korean-age',
      label: 'Korean Age',
      reason: 'Age counts toward your F-2-7 points.',
    },
    {
      to: '/en/salary',
      label: 'Salary Calculator',
      reason: 'Income is another F-2-7 scoring line.',
    },
  ],
  '/en/f2-visa-points': [
    {
      to: '/en/visa-check',
      label: 'Visa Checker',
      reason: 'Not sure which visa you need first? Start here.',
    },
    {
      to: '/en/income-tax',
      label: 'Income Tax',
      reason: 'Check your income figure against the points table.',
    },
    {
      to: '/en/korean-age',
      label: 'Korean Age',
      reason: 'Confirm your age in the official international system.',
    },
  ],

  // ── Culture & Daily ──────────────────────────────────────────
  '/en/korean-age': [
    {
      to: '/en/korean-phrases',
      label: 'Korean Phrases',
      reason: 'What to call people older and younger than you.',
    },
    {
      to: '/en/public-holiday',
      label: 'Public Holidays',
      reason: 'Your birthday is one day — these are everyone’s days off.',
    },
    {
      to: '/en/lunar-calendar',
      label: 'Lunar Calendar',
      reason: 'Check your lunar birthday and Korea’s lunar holidays.',
    },
  ],
  '/en/korean-phrases': [
    {
      to: '/en/korean-age',
      label: 'Korean Age',
      reason: 'Age decides which honorific you use — check yours.',
    },
    {
      to: '/en/emergency',
      label: 'Emergency Numbers',
      reason: 'Pair these phrases with 112, 119 and 1345.',
    },
    {
      to: '/en/subway',
      label: 'Subway Fare',
      reason: 'Ask for directions, then check the fare.',
    },
  ],
  '/en/lunar-calendar': [
    {
      to: '/en/public-holiday',
      label: 'Public Holidays',
      reason: 'See which days off come with each lunar holiday.',
    },
    {
      to: '/en/korean-age',
      label: 'Korean Age',
      reason: 'Lunar birthdays add a twist to Korean age.',
    },
    {
      to: '/en/date-converter',
      label: 'Date Converter',
      reason: 'Convert a date into Korean format.',
    },
  ],
  '/en/public-holiday': [
    {
      to: '/en/lunar-calendar',
      label: 'Lunar Calendar',
      reason: 'See the lunar date behind Seollal and Chuseok.',
    },
    {
      to: '/en/tax-calendar',
      label: 'Tax Calendar',
      reason: 'Don’t mix up red days with filing deadlines.',
    },
    {
      to: '/en/korean-age',
      label: 'Korean Age',
      reason: 'One more Korean tradition explained.',
    },
  ],
  '/en/tip-calculator': [
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'See what a month of eating out really costs in Korea.',
    },
    {
      to: '/en/korean-phrases',
      label: 'Korean Phrases',
      reason: 'Restaurant phrases to copy — including “check, please”.',
      query: { tab: 'restaurant' },
    },
    {
      to: '/en/grocery',
      label: 'Grocery Prices',
      reason: 'Compare restaurant prices with cooking at home.',
    },
  ],
  '/en/size-converter': [
    {
      to: '/en/grocery',
      label: 'Grocery Prices',
      reason: 'Know what everyday items cost in Korea.',
    },
    {
      to: '/en/pyeong',
      label: 'Pyeong Converter',
      reason: 'Korean sizes use pyeong for homes too.',
    },
    {
      to: '/en/cost-of-living',
      label: 'Cost of Living',
      reason: 'See your shopping budget in context.',
    },
  ],
  '/en/date-converter': [
    {
      to: '/en/lunar-calendar',
      label: 'Lunar Calendar',
      reason: 'Convert a lunar date for a Korean birthday or holiday.',
    },
    {
      to: '/en/timezone',
      label: 'Time Zone Converter',
      reason: 'Convert meeting times between KST and home.',
    },
    {
      to: '/en/public-holiday',
      label: 'Public Holidays',
      reason: 'Check whether your date is a Korean day off.',
    },
  ],
  '/en/timezone': [
    {
      to: '/en/date-converter',
      label: 'Date Converter',
      reason: 'Format the date Korean-style for paperwork.',
    },
    {
      to: '/en/public-holiday',
      label: 'Public Holidays',
      reason: 'Schedule around Korean days off.',
    },
    {
      to: '/en/subway',
      label: 'Subway Fare',
      reason: 'Planning an arrival time? Check the fare too.',
    },
  ],
  '/en/alcohol': [
    {
      to: '/en/subway',
      label: 'Subway Fare',
      reason: 'Don’t drive after drinking — plan the ride home.',
    },
    {
      to: '/en/emergency',
      label: 'Emergency Numbers',
      reason: 'Know who to call in an emergency.',
    },
    {
      to: '/en/hospital',
      label: 'Hospital Costs',
      reason: 'What a clinic visit costs in Korea.',
    },
  ],
  '/en/air-fryer': [
    {
      to: '/en/grocery',
      label: 'Grocery Prices',
      reason: 'Stock the kitchen and compare food costs.',
    },
    {
      to: '/en/calorie',
      label: 'Calorie Calculator',
      reason: 'See how the meal fits your daily target.',
    },
    {
      to: '/en/tip-calculator',
      label: 'Tipping Guide',
      reason: 'No tipping when you eat out in Korea.',
    },
  ],

  // ── Health & Tools ───────────────────────────────────────────
  '/en/due-date': [
    {
      to: '/en/hospital',
      label: 'Hospital Costs',
      reason: 'See what prenatal and delivery care costs in Korea.',
    },
    {
      to: '/en/health-insurance',
      label: 'Health Insurance',
      reason: 'Check your NHI share before the first appointment.',
    },
    {
      to: '/en/calorie',
      label: 'Calorie Calculator',
      reason: 'Track your daily energy needs through pregnancy.',
    },
  ],
  '/en/body-fat': [
    {
      to: '/en/calorie',
      label: 'Calorie Calculator',
      reason: 'Turn your body composition into a daily calorie target.',
    },
    {
      to: '/en/water-intake',
      label: 'Water Intake',
      reason: 'Set your daily hydration goal.',
    },
    {
      to: '/en/sleep',
      label: 'Sleep Calculator',
      reason: 'Recovery is part of the plan — find your bedtime.',
    },
  ],
  '/en/calorie': [
    {
      to: '/en/body-fat',
      label: 'Body Fat Calculator',
      reason: 'Check your body composition, not just your weight.',
    },
    {
      to: '/en/water-intake',
      label: 'Water Intake',
      reason: 'Set a daily hydration target.',
    },
    {
      to: '/en/sleep',
      label: 'Sleep Calculator',
      reason: 'Find the bedtime that fits your cycle.',
    },
  ],
  '/en/sleep': [
    {
      to: '/en/water-intake',
      label: 'Water Intake',
      reason: 'Pair sleep with your daily hydration goal.',
    },
    {
      to: '/en/calorie',
      label: 'Calorie Calculator',
      reason: 'See how much energy your day needs.',
    },
    {
      to: '/en/timezone',
      label: 'Time Zone Converter',
      reason: 'Calling home? Check the time difference before you sleep.',
    },
  ],
  '/en/water-intake': [
    {
      to: '/en/calorie',
      label: 'Calorie Calculator',
      reason: 'Plan your whole day, not just water.',
    },
    {
      to: '/en/body-fat',
      label: 'Body Fat Calculator',
      reason: 'Check your body composition.',
    },
    {
      to: '/en/sleep',
      label: 'Sleep Calculator',
      reason: 'Find your optimal bedtime.',
    },
  ],
  '/en/character-counter': [
    {
      to: '/en/korean-phrases',
      label: 'Korean Phrases',
      reason: 'Write a Korean introduction with copy-ready phrases.',
    },
    {
      to: '/en/password',
      label: 'Password Generator',
      reason: 'Set up a strong password for the account you’re creating.',
    },
    {
      to: '/en/random',
      label: 'Random Generator',
      reason: 'Pick a winner fairly for your group.',
    },
  ],
  '/en/password': [
    {
      to: '/en/random',
      label: 'Random Generator',
      reason: 'Pick numbers or shuffle a list.',
    },
    {
      to: '/en/character-counter',
      label: 'Character Counter',
      reason: 'Check length limits for a bio or message.',
    },
    {
      to: '/en/timezone',
      label: 'Time Zone Converter',
      reason: 'Meeting someone abroad? Convert the time.',
    },
  ],
  '/en/random': [
    {
      to: '/en/password',
      label: 'Password Generator',
      reason: 'Need something stronger than a random number?',
    },
    {
      to: '/en/character-counter',
      label: 'Character Counter',
      reason: 'Count words and bytes before you post.',
    },
    {
      to: '/en/tip-calculator',
      label: 'Tipping Guide',
      reason: 'Splitting the bill after the group dinner?',
    },
  ],
};

/** 현재 계산기 경로의 다음 단계 목록 (없으면 빈 배열). */
export function getEnNextSteps(from: string): EnNextStepDef[] {
  return EN_NEXT_STEPS[from] ?? [];
}

/** 다음 단계 링크에 현재 입력값을 매핑해 전체 주소를 만든다. */
export function buildEnNextHref(
  step: EnNextStepDef,
  params?: Record<string, string | number | boolean>,
): string {
  const sp = new URLSearchParams();
  const values = params ?? {};

  for (const m of step.map ?? []) {
    const raw = values[m.from];
    if (raw === undefined || raw === null || raw === '') continue;
    if (typeof raw === 'boolean') {
      sp.set(m.to, raw ? 'true' : 'false');
      continue;
    }
    if (typeof raw === 'number') {
      let v = raw;
      if (m.divide) v = v / m.divide;
      if (m.multiply) v = v * m.multiply;
      if (m.round) v = Math.round(v);
      sp.set(m.to, String(Math.round(v * 100) / 100));
      continue;
    }
    // 문자열이지만 숫자로 읽히면 숫자로 다룬다(예: income-tax 의 grossMan).
    const n = Number(raw);
    if (raw.trim() !== '' && Number.isFinite(n) && (m.divide || m.multiply || m.round)) {
      let v = n;
      if (m.divide) v = v / m.divide;
      if (m.multiply) v = v * m.multiply;
      if (m.round) v = Math.round(v);
      sp.set(m.to, String(Math.round(v * 100) / 100));
    } else {
      sp.set(m.to, raw);
    }
  }

  for (const [k, v] of Object.entries(step.query ?? {})) {
    if (!sp.has(k)) sp.set(k, v);
  }

  const qs = sp.toString();
  return qs ? `${step.to}?${qs}` : step.to;
}

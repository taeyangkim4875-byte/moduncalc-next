/**
 * 영문 계산기 페이지의 "How this is calculated" 블록.
 *
 * 영문 계산기는 한국인을 위한 페이지가 아니라 한국에 사는 외국인을 위한 페이지라,
 * 숫자만 보여주면 맥락이 빠집니다. 이 파일은 그 맥락(산식, 2026년 한국 기준,
 * 확인 경로)을 페이지마다 짧게 붙이기 위한 데이터입니다.
 *
 * 원칙
 * - 산식은 사이트의 계산 로직(utils/*)과 같은 것을 적습니다.
 * - 요율은 src/data/constants.ts 의 값과 어긋나면 안 됩니다.
 * - 확인할 수 없는 숫자(시장 평균 등)는 쓰지 않고 "확인 경로"로 대신합니다.
 */

export type EnNote = {
  /** 왜 이 계산이 한국에서 다르게 동작하는지 한 문단 */
  intro?: string;
  /** 산식 줄 */
  formula?: string[];
  /** 2026년 기준·주의 사항 */
  points: string[];
  /** 공식 확인 경로 */
  sources?: { name: string; url: string }[];
  /** 같은 계산기의 한국어판 경로 (없으면 생략) */
  koPath?: string;
};

export const EN_NOTES: Record<string, EnNote> = {
  '/en/salary': {
    koPath: '/salary',
    intro:
      'Korean pay is quoted as annual gross salary (세전 연봉), but what lands in your account is reduced by four social insurance premiums and income tax withheld at source. Your employer withholds these every month and reconciles the exact amount in February during year-end settlement (연말정산).',
    formula: [
      'Monthly net = gross ÷ 12 − pension − health & long-term care − employment insurance − income tax − local income tax',
      'Pension (employee) = min(gross, ₩6,590,000) × 4.75%',
      'Health = gross × 3.595% · Long-term care = health premium × 13.14%',
      'Employment insurance = gross × 0.9% · Local income tax = income tax × 10%',
    ],
    points: [
      'The 2026 employee rates are pension 4.75%, health 3.595%, long-term care 13.14% of the health premium, and employment insurance 0.9%. Your employer pays a matching amount on top — it never appears on your payslip.',
      'Pension contributions are capped: for July 2026–June 2027 the monthly base is capped at ₩6,590,000 and floored at ₩410,000, so very high salaries stop contributing above that ceiling.',
      'Income tax is withheld using the NTS simplified tax table, not your final liability; dependents, non-taxable meal allowance (up to ₩200,000/month), and other deductions reduce it. Your actual refund or bill comes at year-end settlement.',
      'A difference of a few thousand won against your payslip is normal — companies may withhold at 80%, 100%, or 120% of the table, and each payroll has its own deductions (union dues, company welfare).',
    ],
    sources: [
      { name: 'National Pension Service', url: 'https://www.nps.or.kr' },
      { name: 'National Health Insurance Service', url: 'https://www.nhis.or.kr' },
      { name: 'National Tax Service', url: 'https://www.nts.go.kr' },
    ],
  },
  '/en/severance': {
    koPath: '/salary/severance',
    intro:
      'Severance pay (퇴직금) is a statutory entitlement in Korea, not a company benefit. If you have worked for one employer for at least one year and averaged 15 hours or more per week, you are owed it when you leave — resignation, contract expiry, or dismissal alike.',
    formula: [
      'Severance = average daily wage × 30 days × (total service days ÷ 365)',
      'Average daily wage = wages paid in the last 3 months ÷ calendar days in those 3 months (92 days for a full quarter)',
    ],
    points: [
      'Average wage includes base salary, regular allowances, and bonuses paid during the 3-month window, but excludes reimbursed expenses and amounts paid for reasons unrelated to work.',
      'It must be paid within 14 days of your last working day. Missing that deadline is a criminal offence for the employer under the Labour Standards Act.',
      'If your employer runs a retirement pension plan (DB or DC) instead, the payout comes from that account, but the entitlement is the same. DC plans follow investment performance, so the final amount can differ from this estimate.',
      'Severance is taxed as retirement income (퇴직소득세), which is much lighter than ordinary income tax because it is spread over your years of service.',
    ],
    sources: [
      { name: 'Ministry of Employment and Labor', url: 'https://www.moel.go.kr' },
      { name: 'Korea Workers’ Compensation & Welfare Service', url: 'https://www.comwel.or.kr' },
    ],
  },
  '/en/income-tax': {
    koPath: '/tax/income',
    intro:
      'Korea taxes residents on worldwide income and non-residents on Korean-source income. If you are employed, your employer withholds tax monthly and settles it in February. If you freelance, run a business, or have rental or overseas income, you file comprehensive income tax yourself in May.',
    formula: [
      'Tax = (taxable income × bracket rate) − progressive deduction − tax credits',
      'Taxable income = total income − income deductions − personal deductions',
      'Brackets (2026): 6% up to ₩14M, 15% to ₩50M, 24% to ₩88M, 35% to ₩150M, 38% to ₩300M, 40% to ₩500M, 42% to ₩1B, 45% above',
      'Local income tax = income tax × 10%',
    ],
    points: [
      'Brackets apply only to the slice of income inside them. Earning ₩60M does not mean paying 24% on everything — the effective rate is far lower.',
      'Foreign employees may elect the 19% flat rate on Korean employment income for a limited period instead of progressive rates. It is only better when your deductions would otherwise be small, so compare both each year.',
      'The May filing window is 1–31 May for the previous year. Late filing adds 10–40% penalties on unpaid tax.',
      'Non-residents are taxed at 20% (plus 2% local) on Korean-source income unless a tax treaty reduces it. The treaty rate, not the domestic rate, decides.',
    ],
    sources: [
      { name: 'National Tax Service (Hometax)', url: 'https://www.hometax.go.kr' },
    ],
  },
  '/en/tax-comparison': {
    intro:
      'Foreign employees in Korea can usually choose between the progressive tax scale and a flat 19% rate on employment income. Which one wins depends entirely on how much you can deduct, not on how much you earn.',
    formula: [
      'Progressive tax = bracket calculation − personal deductions − tax credits (then +10% local)',
      'Flat tax = employment income × 19% (then +10% local)',
    ],
    points: [
      'The flat rate has no deductions. It usually wins for short stays, single filers with no dependents, and salaries where the progressive effective rate lands above 19%.',
      'The progressive scale wins once you have dependents, significant medical or education spending, housing savings, or pension contributions that generate credits.',
      'The election is generally made through your employer at year-end settlement and applies to that year; you cannot retroactively switch earlier years.',
      'Local income tax of 10% applies on top of either method, so the real comparison is 20.9% flat versus the progressive total.',
    ],
    sources: [
      { name: 'National Tax Service (Hometax)', url: 'https://www.hometax.go.kr' },
    ],
  },
  '/en/health-insurance': {
    koPath: '/salary/insurance',
    intro:
      'Korea runs a single-payer national health insurance system (국민건강보험). Registration is mandatory for foreign residents staying long term, and premiums are shared between you and your employer if you are an employee.',
    formula: [
      'Total premium = income × 7.19% (2026)',
      'Employee share = income × 3.595% (the employer pays the other half)',
      'Long-term care premium = health premium × 13.14%',
    ],
    points: [
      'Employees are enrolled automatically by their employer; the premium is deducted from salary, and dependents (spouse, children, sometimes parents) can be registered on the same policy at no extra premium.',
      'Self-employed and regional subscribers pay the full rate themselves, calculated from income and property rather than salary.',
      'Coverage includes doctor visits, hospitalisation, prescriptions, and screenings, but you still pay a co-payment (typically 20–60% depending on the type of care) and non-covered treatments are billed in full.',
      'If you leave Korea permanently, you may be able to claim a refund of premiums paid within the last few years — the rules depend on your nationality and whether a social security agreement applies.',
    ],
    sources: [
      { name: 'National Health Insurance Service', url: 'https://www.nhis.or.kr' },
    ],
  },
  '/en/pension-refund': {
    intro:
      'Korea’s National Pension is a contributions-based scheme, not a savings account. When foreign workers leave, whether you can take money out depends on your nationality and on whether your country has a social security agreement with Korea.',
    formula: [
      'Refund = your own contributions (gross × 4.75%) + limited interest',
      'Employer contributions are generally not refunded unless a totalisation agreement provides for it',
    ],
    points: [
      'Nationals of countries without a social security agreement can claim a lump-sum refund (반환일시금) after leaving Korea, once they no longer qualify for a Korean pension.',
      'Nationals of countries with an agreement (for example Germany, the US, Canada, Australia, and several EU states) usually cannot take a refund and instead combine periods worked in both countries when claiming a pension.',
      'If you have more than 10 years of contributions you may instead be entitled to a monthly Korean pension, which is usually worth far more than a refund.',
      'The application is filed with the National Pension Service after departure; you will need your passport, ARC details, and a bank account that can receive the transfer.',
    ],
    sources: [
      { name: 'National Pension Service', url: 'https://www.nps.or.kr' },
    ],
  },
  '/en/rent': {
    intro:
      'Korean housing runs on two contract types: jeonse (전세), a large deposit returned at the end of the term with no monthly rent, and wolse (월세), a smaller deposit plus monthly rent. Most foreigners start with wolse because jeonse requires far more capital.',
    formula: [
      'Monthly rent = (deposit reduction × conversion rate) ÷ 12',
      'Legal ceiling on the conversion rate = Bank of Korea base rate + 2%p (capped at 10% per year)',
      'Total housing cost = deposit opportunity cost + monthly rent + maintenance fee',
    ],
    points: [
      'The conversion rate matters when a landlord offers to lower the deposit in exchange for monthly rent. Above the statutory ceiling, the conversion is not enforceable for a housing lease.',
      'Deposit money is not free: compare it against what the same cash would earn in a deposit account, or against the interest you would pay borrowing it.',
      'Maintenance fees (관리비) are billed separately and can add 10–20% to the headline rent depending on building age and heating type.',
      'Protect the deposit: confirm the landlord’s ownership and any existing mortgage on the property register (등기부등본), and consider deposit guarantee insurance for larger amounts.',
    ],
  },
  '/en/move-in-cost': {
    intro:
      'Moving into a Korean home costs far more than the deposit and first month’s rent. Agency commission, a cleaning or repair contribution, utility deposits, and moving fees stack up before you get the keys.',
    formula: [
      'Up-front cost = deposit + first month rent + agency fee + moving cost + utility set-up',
      'Agency fee (by transaction type and value) follows the statutory ceiling table',
    ],
    points: [
      'Agency commission is negotiated within a statutory ceiling, and it is normal to ask. It is usually 0.4–0.9% of the transaction value for leases, depending on the amount and whether a broker is involved.',
      'Many contracts include a small non-refundable amount for cleaning or repairs; ask for it in writing before signing so it is not deducted from your deposit later.',
      'Internet, gas, and electricity accounts usually require an ARC and a Korean bank account, which can take a week or two after arrival — budget for a hotel or Airbnb overlap.',
      'Keep the contract, receipts, and bank transfer records: deposit disputes are resolved on documentation, and the Housing Lease Protection Act gives you priority rights only if you meet the move-in and date-stamp requirements.',
    ],
  },
  '/en/cost-of-living': {
    intro:
      'Korean living costs are not one number — Seoul, Busan, and smaller cities differ by 20–40% on housing and by much less on food and transport. The biggest variable is your housing type, not your lifestyle.',
    points: [
      'Housing is the largest line: a studio in Seoul can cost two to three times the same size outside the capital, and the deposit-and-rent structure means comparing only monthly rent hides real cost.',
      'Food splits cleanly into groceries (cheaper than in most developed countries) and eating out (similar to Western Europe). Cooking at home changes the monthly total more than any other single choice.',
      'Public transport is inexpensive by international standards, but a car adds insurance, parking, and fuel costs that many foreign residents underestimate.',
      'Health insurance, phone plans, and income tax are deducted automatically once you are employed, so a realistic budget should start from net pay rather than gross.',
    ],
  },
  '/en/salary-negotiation': {
    intro:
      'Korean salary negotiation is driven by the annual gross figure and the structure around it — bonuses, allowances, and severance — more than by the monthly number. Understanding what is fixed and what is discretionary matters before you quote a figure.',
    points: [
      'Ask for the annual gross (연봉) and how it divides into base pay, regular allowances, and bonus. A high bonus rate that is rarely paid is worth less than the same money in base pay.',
      'Remember that 4.75% pension, 3.595% health, 13.14% long-term care, and 0.9% employment insurance come out of the gross figure before tax — two offers that differ by 5% can be nearly identical in take-home pay.',
      'Korean employers typically set new-hire salary bands by job grade, so moves are easier when you can point to a documented market rate or a competing offer than when you argue from your personal budget.',
      'Non-salary items worth negotiating: housing allowance, education allowance for children, airfare home, relocation support, and the review cycle for your first raise.',
    ],
  },

  '/en/electricity': {
    intro: 'Korea bills household electricity on a progressive tier system (누진제) set by KEPCO. The more you use in a month, the higher the rate on each extra kWh, and the base fee also jumps at the tier boundaries.',
    formula: [
      'Energy charge = tier 1 usage × ₩120.0 + tier 2 × ₩214.6 + tier 3 × ₩307.3 per kWh',
      'Base fee = ₩910 (≤200 kWh) · ₩1,600 (201–400 kWh) · ₩7,300 (401+ kWh)',
      'Subtotal = base fee + energy charge',
      'Total = subtotal + 10% VAT + 3.7% electricity industry fund',
    ],
    points: [
      'Regular and winter months use tier boundaries of 200 kWh and 400 kWh. Summer (July–August) widens them to 300 kWh and 450 kWh to soften air-conditioning bills.',
      'Above 400 kWh the base fee jumps from ₩1,600 to ₩7,300 and the third-tier rate of ₩307.3/kWh applies, so a hot month can double a bill.',
      'The bill also includes a 10% VAT and a 3.7% industry fund, both calculated on the subtotal.',
      'Apartments often bill electricity inside the monthly maintenance fee (관리비); the rates are the same.',
    ],
    sources: [
      { name: 'KEPCO (Korea Electric Power Corporation)', url: 'https://cyber.kepco.co.kr' },
    ],
    koPath: '/daily/electric',
  },
  '/en/subway': {
    intro: 'Seoul Metro fares are distance-based and the base fare covers the first 10 km. T-money cards are ₩100 cheaper per ride than single-use tickets and enable free bus–subway transfers within 30 minutes.',
    formula: [
      'Base fare = ₩1,250 (T-money) or ₩1,350 (single ticket), covers the first 10 km',
      '10–50 km: +₩100 for every 5 km started',
      'Beyond 50 km: +₩100 for every 8 km started',
    ],
    points: [
      'Travel time is an estimate of about 2.5 minutes per km, including stops — real schedules depend on the line and transfers.',
      'A single-use ticket includes a ₩500 deposit that you refund at a deposit-refund machine when you exit.',
      'Children (6–12) and teens (13–18) get reduced fares, applied automatically with a registered T-money card.',
      'Fares shown are standard Seoul Metro rates for the 2026 fare schedule; other metropolitan areas set their own fares.',
    ],
    sources: [
      { name: 'Seoul Metro', url: 'https://www.seoulmetro.co.kr' },
    ],
    koPath: '/daily/transport',
  },
  '/en/korean-age': {
    intro: 'Korea moved to international age (만 나이) for all legal purposes in June 2023. The traditional Korean age (세는 나이) and year age (연 나이) still appear in everyday conversation and a few school-related rules.',
    formula: [
      'International age = current year − birth year (−1 if your birthday has not yet passed this year)',
      'Korean age = current year − birth year + 1',
      'Year age = current year − birth year',
      'Zodiac animal = birth year mod 12',
    ],
    points: [
      'Korean age counts you as 1 at birth and adds a year on January 1st, so it is 1–2 years older than international age.',
      'The 12-year zodiac cycle (띠) follows the lunar new year, so people born in January or early February before Seollal are assigned the previous year’s animal in Korean tradition. This calculator uses the calendar birth year.',
      'Use international age for contracts, insurance, school entry, and anything official since June 2023.',
    ],
    sources: [
      { name: 'Korean Law Information Center (법령정보센터)', url: 'https://www.law.go.kr' },
    ],
    koPath: '/daily/age',
  },
  '/en/f2-visa-points': {
    intro: 'The F-2-7 residence visa is scored on a points table published by the Ministry of Justice. There is no single mandatory requirement: age, education, income, Korean language, bonuses, and deductions add up, and you qualify at 80 points or more.',
    formula: [
      'Total = age (max 25) + education (max 25) + income (max 60) + Korean language (max 20) + bonuses (max +40) + penalties (up to −70)',
      'Income points scale with pre-tax annual income: ₩30M → 30, ₩50M → 45, ₩100M+ → 60',
      'Stay period: 80–109 → 1 yr · 110–119 → 2 yrs · 120–129 → 3 yrs · 130+ → 5 yrs',
    ],
    points: [
      'Income is the heaviest category and is taken from your previous year’s certificate of income amount (소득금액증명원), not your current contract.',
      'Korean language points come from TOPIK level or KIIP stage — only the higher of the two counts, though KIIP Stage 5 also adds a bonus.',
      'Degrees earned outside Korea must be apostilled or consular-legalised before immigration will score them.',
      'Bonus and deduction items are revised more often than the core table; treat the result as an estimate and confirm before filing.',
    ],
    sources: [
      { name: 'HiKorea (Korea Immigration Service)', url: 'https://www.hikorea.go.kr' },
      { name: 'National Tax Service (소득금액증명)', url: 'https://www.hometax.go.kr' },
    ],
  },
  '/en/visa-check': {
    intro: 'Korea has several work and residence visa categories and the right one depends on what you will do, your qualifications, and how long you plan to stay. This checker maps your answers to the most common visa types.',
    points: [
      'E-2 is for English/school teaching, E-7 for professional and skilled roles sponsored by an employer, and F-2 (points-based residence) for long-term skilled residents who want to change jobs freely.',
      'E-7 holders generally need a minimum salary set by the Ministry of Justice (multiple of GNI per capita) and a degree or relevant experience in the field.',
      'F-5 permanent residency typically requires 5+ years of legal residence, stable income, and Korean language ability (TOPIK 5+ or KIIP completion); marriage (F-6) and F-2 routes can lead there sooner.',
      'This is a guide only — the final category is decided by the immigration office when you apply.',
    ],
    sources: [
      { name: 'HiKorea (Korea Immigration Service)', url: 'https://www.hikorea.go.kr' },
    ],
  },

  '/en/air-fryer': {
    points: [
      'The conversion rule is approximate: air fryers circulate hot air faster than a conventional oven, so the calculator lowers the oven temperature by 15°C and multiplies the cooking time by 0.8.',
      'Thick or frozen foods may need 2–3 extra minutes; check a few minutes early the first time you convert a recipe.',
      'Results are a starting point — ovens and air fryer models vary in power and basket size.',
    ],
    koPath: '/daily/airfryer',
  },
  '/en/alcohol': {
    intro: 'Blood alcohol concentration (BAC) is estimated with the Widmark formula. Korea lowered the legal driving limit to 0.03% in 2019, so even one or two drinks can exceed it.',
    formula: [
      'Alcohol (g) = volume (ml) × drinks × ABV ÷ 100 × 0.789',
      'BAC = alcohol (g) ÷ (weight (kg) × r × 10), r = 0.68 (male) or 0.55 (female)',
      'Current BAC = initial BAC − elapsed hours × 0.015% per hour',
      'Hours to zero = current BAC ÷ 0.015',
    ],
    points: [
      'Korea’s DUI thresholds: 0.03% → licence suspension and fine; 0.08% and above → licence revocation and criminal charges.',
      'Food, metabolism, body composition, and time since drinking all affect real BAC — this is an estimate only.',
      'Use a designated driver service (대리운전) or a taxi instead of driving after drinking.',
    ],
    koPath: '/daily/alcohol',
  },
  '/en/body-fat': {
    intro: 'This uses the US Navy circumference method, which estimates body density from a few tape-measure measurements and converts it to body fat percentage.',
    formula: [
      'Men: 495 ÷ (1.0324 − 0.19077 × log10(waist − neck) + 0.15456 × log10(height)) − 450',
      'Women: 495 ÷ (1.29579 − 0.35004 × log10(waist + hip − neck) + 0.22100 × log10(height)) − 450',
    ],
    points: [
      'Measure waist at navel level, neck just below the Adam’s apple, and hip at the widest point (women). Keep the tape snug and level.',
      'Categories follow common US Navy / ACE reference ranges for men and women shown in the table.',
      'A tape-measure estimate differs from DEXA or InBody by a few percentage points.',
    ],
    koPath: '/health/bodyfat',
  },
  '/en/calorie': {
    intro: 'Daily calorie needs are calculated with the Mifflin-St Jeor equation, the standard predictive formula for resting energy expenditure, then multiplied by an activity factor.',
    formula: [
      'Men: BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5',
      'Women: BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age − 161',
      'TDEE = BMR × activity factor (1.2 to 1.9)',
      'Mild loss −250 kcal · loss −500 kcal · gain +300 kcal per day',
    ],
    points: [
      'Activity factors: 1.2 sedentary, 1.375 light, 1.55 moderate, 1.725 very active, 1.9 extremely active.',
      'A 500 kcal daily deficit corresponds to roughly 0.5 kg of fat loss per week.',
      'This is an estimate; individual metabolism, muscle mass, and medical conditions can shift it.',
    ],
    koPath: '/daily/calorie',
  },
  '/en/character-counter': {
    points: [
      'Characters are counted as Unicode code points in the browser; bytes are UTF-8, so Korean characters take 3 bytes and emoji up to 4.',
      'Platform limits shown: Twitter/X 280, Instagram caption 2,200, YouTube title 100, LinkedIn 3,000, Facebook 63,206.',
      'Reading time assumes 200 words per minute.',
    ],
    koPath: '/daily/charcount',
  },
  '/en/compound': {
    intro: 'Compound interest grows your balance by earning returns on both the original principal and the interest already earned, including on regular monthly contributions.',
    formula: [
      'Final = principal × (1 + r)^n + monthly × ((1 + r)^n − 1) ÷ r, where r = annual rate ÷ 12 and n = years × 12',
      'Total invested = principal + monthly × years × 12',
      'Rule of 72: years to double ≈ 72 ÷ annual rate',
    ],
    points: [
      'The calculation assumes contributions at the end of each month and a constant annual return compounded monthly.',
      'Korean bank deposits typically pay 3–4% a year; long-run stock market returns have averaged roughly 7–10% with much more volatility.',
      'Returns are before tax and fees (Korean interest income is taxed at 15.4% for residents unless sheltered).',
    ],
    koPath: '/daily/compound',
  },
  '/en/crypto': {
    points: [
      'Net profit = (current value − invested amount) − buy fee − sell fee. Return rate is calculated before fees, net return after fees.',
      'In Korea, crypto gains above ₩2.5 million a year were scheduled to be taxed at 22% including local tax, but the start date has been postponed more than once — check the current law before filing.',
      'Korean exchanges require a real-name bank account linked to the exchange; foreign residents may face restrictions on KRW accounts.',
      'Prices and fees change constantly; this is a reference calculation, not investment advice.',
    ],
    sources: [
      { name: 'National Tax Service', url: 'https://www.nts.go.kr' },
    ],
    koPath: '/daily/crypto',
  },
  '/en/date-converter': {
    points: [
      'Korea uses the Gregorian calendar officially; lunar holidays (Seollal, Chuseok) follow the lunisolar calendar and shift each year — the 2026 dates shown are the official holiday dates.',
      'The zodiac year (띠) follows the lunar new year in tradition; this calculator uses the calendar year.',
      'The “days in Korea” counter is simply today minus your arrival date.',
    ],
    koPath: '/daily/lunar',
  },
  '/en/delivery-fee': {
    points: [
      'Domestic parcel prices are reference ranges for standard-sized packages from major Korean couriers (CJ Logistics, Korea Post, Lotte, Hanjin); the cheapest option for each size is highlighted.',
      'Packages above the size or weight limit can be refused or charged a surcharge — check the limit shown for each size.',
      'International shipping options listed are typical ranges only; exact rates depend on destination weight and service.',
    ],
    koPath: '/daily/delivery',
  },
  '/en/due-date': {
    intro: 'The due date is estimated with Naegele’s rule: the first day of the last menstrual period plus 280 days (40 weeks).',
    formula: [
      'Due date = first day of last menstrual period + 280 days',
      'Current week = days since LMP ÷ 7; trimester 1 = weeks 1–12, 2 = 13–27, 3 = 28–40',
    ],
    points: [
      'An ultrasound dating scan may adjust the due date, especially in the first trimester.',
      'In Korea, pregnancy is usually confirmed at an OB-GYN (산부인과); the 고운맘카드 covers up to ₩1,000,000 of prenatal care for NHI subscribers.',
      'This is an estimate for planning only — follow your doctor’s dating.',
    ],
    sources: [
      { name: 'National Health Insurance Service', url: 'https://www.nhis.or.kr' },
    ],
    koPath: '/daily/due-date',
  },
  '/en/emergency': {
    points: [
      'Main numbers: 112 police, 119 fire and ambulance, 1345 immigration contact centre, 1588-0112 English emergency assistance, 1330 Korea Travel Hotline.',
      'Ambulance dispatch is free; emergency treatment is covered by National Health Insurance at 70–80% if you are enrolled.',
      'Keep your ARC and insurance card with you; Korean ERs triage by severity.',
    ],
    sources: [
      { name: 'Korea 119 Emergency Services', url: 'https://www.119.go.kr' },
      { name: 'HiKorea (1345)', url: 'https://www.hikorea.go.kr' },
    ],
  },
  '/en/exchange-tip': {
    points: [
      'The comparison applies each method’s typical spread to a reference mid-market rate and subtracts any fixed fee, then ranks the methods by the won you actually receive.',
      'Reference rates used here are illustrative; real rates change daily and card issuers add their own spread.',
      'Always choose to pay in KRW (not DCC) when a merchant offers to convert.',
    ],
    koPath: '/daily/exchange',
  },
  '/en/gold': {
    formula: [
      'Value = weight × unit factor × price per gram',
      '1 don (돈) = 3.75 g · 1 nyang (냥) = 10 don = 37.5 g · 1 troy ounce = 31.1035 g',
    ],
    points: [
      'Korean gold shops (종로 금은방) quote per don; international markets quote per troy ounce.',
      'The default price per gram is a reference only — enter the current market price before relying on the result.',
      'Physical gold includes 10% VAT; the KRX Gold Market is VAT-exempt and capital-gains-tax-free.',
    ],
    koPath: '/daily/gold',
  },
  '/en/grocery': {
    points: [
      'Price ranges are approximate 2026 Korean retail prices for one typical unit of each item, and show the cheapest usual place to buy it.',
      'Weekly estimate = sum of quantity × low/high price; monthly estimate multiplies by 4.',
      'Traditional markets and Coupang are usually cheapest for fresh produce and bulk staples respectively.',
    ],
    koPath: '/daily/grocery',
  },
  '/en/hospital': {
    points: [
      'With National Health Insurance (NHI), you pay a co-payment (usually 30% at clinics, 40–50% at hospitals, 20% at pharmacies); without NHI you pay 100% of the listed cost.',
      'Prices are approximate 2026 ranges and exclude non-covered treatments such as cosmetic procedures or private rooms.',
      'Bring your ARC and NHI card to registration (접수); large hospitals may ask for a referral letter from a clinic.',
    ],
    sources: [
      { name: 'National Health Insurance Service', url: 'https://www.nhis.or.kr' },
    ],
    koPath: '/daily/hospital',
  },
  '/en/internet-speed': {
    points: [
      'Monthly prices are reference 2026 plan prices for home broadband (KT, SK Broadband, LG U+) and mobile data plans (major carriers and MVNOs).',
      'Home internet contracts in Korea usually run 3 years with an early-termination fee if you leave early.',
      'An ARC (Alien Registration Card) is needed to sign up in store or online.',
    ],
    koPath: '/daily/telecom',
  },
  '/en/korean-phrases': {
    points: [
      'Phrases are grouped by situation (greetings, ordering food, shopping, transport, emergencies) with pronunciation written for English speakers.',
      'Polite endings (-요 / -습니다) are the safe choice with strangers and elders; casual speech (반말) is only for close friends.',
      'Korean uses two number systems: native Korean for counting and hours, Sino-Korean for money, dates, and minutes.',
    ],
  },
  '/en/lunar-calendar': {
    points: [
      '2026 Korean public holidays and their lunar dates follow the official Korean calendar notice; lunar dates shift each year against the Gregorian calendar.',
      'Seollal (Lunar New Year) and Chuseok (Korean Thanksgiving) are the two major multi-day holidays, when many businesses and clinics close.',
      'The D-day counter uses your device’s current date.',
    ],
    sources: [
      { name: 'Korea Astronomy and Space Science Institute (KASI)', url: 'https://www.kasi.re.kr' },
    ],
    koPath: '/daily/lunar',
  },
  '/en/paint': {
    formula: [
      'Wall area = 2 × (width + length) × height − doors × 1.71㎡ − windows × 1.8㎡',
      'Paint = (net wall area + ceiling) × coats ÷ 8㎡ per litre',
      'Wallpaper rolls = net wall area ÷ 16.5㎡ × 1.1 (10% waste)',
    ],
    points: [
      'Paint coverage of about 8㎡ per litre per coat and a standard Korean wallpaper roll of 1.06 m × 15.6 m (about 16.5㎡) are typical assumptions.',
      'Estimates exclude primer, installation labour, and furniture moving; costs use typical Korean retail prices.',
      'Korean apartments usually have wallpaper rather than paint; professional 도배 typically costs ₩150,000–300,000 per room.',
    ],
    koPath: '/daily/paint',
  },
  '/en/password': {
    points: [
      'Passwords are generated locally in your browser using crypto.getRandomValues — nothing is sent to a server.',
      'Entropy is length × log2(character pool size); 60+ bits is reasonable for most accounts, 80+ for important ones.',
      'Use a different password for every account and a password manager to store them.',
    ],
    koPath: '/daily/password',
  },
  '/en/phone-cost': {
    points: [
      'Plans are filtered by your data usage and sorted by your priority (lowest price, 5G first, or major-carrier coverage).',
      'Contract discounts shown (about 15% for 1 year, 25% for 2 years) are typical carrier discounts; no-contract options are MVNO plans.',
      'An ARC is needed to register a number; MVNOs (알뜰폰) usually offer the cheapest no-contract plans.',
    ],
    koPath: '/daily/phone',
  },
  '/en/public-holiday': {
    points: [
      '2026 Korean public holidays follow the official government holiday schedule, including substitute holidays (대체공휴일) when a holiday falls on a weekend.',
      'Days off shown are the official holiday days; some holidays are multi-day (Seollal, Chuseok).',
      'The countdown uses your device’s current date.',
    ],
    sources: [
      { name: 'Korea Public Holiday Calendar', url: 'https://www.korea.net' },
    ],
    koPath: '/daily/holiday',
  },
  '/en/pyeong': {
    intro: 'Pyeong (평) is the traditional Korean unit of floor area. Official listings use square metres, but people still talk about apartment sizes in pyeong.',
    formula: [
      '1 pyeong = 3.3058㎡',
      '1㎡ = 0.3025 pyeong',
      '1㎡ = 10.7639 sq ft',
    ],
    points: [
      'A “33-pyeong” apartment usually means gross/supply area (공급면적) of about 109㎡, with an exclusive area (전용면적) of about 84㎡.',
      'Check the 전용면적 in the listing to know the actual living space — it is typically 70–80% of the supply area.',
      'The conversion uses exactly 3.3058㎡ per pyeong.',
    ],
    koPath: '/daily/pyeong',
  },
  '/en/random': {
    points: [
      'Numbers are drawn with the browser’s cryptographic random generator (crypto.getRandomValues).',
      'For the 6/45 lottery preset, 6 distinct numbers are drawn from 1–45 and sorted — each combination is equally likely.',
      'Past draws do not affect future ones; this is for entertainment only.',
    ],
    koPath: '/daily/random',
  },
  '/en/size-converter': {
    points: [
      'Shoe sizes are converted to Korean millimetres (mm), which is how Korean shoe shops label shoes (e.g. 270 = EU 42).',
      'Korean clothing sizes are usually labelled 85/90/95/100 (women/men) or S/M/L; use the waist-inch chart for pants.',
      'Fit varies by brand — use these tables as a starting guide.',
    ],
    koPath: '/daily/unit',
  },
  '/en/sleep': {
    formula: [
      'Each sleep cycle lasts about 90 minutes',
      'Wake time = bedtime + time to fall asleep + cycles × 90 minutes',
      'Bedtime = wake time − time to fall asleep − cycles × 90 minutes',
    ],
    points: [
      'You feel best waking at the end of a cycle, so the calculator shows 4, 5 and 6 cycles (6, 7.5 and 9 hours).',
      '15 minutes to fall asleep is a typical default; adjust to your own average.',
      'Adults need 7–9 hours (5 cycles) a night on average.',
    ],
    koPath: '/health/sleep',
  },
  '/en/tax-calendar': {
    points: [
      'Dates follow the 2026 Korean tax filing calendar: year-end settlement in January–February, comprehensive income tax in May (1–31 May), property tax in July and September, and other filings throughout the year.',
      'Missing a deadline adds a 10–20% penalty plus daily interest; voluntary late filing before notice reduces the penalty.',
      'Employed workers usually have year-end settlement handled by their employer; freelancers and business owners file in May.',
    ],
    sources: [
      { name: 'National Tax Service (Hometax)', url: 'https://www.hometax.go.kr' },
    ],
    koPath: '/tax/calendar',
  },
  '/en/timezone': {
    points: [
      'Korea Standard Time (KST) is UTC+9 all year; Korea does not observe daylight saving time.',
      'Offsets to other cities shown are the difference from Seoul; cities with daylight saving may shift by an hour seasonally.',
      'Use the business-hours table to find a good time to call home or attend a meeting.',
    ],
    koPath: '/daily/timezone',
  },
  '/en/tip-calculator': {
    points: [
      'Tipping is not customary in Korea: restaurant, taxi, cafe and hotel prices already include service, and tips are not expected.',
      'The calculator is for trips to countries where tipping is customary; it splits a bill plus tip evenly or per person.',
      'Some upscale international hotels and tour guides may accept a small tip, but it is never obligatory.',
    ],
    koPath: '/daily/tip-split',
  },
  '/en/water-intake': {
    formula: [
      'Base intake = weight (kg) × 30 ml',
      'Adjusted = base × activity factor (1.0 sedentary, 1.2 moderate, 1.4 active, 1.6 athlete)',
      'Summer adds 500 ml; cups = total ÷ 250 ml',
    ],
    points: [
      'Total includes water from drinks and food; about 20% of daily fluid usually comes from food.',
      'Hot weather, exercise, and illness increase needs; kidney or heart conditions may require medical limits.',
      'This is a general guideline, not medical advice.',
    ],
    koPath: '/health/water',
  },
  '/en/weather': {
    points: [
      'Temperatures are typical monthly averages for Seoul; the south (Busan, Jeju) and mountains are milder or colder respectively.',
      'The rainy season (장마) runs from late June to late July, and summers are hot and humid; winters are cold and dry.',
      'Check the Korea Meteorological Administration forecast for daily conditions.',
    ],
    sources: [
      { name: 'Korea Meteorological Administration', url: 'https://www.weather.go.kr' },
    ],
  },
};

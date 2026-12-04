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
};

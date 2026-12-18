/**
 * 영문 계산기 페이지에 붙는 "Korea Culture Tip" 데이터.
 *
 * 숫자만 보고 나가면 남지 않는 것이 있어서, 계산기마다 한국에서 왜 이렇게 동작하는지
 * 짧고 생생한 문화·생활 배경 한 토막을 붙인다. 각 팁은 가능하면
 *  - /en/guide/* (검색 색인이 허용된 가이드)와
 *  - 관련 문화 도구
 * 로 이어져 계산기 ↔ 가이드 ↔ 문화 도구 사이의 순환 유입을 만든다.
 *
 * 원칙
 * - 확인되지 않은 통계·수치는 쓰지 않는다(법·제도는 이 사이트의 계산기 기준과 맞춘다).
 * - body 는 2~3문장, 한 문단. 재미있되 사실만.
 */

export interface KoreaCultureTipData {
  emoji: string;
  title: string;
  body: string;
  guide?: { href: string; label: string };
  tool?: { href: string; label: string };
}

export const KOREA_CULTURE_TIPS: Record<string, KoreaCultureTipData> = {
  // ── Money & Tax ──────────────────────────────────────────────
  '/en/tax-comparison': {
    emoji: '🧮',
    title: 'Why foreign workers get a 19% flat-tax choice',
    body: 'Korea normally taxes income on a progressive scale from 6% to 45%, but foreign employees can elect a flat 19% rate (plus 1.9% local income tax) instead. It is an either-or choice for the year: the flat rate skips almost every deduction and credit, so it only wins at higher salaries.',
    guide: { href: '/en/guide/tax-guide', label: 'Korea income tax guide' },
    tool: { href: '/en/salary', label: 'Salary Calculator' },
  },
  '/en/salary': {
    emoji: '🧾',
    title: 'Your payslip speaks a different language',
    body: 'Korean job offers are quoted as annual gross pay (세전 연봉), but what lands in your account is cut by the "four social insurances" (4대보험) and income tax before payday. Your employer pays a matching share of those insurances on top — it just never appears on your payslip.',
    guide: { href: '/en/guide/salary-guide', label: 'Understanding your payslip' },
    tool: { href: '/en/tax-comparison', label: 'Flat vs Progressive Tax' },
  },
  '/en/income-tax': {
    emoji: '📅',
    title: 'February is for employees, May is for freelancers',
    body: 'Salaried workers do not file a yearly return by hand: employers withhold tax monthly and reconcile the exact amount in February during year-end settlement (연말정산). Freelancers and the self-employed file comprehensive income tax (종합소득세) themselves in May.',
    guide: { href: '/en/guide/year-end-settlement', label: 'Year-end tax settlement' },
    tool: { href: '/en/tax-calendar', label: 'Tax Calendar' },
  },
  '/en/tax-calendar': {
    emoji: '🗓️',
    title: 'The Korean tax year ends in February',
    body: 'Korea\'s tax calendar clusters around two dates: January–February for year-end settlement (연말정산) and May for comprehensive income tax returns. Miss the February paperwork and you may lose deductions that only come back the next year — keep receipts for dependents, medical costs and donations.',
    guide: { href: '/en/guide/year-end-settlement', label: 'Year-end tax settlement' },
    tool: { href: '/en/income-tax', label: 'Income Tax' },
  },
  '/en/salary-negotiation': {
    emoji: '🤝',
    title: 'Negotiate in annual gross — then ask for take-home',
    body: 'Korean recruiters talk in annual gross salary (연봉), usually in 만원 units, so ₩50M is written "5,000". It is completely normal to ask what the monthly 실수령액 (take-home) would be — Korean candidates do it too, and it avoids surprises on your first payslip.',
    guide: { href: '/en/guide/salary-guide', label: 'Understanding your payslip' },
    tool: { href: '/en/salary', label: 'Salary Calculator' },
  },
  '/en/severance': {
    emoji: '📜',
    title: 'Severance pay is a legal right, not a bonus',
    body: 'After one year of work at 15+ hours a week on average, your employer owes statutory severance (퇴직금) when you leave — resignation or dismissal alike. It must be paid within 14 days of your last working day, and paying late is a criminal offence under the Labour Standards Act.',
    guide: { href: '/en/guide/severance-guide', label: 'Severance pay guide' },
    tool: { href: '/en/pension-refund', label: 'Pension Refund' },
  },
  '/en/pension-refund': {
    emoji: '🏦',
    title: 'The pension you can take home',
    body: 'National Pension contributions are shared: you pay 4.75% and your employer pays the same (2026). When you leave Korea for good, citizens of countries with a social security agreement or reciprocity can claim a lump-sum refund of your own contributions plus interest — the employer\'s half stays in the fund.',
    guide: { href: '/en/guide/pension-guide', label: 'National pension for foreigners' },
    tool: { href: '/en/exchange-tip', label: 'Exchange Tips' },
  },
  '/en/health-insurance': {
    emoji: '🏥',
    title: 'Everyone staying six months joins NHI',
    body: 'Since 2019, foreigners staying six months or longer must join National Health Insurance (국민건강보험). As an employee you pay 3.595% of your monthly salary (2026) and your employer pays the other half — so the premium on your payslip is only half the real cost.',
    guide: { href: '/en/guide/health-insurance-guide', label: 'Korean health insurance guide' },
    tool: { href: '/en/hospital', label: 'Hospital Costs' },
  },
  '/en/compound': {
    emoji: '💰',
    title: 'Koreans save in two flavours: 예금 and 적금',
    body: 'A lump sum you park for a fixed term is 예금 (time deposit); a monthly installment you pay in is 적금 (installment savings). Your account\'s extra features can shift the effective rate a lot, so Koreans compare "우대금리" (bonus rates) carefully before opening one.',
    guide: { href: '/en/guide/banking-guide', label: 'Opening a bank account' },
    tool: { href: '/en/cost-of-living', label: 'Cost of Living' },
  },
  '/en/crypto': {
    emoji: '₿',
    title: 'Korea has its own crypto market culture',
    body: 'Korean exchanges like Upbit and Bithumb trade around the clock in won, and the gap between Korean and overseas prices is nicknamed the "Kimchi premium". Foreign residents usually need an Alien Registration Card and a Korean bank account to verify on a won exchange.',
    guide: { href: '/en/guide/banking-guide', label: 'Opening a bank account' },
    tool: { href: '/en/income-tax', label: 'Income Tax' },
  },
  '/en/gold': {
    emoji: '🪙',
    title: 'Gold is weighed in "don" (돈), not grams',
    body: 'Jewellers in Korea traditionally quote gold in don (1 돈 = 3.75 g) and nyang (10 돈). Gold also shows up at family milestones — a gold ring for a baby\'s first birthday (돌) or a wedding gift (예물) is a classic Korean gesture.',
    guide: { href: '/en/guide/shopping-guide', label: 'Shopping in Korea' },
    tool: { href: '/en/exchange-tip', label: 'Exchange Tips' },
  },
  '/en/exchange-tip': {
    emoji: '💱',
    title: 'Where Koreans go to change money',
    body: 'Myeongdong money changers usually beat banks and the airport on USD and Yen, and ATMs in convenience stores accept foreign cards around the clock. At any card terminal, always pick "pay in KRW" — choosing your home currency (DCC) quietly adds 3–5%.',
    guide: { href: '/en/guide/remittance-guide', label: 'Sending money home' },
    tool: { href: '/en/pension-refund', label: 'Pension Refund' },
  },

  // ── Housing ──────────────────────────────────────────────────
  '/en/rent': {
    emoji: '🏠',
    title: 'Jeonse: handing over years of savings',
    body: 'Jeonse (전세) is a uniquely Korean lease: you pay a large lump-sum deposit (often 50–80% of the home\'s value) and live rent-free for two years, then get the full deposit back. By law the landlord must return it at the end of the lease — keep the contract, move-in date, and bank records carefully.',
    guide: { href: '/en/guide/housing-guide', label: 'Jeonse, Wolse and everything between' },
    tool: { href: '/en/move-in-cost', label: 'Move-in Cost' },
  },
  '/en/move-in-cost': {
    emoji: '🔑',
    title: 'The costs that surprise every newcomer',
    body: 'On top of the deposit, Korean move-in day brings an agent commission (복비, by law a percentage of rent or deposit), a new door lock, utility hookups and the moving truck. Most of it is negotiable or optional — but the deposit and commission are not.',
    guide: { href: '/en/guide/apartment-guide', label: 'Renting an apartment' },
    tool: { href: '/en/rent', label: 'Jeonse vs Wolse' },
  },
  '/en/electricity': {
    emoji: '⚡',
    title: 'Why summer electricity bills make Koreans sweat',
    body: 'Korea\'s residential electricity uses progressive tiers: the more kWh you use, the higher the per-unit price, and summer air conditioning can push a small apartment into the top tier. Many households use a fan beside the AC and keep it at 26–28°C — that is the "현명한 소비" style you\'ll hear about.',
    guide: { href: '/en/guide/cost-of-living-guide', label: 'Cost of living guide' },
    tool: { href: '/en/rent', label: 'Jeonse vs Wolse' },
  },
  '/en/pyeong': {
    emoji: '📐',
    title: 'Koreans still measure homes in pyeong (평)',
    body: 'Even though the law uses square metres, Koreans still describe apartments in pyeong: 1 평 ≈ 3.31 ㎡, so the classic "34평" apartment is about 112 ㎡. When apartment ads say 59㎡ or 84㎡, that is the 전용면적 (net area), not the old pyeong figure.',
    guide: { href: '/en/guide/housing-guide', label: 'Jeonse, Wolse and everything between' },
    tool: { href: '/en/rent', label: 'Jeonse vs Wolse' },
  },
  '/en/paint': {
    emoji: '🎨',
    title: 'In Korea, wallpaper is part of the lease',
    body: 'Many Korean lease contracts mention wallpaper and flooring (도배·장판) — landlords often refresh them between tenants, or the tenant agrees to restore the walls at move-out. Check your contract and take photos at move-in: that photo log protects your deposit.',
    guide: { href: '/en/guide/apartment-guide', label: 'Renting an apartment' },
    tool: { href: '/en/move-in-cost', label: 'Move-in Cost' },
  },

  // ── Living in Korea ──────────────────────────────────────────
  '/en/cost-of-living': {
    emoji: '🏙️',
    title: 'Budget like a Seoul local',
    body: 'Koreans usually quote monthly pay and rent in 만원 (10,000 won) — "월세 50" means ₩500,000 a month. Housing takes the biggest bite, then eating out and mobile plans; convenience stores and local markets keep the rest of your budget low.',
    guide: { href: '/en/guide/cost-of-living-guide', label: 'Cost of living in Korea' },
    tool: { href: '/en/salary', label: 'Salary Calculator' },
  },
  '/en/grocery': {
    emoji: '🛒',
    title: 'Where locals actually shop',
    body: 'Fresh produce and meat are cheapest at traditional markets (시장), where vendors may throw in a handful of green onions as service (서비스). Big marts like E-Mart and Homeplus run frequent "1+1" deals, and Coupang\'s next-morning delivery is a national habit.',
    guide: { href: '/en/guide/shopping-guide', label: 'Shopping in Korea' },
    tool: { href: '/en/cost-of-living', label: 'Cost of Living' },
  },
  '/en/subway': {
    emoji: '🚇',
    title: 'Tap, transfer, ride — the 30-minute rule',
    body: 'With a T-money card you can hop between subway and bus for free when you tap the transfer within 30 minutes, up to four transfers on one fare. Most lines start around 5:30 a.m. and last trains leave terminal stations around 11:00–11:30 p.m.',
    guide: { href: '/en/guide/transportation-guide', label: 'Subway, bus, KTX and taxi' },
    tool: { href: '/en/emergency', label: 'Emergency Numbers' },
  },
  '/en/internet-speed': {
    emoji: '📶',
    title: 'Korea is the country of PC bangs (PC방)',
    body: 'Internet cafés packed with high-spec PCs are a Korean institution — you can game for hours for a few thousand won, with food delivered to your seat. At home, fibre broadband is fast and common; a 100 Mbps plan is usually plenty for streaming and video calls.',
    guide: { href: '/en/guide/phone-guide', label: 'Getting a phone in Korea' },
    tool: { href: '/en/phone-cost', label: 'Phone Plans' },
  },
  '/en/phone-cost': {
    emoji: '📱',
    title: 'Phone shops: 대리점 vs online',
    body: 'Koreans buy mobile plans either at a carrier agency (대리점) or online, and many save by using an MVNO (알뜰폰) with the same network for less. You need an Alien Registration Card for a proper contract — before that, a prepaid SIM is the usual bridge.',
    guide: { href: '/en/guide/phone-guide', label: 'Getting a phone in Korea' },
    tool: { href: '/en/internet-speed', label: 'Internet Plans' },
  },
  '/en/delivery-fee': {
    emoji: '📦',
    title: 'Korea delivers almost anything, fast',
    body: 'Online orders often arrive the next morning, and parcels can be dropped at a convenience-store courier counter (편의점 택배) or a doorstep locker. That speed is why so many small errands in Korea end with "그냥 시켜 먹자" — let\'s just order it.',
    guide: { href: '/en/guide/delivery-apps', label: 'Korean delivery apps' },
    tool: { href: '/en/grocery', label: 'Grocery Prices' },
  },
  '/en/hospital': {
    emoji: '🩺',
    title: 'Small clinic first, big hospital later',
    body: 'For everyday illness Koreans go to a neighbourhood clinic (의원) — often internal medicine, ENT or dermatology — and only head to a large hospital (대학병원) for serious cases. Visits are quick and cheap with NHI, and pharmacies (약국) are usually next door.',
    guide: { href: '/en/guide/healthcare-guide', label: 'Using the healthcare system' },
    tool: { href: '/en/health-insurance', label: 'Health Insurance' },
  },
  '/en/emergency': {
    emoji: '🚨',
    title: 'Four numbers every foreign resident should save',
    body: '112 is police, 119 is fire and ambulance (the ambulance ride itself is free), 1345 is the immigration help line in multiple languages, and 1339 is the 24-hour medical consultation line. 1345 and 1339 are the ones newcomers wish they had saved earlier.',
    guide: { href: '/en/guide/first-90-days', label: 'First 90 days in Korea' },
    tool: { href: '/en/hospital', label: 'Hospital Costs' },
  },
  '/en/weather': {
    emoji: '🌤️',
    title: 'Korea has a fifth season called 장마',
    body: 'Just as Korean summer gets hot, the monsoon (장마) arrives in late June and lasts into July with days of rain. Spring also brings yellow dust (황사) and fine dust (미세먼지) alerts, so Korean weather apps show an air-quality score alongside the temperature.',
    tool: { href: '/en/public-holiday', label: 'Public Holidays' },
  },

  // ── Visa ─────────────────────────────────────────────────────
  '/en/visa-check': {
    emoji: '🛂',
    title: 'Your visa quietly decides everything else',
    body: 'Your visa status shapes whether you can work part-time, join NHI, claim a pension refund, and how long you can stay outside Korea. After arrival, the Alien Registration Card (ARC) is the key to a bank account and phone contract — apply well inside the 90-day deadline.',
    guide: { href: '/en/guide/visa-guide', label: 'Korea visa types for workers' },
    tool: { href: '/en/f2-visa-points', label: 'F-2-7 Visa Points' },
  },
  '/en/f2-visa-points': {
    emoji: '🛂',
    title: 'The F-2-7 points system, at a glance',
    body: 'The F-2 residence visa has a points track (F-2-7) that scores things like TOPIK level, income, age, and KIIP completion. You need 80 points to qualify — and an F-2 in turn opens the door to a more stable life and eventually to permanent residency (F-5).',
    guide: { href: '/en/guide/visa-guide', label: 'Korea visa types for workers' },
    tool: { href: '/en/visa-check', label: 'Visa Checker' },
  },

  // ── Culture & Daily ──────────────────────────────────────────
  '/en/korean-age': {
    emoji: '🎂',
    title: 'Why Koreans ask your age so early',
    body: 'Age decides which honorific you use, who pours drinks, and even who pays — so Koreans often ask your age soon after meeting, before your name. Since June 2023 the legal standard is international age (만 나이), but the traditional 세는 나이 and the twelve zodiac animals (띠) are still everyday conversation.',
    guide: { href: '/en/guide/korean-age-guide', label: 'The Korean age system' },
    tool: { href: '/en/korean-phrases', label: 'Korean Phrases' },
  },
  '/en/korean-phrases': {
    emoji: '🗣️',
    title: 'Add "-yo" and you are almost always safe',
    body: 'Korean has speech levels: the polite 해요체 ending in -요 is safe with strangers and elders, formal -습니다 is for offices and announcements, and 반말 (casual) is only for close friends or younger people. You will also hear two number systems — native Korean for counting and ages, Sino-Korean for money, dates and minutes.',
    guide: { href: '/en/guide/learning-korean', label: 'Learning Korean for free' },
    tool: { href: '/en/korean-age', label: 'Korean Age' },
  },
  '/en/lunar-calendar': {
    emoji: '🌙',
    title: 'Seollal and Chuseok follow the moon',
    body: 'Korea\'s two biggest holidays are lunar: Seollal (Lunar New Year) and Chuseok (harvest festival). Families gather for ancestral rites (차례), bow to elders (세배) for blessing money (세뱃돈), eat tteokguk or songpyeon, and visit ancestral graves (성묘) — and the whole country travels home at once.',
    tool: { href: '/en/public-holiday', label: 'Public Holidays' },
  },
  '/en/public-holiday': {
    emoji: '🎌',
    title: 'Koreans call a public holiday a "red day" (빨간날)',
    body: 'On Korean calendars public holidays are printed in red, so "빨간날" is the casual word for a day off. Since 2023 a substitute-holiday rule (대체공휴일) moves many holidays that fall on a weekend to the next weekday — and working a holiday should earn 150% holiday pay.',
    guide: { href: '/en/guide/working-rights', label: 'Foreign worker rights' },
    tool: { href: '/en/lunar-calendar', label: 'Lunar Calendar 2026' },
  },
  '/en/tip-calculator': {
    emoji: '💵',
    title: 'No tipping — and splitting is normal',
    body: 'Service is included in Korean prices, so a tip can genuinely confuse your server. When friends eat together, someone works out the bill and everyone sends their share on the spot via KakaoPay or Toss — Koreans call this 더치페이 (or N빵), and it is not considered stingy.',
    guide: { href: '/en/guide/korean-food-guide', label: 'Korean food guide' },
    tool: { href: '/en/cost-of-living', label: 'Cost of Living' },
  },
  '/en/size-converter': {
    emoji: '👟',
    title: 'Korean sizes: 44/55/66 and millimetres',
    body: 'Womenswear in Korea uses the 44 / 55 / 66 numbering (roughly S / M / L), menswear 90 / 95 / 100, and shoe sizes are mostly in millimetres — 240 is 24 cm. One-size garments are often labelled "프리사이즈", so check the actual measurements before buying online.',
    guide: { href: '/en/guide/shopping-guide', label: 'Shopping in Korea' },
    tool: { href: '/en/pyeong', label: 'Pyeong Converter' },
  },
  '/en/date-converter': {
    emoji: '📅',
    title: 'Korean dates run big to small',
    body: 'Dates are written from largest unit to smallest — 2026년 12월 18일 — and weekdays are named after the five elements plus the sun and moon: 월(Mon) 화(Tue) 수(Wed) 목(Thu) 금(Fri) 토(Sat) 일(Sun). Birthdays of older Koreans are sometimes still celebrated on the lunar date (음력 생일).',
    guide: { href: '/en/guide/korean-age-guide', label: 'The Korean age system' },
    tool: { href: '/en/lunar-calendar', label: 'Lunar Calendar 2026' },
  },
  '/en/timezone': {
    emoji: '🕐',
    title: 'One time zone, no daylight saving',
    body: 'Korea keeps KST (UTC+9) all year — no spring-forward, no fall-back — and shares its time with Japan. That means the difference with home changes only if your home country changes its clocks, so double-check calls around those dates.',
    tool: { href: '/en/date-converter', label: 'Date Converter' },
  },
  '/en/alcohol': {
    emoji: '🍺',
    title: 'Drinking has its own etiquette — and a very low limit',
    body: 'Korea\'s drink-driving limit is one of the strictest: a blood alcohol level of 0.03% or more means a suspended licence, and 0.08% means revocation and possible prison. When drinking with elders, pour with two hands and turn your head away as you drink — and call a 대리운전 (designated driver) or take the subway home.',
    guide: { href: '/en/guide/nightlife-guide', label: 'Nightlife and 노래방' },
    tool: { href: '/en/subway', label: 'Subway Fare' },
  },
  '/en/air-fryer': {
    emoji: '🍳',
    title: 'The air fryer is a small-apartment hero in Korea',
    body: 'In Korea\'s compact apartments, the air fryer (에어프라이어) became a kitchen must-have — and its most famous job is crisping up Korean fried chicken (치킨) at home. It is also how many people reheat delivery food without turning on the oven.',
    guide: { href: '/en/guide/korean-food-guide', label: 'Korean food guide' },
    tool: { href: '/en/grocery', label: 'Grocery Prices' },
  },

  // ── Health & Tools ───────────────────────────────────────────
  '/en/due-date': {
    emoji: '🤰',
    title: 'In Korea, the 100th day is a big celebration',
    body: 'Korean families mark a baby\'s 100th day (백일) and first birthday (돌) with a party and a doljabi — the baby picks up an object that supposedly predicts their future. On the medical side, NHI covers most prenatal checkups and the Goun Mom Card (고운맘카드) gives expectant mothers a prenatal allowance.',
    guide: { href: '/en/guide/healthcare-guide', label: 'Using the healthcare system' },
    tool: { href: '/en/hospital', label: 'Hospital Costs' },
  },
  '/en/body-fat': {
    emoji: '💪',
    title: 'Korea uses a stricter BMI line',
    body: 'Korean health guidelines follow the Asia-Pacific scale, where BMI 23 is considered overweight and 25 obese — lower than the 25/30 lines you may be used to. That is why Korean clinics call even a modest weight gain "비만" and why body fat can tell you more than BMI alone.',
    guide: { href: '/en/guide/healthcare-guide', label: 'Using the healthcare system' },
    tool: { href: '/en/calorie', label: 'Calorie Calculator' },
  },
  '/en/calorie': {
    emoji: '🍚',
    title: 'Rice, banchan, and free refills',
    body: 'A Korean meal is built around rice and shared side dishes (반찬), and banchan refills are usually free. A bowl of rice is around 300 kcal, so the real calorie question is not the rice — it is the fried options and the drinks on the side.',
    guide: { href: '/en/guide/korean-food-guide', label: 'Korean food guide' },
    tool: { href: '/en/grocery', label: 'Grocery Prices' },
  },
  '/en/sleep': {
    emoji: '😴',
    title: 'Why dinner can end at midnight',
    body: 'Korean work culture can stretch long, and 회식 (company dinners) often run late with repeated rounds of drinks. Many workers catch up on sleep with a short nap after lunch — Koreans call that after-meal drowsiness 식곤증 — and late-night convenience stores never close.',
    guide: { href: '/en/guide/working-rights', label: 'Foreign worker rights' },
    tool: { href: '/en/calorie', label: 'Calorie Calculator' },
  },
  '/en/water-intake': {
    emoji: '💧',
    title: 'Koreans drink warm water by habit',
    body: 'Ask for water at a restaurant and you may get a bottle straight from the fridge or a warm cup — many Koreans drink warm water (온수) with meals. Offices and cafés usually have a water purifier (정수기), and refilling a tumbler is the usual everyday habit.',
    guide: { href: '/en/guide/healthcare-guide', label: 'Using the healthcare system' },
    tool: { href: '/en/calorie', label: 'Calorie Calculator' },
  },
  '/en/character-counter': {
    emoji: '📝',
    title: 'Korean text counts in bytes, not letters',
    body: 'Korean applications often limit a self-introduction by bytes (e.g., "1,000바이트") rather than characters: each Hangul syllable is 3 bytes in UTF-8 while an English letter is 1. That is why a short Korean sentence can blow past a limit that looked fine in English.',
    guide: { href: '/en/guide/learning-korean', label: 'Learning Korean for free' },
    tool: { href: '/en/korean-phrases', label: 'Korean Phrases' },
  },
  '/en/password': {
    emoji: '🔐',
    title: 'Korean sites love a phone verification step',
    body: 'Even for simple sign-ups, Korean websites often ask you to verify your identity by text or a certificate (본인인증) tied to your Korean phone number. Keeping one spare strong password and a working Korean phone number makes almost every Korean app setup smoother.',
    guide: { href: '/en/guide/banking-guide', label: 'Opening a bank account' },
    tool: { href: '/en/character-counter', label: 'Character Counter' },
  },
  '/en/random': {
    emoji: '🎲',
    title: 'Group decisions often end in 사다리타기',
    body: 'When Koreans need to pick who pays or who goes first, they rarely argue: they play 사다리타기 (ladder game) or 팀 가르기 on a phone app. Lotto 6/45 tickets are sold at convenience stores for ₩1,000 — the odds of winning the jackpot are 1 in 8,145,060.',
    tool: { href: '/en/tip-calculator', label: 'Tipping Guide' },
  },
};

/** 경로의 문화 팁 (없으면 undefined). */
export function getKoreaCultureTip(route: string): KoreaCultureTipData | undefined {
  return KOREA_CULTURE_TIPS[route];
}

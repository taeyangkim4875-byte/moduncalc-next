/**
 * 금액을 생활 속 물건에 견주는 '현실 체감' 한 줄.
 *
 * 계산 결과가 42,000원이면 숫자만으로는 감이 안 온다. 치킨 두 마리라고 하면 바로 온다.
 * 그래서 금액보다 작거나 같은 것 중 가장 큰 단위를 골라 몇 개인지로 바꾼다.
 * (42,000원 → 통신비 45,000원보다 작으니 치킨 23,000원 → 1.8마리 → 두 마리)
 *
 * 문구는 담백하게 끝낸다. "대박", "꿀팁" 같은 말은 쓰지 않고, 사실만 짧게.
 */

interface RealityUnit {
  /** 2026년 한국에서 대충 이 정도 하는 값 (원) */
  price: number;
  name: string;
  unit: string;
}

/** 비싼 것부터. 금액 이하인 첫 단위를 고른다. */
const UNITS: RealityUnit[] = [
  { price: 13_000_000, name: '경차', unit: '대' },
  { price: 4_500_000, name: '유럽 여행', unit: '번' },
  { price: 1_400_000, name: '아이폰', unit: '대' },
  { price: 600_000, name: '월세', unit: '달치' },
  { price: 120_000, name: '장보기', unit: '번' },
  { price: 80_000, name: '주유', unit: '번' },
  { price: 45_000, name: '통신비', unit: '달치' },
  { price: 23_000, name: '치킨', unit: '마리' },
  { price: 15_000, name: '영화', unit: '편' },
  { price: 4_500, name: '커피', unit: '잔' },
  { price: 1_200, name: '라면', unit: '봉지' },
];

const ONES = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'];
const TENS = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];

/** 1~99를 우리말 수로. 3 → "세", 21 → "스물한" */
export function koCount(n: number): string {
  if (!Number.isFinite(n) || n < 1) return '한';
  const v = Math.round(n);
  if (v > 99) return String(v);
  if (v < 10) return ONES[v];
  const tens = Math.floor(v / 10);
  const ones = v % 10;
  return TENS[tens] + ONES[ones];
}

/** 결과 카드 옆에 붙일 수 있게 짧게 쓴 금액. 42,000 → "4만 2,000원" */
export function shortWon(n: number): string {
  const v = Math.round(Number.isFinite(n) ? n : 0);
  if (v < 0) return '0원';
  if (v < 10_000) return `${v.toLocaleString('ko-KR')}원`;
  if (v < 100_000_000) {
    const man = Math.floor(v / 10_000);
    const rest = v % 10_000;
    return rest
      ? `${man.toLocaleString('ko-KR')}만 ${rest.toLocaleString('ko-KR')}원`
      : `${man.toLocaleString('ko-KR')}만원`;
  }
  const eok = Math.floor(v / 100_000_000);
  const man = Math.floor((v % 100_000_000) / 10_000);
  return man
    ? `${eok}억 ${man.toLocaleString('ko-KR')}만원`
    : `${eok}억원`;
}

/**
 * 영문 페이지용 같은 환산. 단위 가격은 한국 체감 값 그대로 쓰고 이름만 영문으로 쓴다.
 */
const UNITS_EN: { price: number; name: string; plural: string }[] = [
  { price: 13_000_000, name: 'a used compact car', plural: 'used compact cars' },
  { price: 4_500_000, name: 'a trip to Europe', plural: 'trips to Europe' },
  { price: 1_400_000, name: 'an iPhone', plural: 'iPhones' },
  { price: 600_000, name: 'a month\u2019s rent', plural: 'months\u2019 rent' },
  { price: 120_000, name: 'a grocery run', plural: 'grocery runs' },
  { price: 80_000, name: 'a tank of gas', plural: 'tanks of gas' },
  { price: 45_000, name: 'a monthly phone bill', plural: 'monthly phone bills' },
  { price: 23_000, name: 'an order of fried chicken', plural: 'orders of fried chicken' },
  { price: 15_000, name: 'a movie ticket', plural: 'movie tickets' },
  { price: 4_500, name: 'a cup of coffee', plural: 'cups of coffee' },
  { price: 1_200, name: 'a pack of ramyeon', plural: 'packs of ramyeon' },
];

/** 영문 금액 표기: 42,000 → "₩42,000" */
export function shortWonEn(n: number): string {
  const v = Math.round(Number.isFinite(n) ? n : 0);
  return `\u20A9${Math.max(0, v).toLocaleString('en-US')}`;
}

/** 영문 환산 한 줄. 예) 42,000 → "about 9 cups of coffee" */
export function realityComparisonEn(amountWon: number): string | null {
  if (!Number.isFinite(amountWon) || amountWon < UNITS_EN[UNITS_EN.length - 1].price) return null;
  const found = UNITS_EN.find(u => amountWon >= u.price);
  if (!found) return null;
  const count = Math.max(1, Math.round(amountWon / found.price));
  if (count >= 100) return null;
  return `about ${count} ${count === 1 ? found.name : found.plural}`;
}

/**
 * 금액을 생활 단위로 바꾼 한 줄. 1,200원보다 작으면 감이 안 오니 null.
 * 예) 42_000 → "치킨 두 마리 값이에요."
 */
export function realityComparison(amountWon: number): string | null {
  if (!Number.isFinite(amountWon) || amountWon < UNITS[UNITS.length - 1].price) return null;

  const found = UNITS.find(u => amountWon >= u.price);
  if (!found) return null;

  const count = Math.max(1, Math.round(amountWon / found.price));
  const label = `${found.name} ${koCount(count)} ${found.unit}`;

  // "통신비 두 달치"처럼 단위가 '치'로 끝나면 '값'을 붙이면 어색하다.
  return found.unit.endsWith('치') ? `${label}예요.` : `${label} 값이에요.`;
}

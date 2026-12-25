import { describe, it, expect, afterEach } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import {
  AFFILIATE_OFFERS,
  AFFILIATE_HOOKS,
  AFFILIATE_DISCLOSURE,
  NAVER_DISCLOSURE,
  DEFAULT_CTA,
  PENDING_IRP_OFFER,
  isNaverConnectUrl,
  resolveAffiliateOffer,
  type AffiliateOffer,
} from '@/data/affiliateOffers';

/** 쇼핑 커넥트 링크가 발급되어 실제로 카드가 뜨는 페이지 (2026-12-25 5차 기준 77곳) */
const LIVE: Record<string, string> = {
  '/daily/alcohol': 'https://naver.me/5xgBHlvr',
  '/daily/baby100': 'https://naver.me/xVRNflSv',
  '/daily/pyeong': 'https://naver.me/GLhegub0',
  '/daily/lunar': 'https://naver.me/x0OvDGgo',
  '/daily/fuel': 'https://naver.me/xM5pgbgj',
  '/daily/water': 'https://naver.me/GXF1XRGr',
  '/health/water': 'https://naver.me/FVFMNF0l',
  '/daily/anniversary': 'https://naver.me/xaTcNfdf',
  '/daily/gold': 'https://naver.me/GVVRBEcd',
  '/daily/youtube': 'https://naver.me/FHOfrVPj',
  '/health/sleep': 'https://naver.me/GP21KlJv',
  '/daily/bmi-child': 'https://naver.me/F2L2MnHt',
  '/salary/live': 'https://naver.me/xEXEu6UQ',
  '/salary/annual': 'https://naver.me/xEXEu6UQ',
  '/realestate/convert': 'https://naver.me/GSQOrcQR',
  '/realestate/commission': 'https://naver.me/GSQOrcQR',
  '/realestate/registration': 'https://naver.me/GSQOrcQR',
  '/daily/charcount': 'https://naver.me/5imGratj',
  '/daily/airfryer': 'https://naver.me/5NeEm9eS',
  '/daily/travel': 'https://naver.me/5Hyec4ki',
  '/daily/due-date': 'https://naver.me/xONplhmE',
  '/salary/parental': 'https://naver.me/xONplhmE',
  '/health/bmi': 'https://naver.me/56XSufYo',
  '/health/bmr': 'https://naver.me/56XSufYo',
  '/health/bodyfat': 'https://naver.me/56XSufYo',
  '/daily/calorie': 'https://naver.me/56XSufYo',
  '/health/bmi/reverse': 'https://naver.me/56XSufYo',
  '/daily/electric': 'https://naver.me/5K6KPwlU',
  '/daily/gas': 'https://naver.me/5K6KPwlU',
  '/salary': 'https://naver.me/FTdQaDbK',
  '/salary/table': 'https://naver.me/FTdQaDbK',
  '/salary/minimum': 'https://naver.me/FTdQaDbK',
  '/salary/holiday-pay': 'https://naver.me/FTdQaDbK',
  '/salary/reverse': 'https://naver.me/FTdQaDbK',
  '/salary/severance': 'https://naver.me/FTdQaDbK',
  '/savings/doyak': 'https://naver.me/FTdQaDbK',
  '/savings/mirae': 'https://naver.me/FTdQaDbK',
  '/savings/interest': 'https://naver.me/FTdQaDbK',
  '/daily/compound': 'https://naver.me/FTdQaDbK',
  '/loan': 'https://naver.me/FTdQaDbK',
  '/loan/dsr': 'https://naver.me/FTdQaDbK',
  '/loan/reverse': 'https://naver.me/FTdQaDbK',
  '/tax/eitc': 'https://naver.me/FTdQaDbK',
  '/salary/calendar': 'https://naver.me/IgM7FnbB',
  '/daily/dday': 'https://naver.me/IgM7FnbB',
  '/daily/time': 'https://naver.me/G8fAruRd',
  '/daily/military': 'https://naver.me/G8fAruRd',
  '/calc': 'https://naver.me/IGs8kYer',
  '/daily/percent': 'https://naver.me/IGs8kYer',
  '/daily/unit': 'https://naver.me/IGs8kYer',
  '/tax/income': 'https://naver.me/GhwGkgmo',
  '/tax/vat': 'https://naver.me/GhwGkgmo',
  '/daily/coupang': 'https://naver.me/GhwGkgmo',
  '/loan/car': 'https://naver.me/GVVFotwr',
  '/daily/cartax': 'https://naver.me/GVVFotwr',
  '/daily/speed': 'https://naver.me/GVVFotwr',
  '/daily/discount': 'https://naver.me/GVVFotwr',
  '/pension/nps': 'https://naver.me/F1austFB',
  '/pension/nps/reverse': 'https://naver.me/F1austFB',
  '/salary/lifetime': 'https://naver.me/F1austFB',
  '/salary/insurance': 'https://naver.me/F1austFB',
  '/daily/fire': 'https://naver.me/F1austFB',
  '/salary/convert': 'https://naver.me/x52Ebr8N',
  '/daily/gpa': 'https://naver.me/F3E4k8df',
  '/realestate/subscription': 'https://naver.me/F3E4k8df',
  '/daily/paint': 'https://naver.me/F3E4k8df',
  '/daily/stock': 'https://naver.me/x3cMd7T6',
  '/daily/crypto': 'https://naver.me/x3cMd7T6',
  '/realestate/move-out': 'https://naver.me/GSQOrcQR',
  '/realestate/acqtax': 'https://naver.me/GSQOrcQR',
  '/realestate/acqtax/reverse': 'https://naver.me/GSQOrcQR',
  '/pension/jobless': 'https://naver.me/5imGratj',
  '/tax/gift': 'https://naver.me/GVVRBEcd',
  '/daily/gift-money': 'https://naver.me/GuCqWQgm',
  '/daily/ev': 'https://naver.me/FmGuZKaH',
  '/daily/aircon': 'https://naver.me/x7eNGTXa',
  '/realestate/rental': 'https://naver.me/GSQOrcQR',
};

/** 링크가 없어 카드가 뜨지 않는 페이지 — 5차 기준 0곳(한국어 계산기 86곳 중 77곳 노출). */
const PENDING: string[] = [];

const TARGETS = [...Object.keys(LIVE), ...PENDING];

const PUBLIC_DIR = path.resolve(__dirname, '../../../public');

const REQUIRED_FIELDS = [
  'pageRoute',
  'title',
  'description',
  'ctaLabel',
  'badge',
  'disclosureText',
] as const satisfies readonly (keyof AffiliateOffer)[];

/** 테스트에서 url 을 잠깐 채웠다 되돌리기 위한 원본 값 */
const originalUrls: Record<string, string> = {};

function setUrl(route: string, url: string) {
  if (!(route in originalUrls)) originalUrls[route] = AFFILIATE_OFFERS[route].url;
  AFFILIATE_OFFERS[route].url = url;
}

afterEach(() => {
  for (const [route, url] of Object.entries(originalUrls)) {
    AFFILIATE_OFFERS[route].url = url;
    delete originalUrls[route];
  }
});

describe('AFFILIATE_OFFERS', () => {
  it('대상 77개 페이지만 등록되어 있다 (5차에서 4곳 추가)', () => {
    expect(Object.keys(AFFILIATE_OFFERS).sort()).toEqual([...TARGETS].sort());
    expect(Object.keys(LIVE)).toHaveLength(77);
  });

  it('키와 pageRoute 가 일치한다', () => {
    for (const [key, offer] of Object.entries(AFFILIATE_OFFERS)) {
      expect(offer.pageRoute).toBe(key);
    }
  });

  it('url 을 뺀 기본 필드가 모두 채워져 있다', () => {
    for (const route of TARGETS) {
      for (const field of REQUIRED_FIELDS) {
        expect(AFFILIATE_OFFERS[route][field].trim().length, `${route} 의 ${field}`).toBeGreaterThan(0);
      }
    }
  });

  it('고지 문구에 공정위 문구와 네이버 지정 문구가 모두 들어 있다', () => {
    for (const route of TARGETS) {
      expect(AFFILIATE_OFFERS[route].disclosureText).toBe(AFFILIATE_DISCLOSURE);
    }
    expect(AFFILIATE_DISCLOSURE).toContain('수수료를 제공받을 수 있습니다');
    expect(NAVER_DISCLOSURE).toContain('네이버 쇼핑 커넥트 활동의 일환으로');
  });

  it('링크가 발급된 77개 페이지는 발급 주소 그대로 걸려 있다', () => {
    for (const [route, url] of Object.entries(LIVE)) {
      expect(AFFILIATE_OFFERS[route].url, route).toBe(url);
      expect(isNaverConnectUrl(AFFILIATE_OFFERS[route].url), route).toBe(true);
      expect(resolveAffiliateOffer(route)?.url).toBe(url);
    }
    // 1차 카드는 채널 라벨을 그대로 유지한다(2~4차 카드는 상품 성격 라벨).
    for (const route of ['/daily/alcohol', '/daily/water']) {
      expect(AFFILIATE_OFFERS[route].badge).toContain('쇼핑 커넥트');
    }
  });

  it('CTA 문구는 "네이버에서 ..." 톤이고 "최저가" 같은 단정 표현이 없다', () => {
    // 표시광고법상 '최저가'는 판매 시점에 따라 사실이 아니게 될 수 있는 단정 표시다.
    const NON_DEFAULT = ['/daily/alcohol', '/daily/baby100', '/daily/pyeong', '/daily/lunar', '/daily/fuel'];
    for (const route of Object.keys(LIVE)) {
      const cta = AFFILIATE_OFFERS[route].ctaLabel;
      expect(cta, route).toContain('네이버에서');
      expect(cta, route).not.toContain('최저가');
      if (!NON_DEFAULT.includes(route)) expect(cta, route).toBe(DEFAULT_CTA);
    }
    expect(DEFAULT_CTA).toBe('네이버에서 가격 보기');
  });

  it('제목·설명·브릿지 문구에 단정·과장 표현(무조건·보장·최저가)이 없다', () => {
    for (const route of TARGETS) {
      const offer = resolveAffiliateOffer(route)!;
      const text = [offer.title, offer.description, offer.hook ?? ''].join(' ');
      for (const banned of ['무조건', '보장', '최저가']) {
        expect(text, `${route}: ${banned}`).not.toContain(banned);
      }
    }
  });

  it('같은 상품을 여러 페이지에 쓸 때는 링크·이미지·상품명이 같다', () => {
    const groups = [
      ['/salary/live', '/salary/annual'],
      ['/realestate/convert', '/realestate/commission', '/realestate/registration', '/realestate/move-out', '/realestate/acqtax', '/realestate/acqtax/reverse', '/realestate/rental'],
      ['/daily/due-date', '/salary/parental'],
      ['/health/bmi', '/health/bmr', '/health/bodyfat', '/daily/calorie', '/health/bmi/reverse'],
      ['/daily/electric', '/daily/gas'],
      ['/salary', '/salary/table', '/salary/minimum', '/salary/holiday-pay', '/salary/reverse', '/salary/severance', '/savings/doyak', '/savings/mirae', '/savings/interest', '/daily/compound', '/loan', '/loan/dsr', '/loan/reverse', '/tax/eitc'],
      ['/pension/nps', '/pension/nps/reverse', '/salary/lifetime', '/salary/insurance', '/daily/fire'],
      ['/loan/car', '/daily/cartax', '/daily/speed', '/daily/discount'],
      ['/calc', '/daily/percent', '/daily/unit'],
      ['/salary/calendar', '/daily/dday'],
      ['/daily/time', '/daily/military'],
      ['/tax/income', '/tax/vat', '/daily/coupang'],
      ['/daily/gpa', '/realestate/subscription', '/daily/paint'],
      ['/daily/stock', '/daily/crypto'],
      ['/daily/charcount', '/pension/jobless'],
      ['/daily/gold', '/tax/gift'],
    ];
    for (const group of groups) {
      const [first, ...rest] = group.map((r) => AFFILIATE_OFFERS[r]);
      for (const other of rest) {
        expect(other.url).toBe(first.url);
        expect(other.imageUrl).toBe(first.imageUrl);
        expect(other.title).toBe(first.title);
      }
    }
  });

  it('4차에서 노트북 거치대를 돌려쓰던 핵심 페이지는 맥락에 맞는 상품으로 바뀌었다', () => {
    // /calc, /salary/severance, /tax/income, /tax/vat, /loan 은 더 이상 노트북 거치대가 아니다.
    for (const route of ['/calc', '/salary/severance', '/tax/income', '/tax/vat', '/loan']) {
      expect(AFFILIATE_OFFERS[route].url, route).not.toBe('https://naver.me/5imGratj');
    }
    // 노트북 거치대는 글자수 세기·실업급여(이력서) 자리로 옮겼다.
    expect(AFFILIATE_OFFERS['/daily/charcount'].url).toBe('https://naver.me/5imGratj');
    expect(AFFILIATE_OFFERS['/pension/jobless'].url).toBe('https://naver.me/5imGratj');
  });

  it('모든 노출 페이지는 맥락형 브릿지 문구(hook)를 갖고, 없는 오퍼는 hook 도 없다', () => {
    expect(Object.keys(AFFILIATE_HOOKS).sort()).toEqual(Object.keys(AFFILIATE_OFFERS).sort());
    for (const route of Object.keys(LIVE)) {
      const offer = resolveAffiliateOffer(route)!;
      expect(offer.hook, `${route} 의 hook`).toBeTruthy();
      expect(offer.hook!.length, `${route} hook 길이`).toBeLessThanOrEqual(30);
    }
  });

  it('링크가 없는 페이지는 비어 있고 카드가 렌더되지 않는다', () => {
    // 가짜 링크나 테스트 링크가 실려 라이브에 빈 카드가 뜨는 것을 막는다.
    expect(PENDING).toHaveLength(0);
    // 퇴직금 자리의 IRP 오퍼는 지우지 않고 보관만 한다(링크 없음 → 렌더 없음).
    expect(PENDING_IRP_OFFER.url).toBe('');
    expect(PENDING_IRP_OFFER.pageRoute).toBe('/salary/severance');
    expect(resolveAffiliateOffer('/salary/severance')?.url).toBe('https://naver.me/FTdQaDbK');
  });

  it('등록되지 않은 경로는 null', () => {
    expect(resolveAffiliateOffer('/daily/password')).toBeNull();
    expect(resolveAffiliateOffer('')).toBeNull();
  });
});

describe('상품 썸네일', () => {
  it('노출되는 77개 카드는 로컬 이미지 경로를 갖고, 그 파일이 실제 JPEG 로 존재한다', () => {
    for (const route of Object.keys(LIVE)) {
      const imageUrl = AFFILIATE_OFFERS[route].imageUrl;
      expect(imageUrl, `${route} 의 imageUrl`).toBeTruthy();
      // 외부 CDN(shop-phinf 등)을 직접 걸면 리퍼러 차단으로 깨질 수 있다.
      expect(imageUrl!.startsWith('/images/affiliate/'), `${route} 는 로컬 이미지여야 한다`).toBe(true);

      const file = path.join(PUBLIC_DIR, imageUrl!.replace(/^\//, ''));
      expect(existsSync(file), `${file} 가 없다`).toBe(true);
      expect(statSync(file).size, `${file} 가 너무 작다(깨진 파일 의심)`).toBeGreaterThan(4_000);
      const head = readFileSync(file).subarray(0, 3);
      expect([...head], `${file} 가 JPEG 가 아니다`).toEqual([0xff, 0xd8, 0xff]);
    }
  });

  it('2차로 추가한 8개 상품 파일이 모두 있다', () => {
    const files = [
      'health-water.jpg',
      'anniversary.jpg',
      'gold.jpg',
      'youtube.jpg',
      'sleep.jpg',
      'bmi-child.jpg',
      'orthomol.jpg',
      'realestate-vacuum.jpg',
    ];
    for (const name of files) {
      const file = path.join(PUBLIC_DIR, 'images/affiliate', name);
      expect(existsSync(file), `${file} 가 없다`).toBe(true);
      expect(statSync(file).size, `${file} 가 너무 작다`).toBeGreaterThan(4_000);
      expect([...readFileSync(file).subarray(0, 3)], `${file} 가 JPEG 가 아니다`).toEqual([0xff, 0xd8, 0xff]);
    }
  });

  it('3차로 추가한 6개 상품 파일이 모두 있다 (400×400 JPEG)', () => {
    const files = [
      'laptop-stand.jpg',
      'airfryer-foil.jpg',
      'carrier.jpg',
      'body-pillow.jpg',
      'body-scale.jpg',
      'carbon-mat.jpg',
    ];
    for (const name of files) {
      const file = path.join(PUBLIC_DIR, 'images/affiliate', name);
      expect(existsSync(file), `${file} 가 없다`).toBe(true);
      expect(statSync(file).size, `${file} 가 너무 작다`).toBeGreaterThan(4_000);
      expect([...readFileSync(file).subarray(0, 3)], `${file} 가 JPEG 가 아니다`).toEqual([0xff, 0xd8, 0xff]);
    }
  });

  it('4차로 추가한 10개 상품 파일이 모두 있다 (400×400 JPEG)', () => {
    const files = [
      'bullsone-shot.jpg',
      'red-ginseng.jpg',
      'retro-calc.jpg',
      'mini-calendar.jpg',
      'desk-calendar.jpg',
      'household-ledger.jpg',
      'ledger.jpg',
      'airpods3.jpg',
      'desk.jpg',
      'chair.jpg',
    ];
    for (const name of files) {
      const file = path.join(PUBLIC_DIR, 'images/affiliate', name);
      expect(existsSync(file), `${file} 가 없다`).toBe(true);
      expect(statSync(file).size, `${file} 가 너무 작다`).toBeGreaterThan(4_000);
      expect([...readFileSync(file).subarray(0, 3)], `${file} 가 JPEG 가 아니다`).toEqual([0xff, 0xd8, 0xff]);
    }
  });

  it('5차로 추가한 3개 상품 파일이 모두 있다 (400×400 JPEG)', () => {
    const files = ['gift-money-envelope.jpg', 'tire-inflator.jpg', 'circulator.jpg'];
    for (const name of files) {
      const file = path.join(PUBLIC_DIR, 'images/affiliate', name);
      expect(existsSync(file), `${file} 가 없다`).toBe(true);
      expect(statSync(file).size, `${file} 가 너무 작다`).toBeGreaterThan(4_000);
      expect([...readFileSync(file).subarray(0, 3)], `${file} 가 JPEG 가 아니다`).toEqual([0xff, 0xd8, 0xff]);
    }
  });
});

describe('resolveAffiliateOffer (렌더 판단)', () => {
  it('http·상대경로·스크립트 링크는 렌더하지 않는다', () => {
    for (const bad of ['http://example.com', '/some/path', 'javascript:alert(1)', '  ']) {
      setUrl('/daily/alcohol', bad);
      expect(resolveAffiliateOffer('/daily/alcohol'), bad).toBeNull();
    }
  });

  it('noindex 페이지(광고 제외 경로)에는 링크가 있어도 싣지 않는다', () => {
    const history: AffiliateOffer = {
      pageRoute: '/history',
      title: '테스트',
      description: '테스트',
      ctaLabel: '테스트',
      url: 'https://example.com',
      badge: '제휴',
      disclosureText: AFFILIATE_DISCLOSURE,
    };
    AFFILIATE_OFFERS['/history'] = history;
    try {
      expect(resolveAffiliateOffer('/history')).toBeNull();
    } finally {
      delete AFFILIATE_OFFERS['/history'];
    }
  });
});

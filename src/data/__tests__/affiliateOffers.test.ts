import { describe, it, expect, afterEach } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import {
  AFFILIATE_OFFERS,
  AFFILIATE_DISCLOSURE,
  NAVER_DISCLOSURE,
  DEFAULT_CTA,
  PENDING_IRP_OFFER,
  isNaverConnectUrl,
  resolveAffiliateOffer,
  type AffiliateOffer,
} from '@/data/affiliateOffers';

/** 쇼핑 커넥트 링크가 발급되어 실제로 카드가 뜨는 페이지 (2026-12-12 3차 기준 34곳) */
const LIVE: Record<string, string> = {
  // 1차 6곳
  '/daily/alcohol': 'https://naver.me/5xgBHlvr',
  '/daily/baby100': 'https://naver.me/xVRNflSv',
  '/daily/pyeong': 'https://naver.me/GLhegub0',
  '/daily/lunar': 'https://naver.me/x0OvDGgo',
  '/daily/fuel': 'https://naver.me/xM5pgbgj',
  '/daily/water': 'https://naver.me/GXF1XRGr',
  // 2차 8종 상품 · 11곳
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
  // 3차 6종 상품 · 17곳
  '/daily/charcount': 'https://naver.me/5imGratj',
  '/calc': 'https://naver.me/5imGratj',
  '/salary/severance': 'https://naver.me/5imGratj',
  '/tax/income': 'https://naver.me/5imGratj',
  '/tax/vat': 'https://naver.me/5imGratj',
  '/loan': 'https://naver.me/5imGratj',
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
};

/** 3차에서 비노출 페이지가 사라졌다 — 34곳 전부 링크가 있다. */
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
  it('대상 34개 페이지만 등록되어 있다 (3차에서 전부 노출)', () => {
    expect(Object.keys(AFFILIATE_OFFERS).sort()).toEqual([...TARGETS].sort());
    expect(Object.keys(LIVE)).toHaveLength(34);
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

  it('링크가 발급된 34개 페이지는 발급 주소 그대로 걸려 있다', () => {
    for (const [route, url] of Object.entries(LIVE)) {
      expect(AFFILIATE_OFFERS[route].url, route).toBe(url);
      expect(isNaverConnectUrl(AFFILIATE_OFFERS[route].url), route).toBe(true);
      expect(resolveAffiliateOffer(route)?.url).toBe(url);
    }
    // 1차 카드는 채널 라벨을 그대로 유지한다(2차 카드는 상품 성격 라벨).
    for (const route of ['/daily/alcohol', '/daily/water']) {
      expect(AFFILIATE_OFFERS[route].badge).toContain('쇼핑 커넥트');
    }
  });

  it('CTA 문구는 "네이버에서 가격 보기" 톤이고 "최저가" 단정 표현이 없다', () => {
    // 표시광고법상 '최저가'는 판매 시점에 따라 사실이 아니게 될 수 있는 단정 표시다.
    for (const route of Object.keys(LIVE)) {
      const cta = AFFILIATE_OFFERS[route].ctaLabel;
      expect(cta, route).toContain('네이버에서');
      expect(cta, route).not.toContain('최저가');
    }
    // 새로 붙는 카드는 기본 문구를 쓴다.
    for (const route of [
      '/health/water',
      '/daily/anniversary',
      '/daily/gold',
      '/daily/youtube',
      '/health/sleep',
      '/daily/bmi-child',
      '/salary/live',
      '/salary/annual',
      '/realestate/convert',
      '/realestate/commission',
      '/realestate/registration',
      '/daily/charcount',
      '/calc',
      '/salary/severance',
      '/tax/income',
      '/tax/vat',
      '/loan',
      '/daily/airfryer',
      '/daily/travel',
      '/daily/due-date',
      '/salary/parental',
      '/health/bmi',
      '/health/bmr',
      '/health/bodyfat',
      '/daily/calorie',
      '/health/bmi/reverse',
      '/daily/electric',
      '/daily/gas',
    ]) {
      expect(AFFILIATE_OFFERS[route].ctaLabel, route).toBe(DEFAULT_CTA);
    }
    expect(DEFAULT_CTA).toBe('네이버에서 가격 보기');
  });

  it('같은 상품을 여러 페이지에 쓸 때는 링크·이미지가 같다', () => {
    const groups = [
      ['/salary/live', '/salary/annual'],
      ['/realestate/convert', '/realestate/commission', '/realestate/registration'],
      ['/daily/charcount', '/calc', '/salary/severance', '/tax/income', '/tax/vat', '/loan'],
      ['/daily/due-date', '/salary/parental'],
      ['/health/bmi', '/health/bmr', '/health/bodyfat', '/daily/calorie', '/health/bmi/reverse'],
      ['/daily/electric', '/daily/gas'],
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

  it('링크가 없는 페이지는 비어 있고 카드가 렌더되지 않는다', () => {
    // 가짜 링크나 테스트 링크가 실려 라이브에 빈 카드가 뜨는 것을 막는다.
    expect(PENDING).toHaveLength(0);
    // 3차에서 자리를 비켜 준 IRP 오퍼는 지우지 않고 보관만 한다(링크 없음 → 렌더 없음).
    expect(PENDING_IRP_OFFER.url).toBe('');
    expect(PENDING_IRP_OFFER.pageRoute).toBe('/salary/severance');
    expect(resolveAffiliateOffer('/salary/severance')?.url).toBe('https://naver.me/5imGratj');
  });

  it('등록되지 않은 경로는 null', () => {
    expect(resolveAffiliateOffer('/tax/gift')).toBeNull();
    expect(resolveAffiliateOffer('')).toBeNull();
  });
});

describe('상품 썸네일', () => {
  it('노출되는 34개 카드는 로컬 이미지 경로를 갖고, 그 파일이 실제 JPEG 로 존재한다', () => {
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

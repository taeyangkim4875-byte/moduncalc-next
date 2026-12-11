import { describe, it, expect, afterEach } from 'vitest';
import {
  AFFILIATE_OFFERS,
  AFFILIATE_DISCLOSURE,
  resolveAffiliateOffer,
  type AffiliateOffer,
} from '@/data/affiliateOffers';

const TARGETS = ['/salary/severance', '/daily/pyeong', '/daily/alcohol', '/daily/baby100'];

/** 쇼핑 커넥트 링크가 발급되어 실제로 카드가 뜨는 페이지 */
const LIVE: Record<string, string> = {
  '/daily/alcohol': 'https://naver.me/5xgBHlvr',
  '/daily/baby100': 'https://naver.me/xVRNflSv',
};

/** 아직 링크가 없어 카드를 그리면 안 되는 페이지 */
const PENDING = ['/salary/severance', '/daily/pyeong'];

const FIELDS: (keyof AffiliateOffer)[] = [
  'pageRoute',
  'title',
  'description',
  'ctaLabel',
  'badge',
  'disclosureText',
];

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
  it('1순위 4개 페이지만 등록되어 있다', () => {
    expect(Object.keys(AFFILIATE_OFFERS).sort()).toEqual([...TARGETS].sort());
  });

  it('키와 pageRoute 가 일치한다', () => {
    for (const [key, offer] of Object.entries(AFFILIATE_OFFERS)) {
      expect(offer.pageRoute).toBe(key);
    }
  });

  it('url 을 뺀 모든 필드가 채워져 있다', () => {
    for (const route of TARGETS) {
      for (const field of FIELDS) {
        expect(AFFILIATE_OFFERS[route][field].trim().length, `${route} 의 ${field}`).toBeGreaterThan(0);
      }
    }
  });

  it('고지 문구는 공정위 기준 문구와 같다', () => {
    for (const route of TARGETS) {
      expect(AFFILIATE_OFFERS[route].disclosureText).toBe(AFFILIATE_DISCLOSURE);
    }
    expect(AFFILIATE_DISCLOSURE).toContain('수수료를 제공받을 수 있습니다');
  });

  it('링크가 발급된 두 페이지는 발급받은 주소 그대로 걸려 있다', () => {
    for (const [route, url] of Object.entries(LIVE)) {
      expect(AFFILIATE_OFFERS[route].url, route).toBe(url);
      expect(AFFILIATE_OFFERS[route].badge).toBe('네이버 쇼핑 커넥트');
      expect(resolveAffiliateOffer(route)?.url).toBe(url);
    }
  });

  it('링크가 없는 두 페이지는 비어 있고 카드가 렌더되지 않는다', () => {
    // 가짜 링크나 테스트 링크가 실려 라이브에 빈 카드가 뜨는 것을 막는다.
    for (const route of PENDING) {
      expect(AFFILIATE_OFFERS[route].url, `${route} 의 url 이 비어 있지 않다`).toBe('');
      expect(resolveAffiliateOffer(route)).toBeNull();
    }
  });

  it('등록되지 않은 경로는 null', () => {
    expect(resolveAffiliateOffer('/daily/fuel')).toBeNull();
    expect(resolveAffiliateOffer('')).toBeNull();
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

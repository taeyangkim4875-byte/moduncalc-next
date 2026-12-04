import { describe, it, expect } from 'vitest';
import { appendToCompare, compareSignature, COMPARE_MAX, type CompareItem } from '../compare';

const draft = {
  title: '연봉 3,600만원',
  sub: '월 2,780,000원',
  rows: [
    { label: '연봉', value: '3,600만원' },
    { label: '월 실수령액', value: '2,780,000원' },
  ],
};

describe('appendToCompare', () => {
  it('첫 항목을 담는다', () => {
    const { list, status, item } = appendToCompare([], 'salary', draft, 1000, 'a');
    expect(status).toBe('added');
    expect(list).toHaveLength(1);
    expect(item?.id).toBe('a');
    expect(item?.createdAt).toBe(1000);
    expect(item?.calcId).toBe('salary');
  });

  it('같은 값은 중복으로 보지 않고 담지 않는다', () => {
    const first = appendToCompare([], 'salary', draft, 1000, 'a');
    const second = appendToCompare(first.list, 'salary', { ...draft, title: '다른 제목' }, 2000, 'b');
    expect(second.status).toBe('duplicate');
    expect(second.list).toHaveLength(1);
  });

  it('제목이 달라도 값이 다르면 담는다', () => {
    const first = appendToCompare([], 'salary', draft, 1000, 'a');
    const second = appendToCompare(
      first.list,
      'salary',
      { ...draft, title: '연봉 4,000만원', rows: [{ label: '연봉', value: '4,000만원' }] },
      2000,
      'b',
    );
    expect(second.status).toBe('added');
    expect(second.list.map(i => i.title)).toEqual(['연봉 3,600만원', '연봉 4,000만원']);
  });

  it('최대 3개 — 넘으면 조용히 지우지 않고 full 을 돌려준다', () => {
    let list: CompareItem[] = [];
    for (let i = 0; i < COMPARE_MAX; i++) {
      list = appendToCompare(
        list,
        'salary',
        { ...draft, rows: [{ label: '연봉', value: `${3000 + i}만원` }] },
        i,
        `id-${i}`,
      ).list;
    }
    expect(list).toHaveLength(COMPARE_MAX);
    const overflow = appendToCompare(
      list,
      'salary',
      { ...draft, rows: [{ label: '연봉', value: '9999만원' }] },
      9,
      'id-x',
    );
    expect(overflow.status).toBe('full');
    expect(overflow.list).toHaveLength(COMPARE_MAX);
    expect(overflow.list.map(i => i.id)).toEqual(['id-0', 'id-1', 'id-2']);
  });
});

describe('compareSignature', () => {
  it('라벨과 값이 같으면 같은 지문', () => {
    expect(compareSignature(draft)).toBe(compareSignature({ rows: [...draft.rows] }));
  });

  it('값이 다르면 다른 지문', () => {
    expect(compareSignature(draft)).not.toBe(
      compareSignature({ rows: [{ label: '연봉', value: '3,700만원' }] }),
    );
  });
});

/**
 * iframe 임베드(/embed/[slug])로 열 수 있는 계산기 목록.
 * page.tsx 의 generateStaticParams 와 EmbedClient 의 CALC_MAP 이 같은 목록을 쓴다.
 */
export const EMBED_SLUGS = [
  'loan',
  'salary',
  'bmi',
  'bmr',
  'bodyfat',
  'pension-nps',
  'pension-jobless',
  'acqtax',
  'commission',
  'convert',
  'tax-income',
  'tax-eitc',
  'tax-property',
  'salary-insurance',
] as const;

export type EmbedSlug = (typeof EMBED_SLUGS)[number];

import type { Metadata } from 'next';
import PageLayout from '@/components/PageLayout';
import MapClient from './MapClient';

export const metadata: Metadata = {
  title: '계산기 연결 지도 - 연봉→세금, BMI→칼로리',
  description:
    '연봉을 계산하다 보면 세금이 궁금해지고, BMI를 보다 보면 칼로리가 궁금해집니다. 계산기끼리 이어지는 흐름을 지도처럼 그려 두었습니다.',
  alternates: { canonical: 'https://moduncalc.com/map' },
  robots: { index: false, follow: true },
};

export default function MapPage() {
  return (
    <PageLayout
      eyebrow="모든계산"
      title="계산기 연결 지도"
      description="계산기끼리 어떻게 연결되는지 확인하세요"
    >
      <MapClient />
    </PageLayout>
  );
}

import type { Metadata } from 'next';
import PageLayout from '@/components/PageLayout';
import HistoryClient from './HistoryClient';

export const metadata: Metadata = {
  title: '계산 기록 - 모든 계산기',
  description: '아까 그 계산, 다시 하기 귀찮죠. 이 브라우저에 남은 계산 기록을 불러와 이전 결과를 복원하거나 나란히 비교할 수 있습니다.',
  alternates: { canonical: 'https://moduncalc.com/history' },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <PageLayout
      eyebrow="내 기록"
      title="계산 기록"
      description="이전 계산 결과를 복원하거나 비교할 수 있어요."
    >
      <HistoryClient />
    </PageLayout>
  );
}

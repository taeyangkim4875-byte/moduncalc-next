import PageLayoutBase from '@/components/PageLayout';

/**
 * 영문 페이지 전용 레이아웃 래퍼.
 *
 * PageLayout 에 locale="en" 을 넘겨 한국어 패밀리 바와 광고 슬롯을 끈다.
 * /en 페이지들은 이 파일을 PageLayout 이름 그대로 import 한다.
 */
type Props = Omit<React.ComponentProps<typeof PageLayoutBase>, 'locale'>;

export default function EnPageLayout(props: Props) {
  return <PageLayoutBase {...props} locale="en" />;
}

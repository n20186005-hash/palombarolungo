import { unstable_setRequestLocale } from 'next-intl/server';
import MateraMapPage, { materaMapMetadata } from '@/components/MateraMapPage';

export function generateStaticParams() {
  return [{ locale: 'zh-hant' }];
}

export const metadata = materaMapMetadata('zh-hant');

export default function Page() {
  unstable_setRequestLocale('zh-hant');
  return <MateraMapPage locale="zh-hant" />;
}

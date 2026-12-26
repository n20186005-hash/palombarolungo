import { NextIntlClientProvider, type AbstractIntlMessages } from 'next-intl';
import { unstable_setRequestLocale } from 'next-intl/server';
import MateraMapPage, { materaMapMetadata } from '@/components/MateraMapPage';
import itMessages from '@/messages/it.json';

export const metadata = materaMapMetadata('it');

export default function Page() {
  unstable_setRequestLocale('it');
  return (
    <NextIntlClientProvider locale="it" messages={itMessages as unknown as AbstractIntlMessages}>
      <MateraMapPage locale="it" />
    </NextIntlClientProvider>
  );
}

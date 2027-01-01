import { NextIntlClientProvider } from 'next-intl';
import { messages } from '@/i18n/messages';
import { BlueprintReferralProvider } from '@/components/extranjeros/blueprint-referral';
import { getBlueprintPartner } from '@/lib/blueprint-referral';
import type { Metadata } from 'next';

import GraciasClientPage from './GraciasClientPage';

type Props = { searchParams: Promise<{ partner?: string | string[]; lang?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const en = (await searchParams).lang === 'en';
  return {
    title: `${en ? 'Thank you' : 'Gracias'} — Valentín Protección Integral`,
    robots: {
      index: false,
      follow: false,
      googleBot: { index: false, follow: false },
    },
  };
}

export default async function GraciasPage({ searchParams }: Props) {
  const query = await searchParams;
  const partner = getBlueprintPartner(query.partner);
  const locale = query.lang === 'en' ? 'en' : 'es';
  return (
    <NextIntlClientProvider locale={locale} messages={messages[locale]}>
      <BlueprintReferralProvider partner={partner === 'gottalovespain' ? partner : undefined}>
        <GraciasClientPage />
      </BlueprintReferralProvider>
    </NextIntlClientProvider>
  );
}

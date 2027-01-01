import { corporateSocialImage } from '@/lib/social-image';
import { getBlueprintPartner } from '@/lib/blueprint-referral';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ExtranjerosPageView } from '@/app/extranjeros/page';

export const metadata: Metadata = {
  title: 'Health insurance for foreigners in Spain | VPI',
  description: 'Explore health insurance for studies, residence and renewals in Spain. Some insurers accept a passport before you get your NIE or TIE, depending on the plan.',
  twitter: { card: 'summary_large_image', images: [corporateSocialImage.url] },
  alternates: { canonical: 'https://valentinproteccionintegral.com/en/foreigners', languages: { es: 'https://valentinproteccionintegral.com/extranjeros', en: 'https://valentinproteccionintegral.com/en/foreigners', 'x-default': 'https://valentinproteccionintegral.com/extranjeros' } },
  openGraph: { title: 'Health insurance for foreigners in Spain | VPI', description: 'Explore health insurance for studies, residence and renewals in Spain. Some insurers accept a passport before you get your NIE or TIE, depending on the plan.', url: 'https://valentinproteccionintegral.com/en/foreigners', locale: 'en_GB', type: 'website', images: [corporateSocialImage] },
};

export default async function EnglishForeigners({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ partner?: string | string[] }> }) {
  const { locale } = await params;
  if (locale !== 'en') notFound();
  const query = await searchParams;
  return <ExtranjerosPageView locale="en" partner={getBlueprintPartner(query.partner)} />;
}

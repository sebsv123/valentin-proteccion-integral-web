import { getBlueprintPartner } from '@/lib/blueprint-referral';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SaludExtranjerosPageView } from '@/app/seguros/salud-extranjeros/page';

export const metadata: Metadata = {
  title: 'Health insurance for visas and residence in Spain | VPI',
  description: 'Review health cover for study visas, residence and long stays in Spain when required. The consulate or relevant authority decides on your application.',
  alternates: { canonical: 'https://valentinproteccionintegral.com/en/insurance/health/foreigners', languages: { es: 'https://valentinproteccionintegral.com/seguros/salud-extranjeros', en: 'https://valentinproteccionintegral.com/en/insurance/health/foreigners', 'x-default': 'https://valentinproteccionintegral.com/seguros/salud-extranjeros' } },
  openGraph: { title: 'Health insurance for visas and residence in Spain | VPI', description: 'Review health cover for study visas, residence and long stays in Spain when required. The consulate or relevant authority decides on your application.', url: 'https://valentinproteccionintegral.com/en/insurance/health/foreigners', locale: 'en_GB', type: 'website', images: [{ url: '/images/rosa_y_sebastian.jpeg', width: 896, height: 1195, alt: 'Rosa and Sebastián - Valentín Protección Integral' }] },
};

export default async function EnglishHealthForeigners({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ partner?: string | string[] }> }) {
  const { locale } = await params;
  if (locale !== 'en') notFound();
  return <SaludExtranjerosPageView locale="en" partner={getBlueprintPartner((await searchParams).partner)} />;
}

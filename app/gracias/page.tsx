import { BlueprintReferralProvider } from '@/components/extranjeros/blueprint-referral';
import { getBlueprintPartner } from '@/lib/blueprint-referral';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gracias — Valentín Protección Integral',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

import GraciasClientPage from './GraciasClientPage';

export default async function GraciasPage({ searchParams }: { searchParams: Promise<{ partner?: string | string[] }> }) {
  const partner = getBlueprintPartner((await searchParams).partner);
  return <BlueprintReferralProvider partner={partner === 'gottalovespain' ? partner : undefined}><GraciasClientPage /></BlueprintReferralProvider>;
}

import { corporateSocialImage } from '@/lib/social-image';
import type { Metadata } from 'next';
import { LocalizedCorporatePage } from '@/components/localized-info-pages';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'How We Help | Valentín Protección Integral', description: 'Find out how VPI helps you identify your insurance needs, understand policy terms and ask the right questions before choosing cover.', alternates: { canonical: 'https://valentinproteccionintegral.com/en/how-we-help', languages: { es: 'https://valentinproteccionintegral.com/como-te-ayudamos', en: 'https://valentinproteccionintegral.com/en/how-we-help', 'x-default': 'https://valentinproteccionintegral.com/como-te-ayudamos' } }, openGraph: { images: [corporateSocialImage], title: 'How We Help | Valentín Protección Integral', description: 'Clear, personal insurance guidance.', url: 'https://valentinproteccionintegral.com/en/how-we-help', locale: 'en_GB', type: 'website' } };
export default function Page() { return <LocalizedCorporatePage page="how-we-help" locale="en" />; }

import type { Metadata } from 'next';
import { BlogIndex, blogIndexSocialImage } from '@/components/blog-index';
export const metadata: Metadata = {
 title: 'Blog de Seguros | Valentín Protección Integral',
 description: 'Guías y consejos honestos sobre seguros explicados sin tecnicismos.',
 alternates: { canonical: 'https://valentinproteccionintegral.com/blog', languages: { es: 'https://valentinproteccionintegral.com/blog', en: 'https://valentinproteccionintegral.com/en/blog', 'x-default': 'https://valentinproteccionintegral.com/blog' } },
 openGraph: { url: 'https://valentinproteccionintegral.com/blog', type: 'website', images: [blogIndexSocialImage] }, twitter: { card: 'summary_large_image', images: [blogIndexSocialImage.url] },
};
export default async function Page({ searchParams }: { searchParams: Promise<{ partner?: string | string[] }> }) {
 return <BlogIndex locale="es" partner={(await searchParams).partner}/>;
}

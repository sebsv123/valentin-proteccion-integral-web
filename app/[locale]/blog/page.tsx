import type { Metadata } from 'next';
import { BlogIndex, blogIndexSocialImage } from '@/components/blog-index';
import { notFound } from 'next/navigation';
export const metadata: Metadata = {
 title: 'Insurance Blog · Clear Guides and Advice | Valentín',
 description: 'Clear, practical guides about insurance in Spain, with no jargon or pressure.',
 alternates: { canonical: 'https://valentinproteccionintegral.com/en/blog', languages: { es: 'https://valentinproteccionintegral.com/blog', en: 'https://valentinproteccionintegral.com/en/blog', 'x-default': 'https://valentinproteccionintegral.com/blog' } },
 openGraph: { url: 'https://valentinproteccionintegral.com/en/blog', type: 'website', images: [blogIndexSocialImage] }, twitter: { card: 'summary_large_image', images: [blogIndexSocialImage.url] },
};
export default async function Page({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ partner?: string | string[] }> }) {
 if ((await params).locale !== 'en') notFound();
 return <BlogIndex locale="en" partner={(await searchParams).partner}/>;
}

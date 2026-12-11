import { ReviewedLegacyArticle } from '@/components/reviewed-legacy-article';
import { explicitMetadata } from '@/lib/blog-explicit';
const slug = "pasaporte-europeo-mascotas-obligatorio-2026-vacunas-precio-madrid";
export const metadata = explicitMetadata(slug);
export default async function Page({ searchParams }: { searchParams: Promise<{ partner?: string | string[] }> }) {
  return <ReviewedLegacyArticle slug={slug} partner={(await searchParams).partner} />;
}

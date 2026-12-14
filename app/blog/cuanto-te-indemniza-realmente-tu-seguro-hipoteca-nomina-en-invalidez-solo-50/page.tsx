import { ReviewedLegacyArticle } from '@/components/reviewed-legacy-article';
import { explicitMetadata } from '@/lib/blog-explicit';
const slug = "cuanto-te-indemniza-realmente-tu-seguro-hipoteca-nomina-en-invalidez-solo-50";
export const metadata = explicitMetadata(slug);
export default async function Page({ searchParams }: { searchParams: Promise<{ partner?: string | string[] }> }) {
  return <ReviewedLegacyArticle slug={slug} partner={(await searchParams).partner} />;
}

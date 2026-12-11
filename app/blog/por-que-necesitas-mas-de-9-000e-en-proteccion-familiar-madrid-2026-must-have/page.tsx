import { ReviewedLegacyArticle } from '@/components/reviewed-legacy-article';
import { explicitMetadata } from '@/lib/blog-explicit';
const slug = "por-que-necesitas-mas-de-9-000e-en-proteccion-familiar-madrid-2026-must-have";
export const metadata = explicitMetadata(slug);
export default async function Page({ searchParams }: { searchParams: Promise<{ partner?: string | string[] }> }) {
  return <ReviewedLegacyArticle slug={slug} partner={(await searchParams).partner} />;
}

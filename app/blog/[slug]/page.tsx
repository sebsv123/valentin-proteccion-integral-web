import { BlueprintReferralProvider } from '@/components/extranjeros/blueprint-referral';
import { getBlueprintPartner } from '@/lib/blueprint-referral';
import { editorialSocialImage } from '@/lib/editorial-photography';
import { LegacyEditorialResources } from '@/components/legacy-editorial-resources';
import { getIntentRelatedPosts } from '@/lib/legacy-editorial-discovery';
import { toLegacyBlogPost } from '@/lib/blog-catalog';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { StickyWhatsApp } from '@/components/sticky-whatsapp';
import { BlogArticle } from '@/components/blog-article';
import { blogPosts, getBlogPost } from '@/lib/blog';
import { site } from '@/lib/products';
import { getPexelsImage } from '@/lib/pexels';
import SchemaFAQ from '@/components/seo/schema-faq';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import ArticleSchema from '@/components/ArticleSchema';
import { getBlogPostBySlug } from '@/lib/blog-catalog';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  // Use the versioned photographic social crop; retain existing metadata text.
  const imageUrl = editorialSocialImage(slug, 'es', post.image.startsWith('/') ? post.image : await getPexelsImage(slug));

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `${site.domain}/blog/${post.slug}`, ...(getBlogPostBySlug('es', post.slug)?.slug.en ? { languages: { es: `${site.domain}/blog/${post.slug}`, en: `${site.domain}/en/blog/${getBlogPostBySlug('es', post.slug)?.slug.en}`, 'x-default': `${site.domain}/blog/${post.slug}` } } : {}) },
    twitter: { card: 'summary_large_image', title: post.metaTitle, description: post.metaDescription, images: [{ url: imageUrl.startsWith('http') ? imageUrl : `${site.domain}${imageUrl}`, alt: post.imageAlt }] },
    openGraph: {
      url: `${site.domain}/blog/${post.slug}`,
      title: post.metaTitle,
      description: post.metaDescription,
      type: 'article',
      siteName: 'Valentín Protección Integral',
      locale: 'es_ES',
      images: [{ url: imageUrl.startsWith('http') ? imageUrl : `${site.domain}${imageUrl}`, alt: post.imageAlt, width: 1200, height: 630 }],
      publishedTime: post.date,
      modifiedTime: post.dateModified,
    },
  };
}

// Referral is request-specific; keep the public code without cookies or storage.
export const dynamic = 'force-dynamic';

export default async function BlogArticlePage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{partner?:string|string[]}> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  // Obtener imagen de Pexels solo si el post no tiene ya una imagen local
  const imageUrl = post.image.startsWith('/images/')
    ? post.image
    : await getPexelsImage(slug);

  // Crear post con imagen actualizada
  const postWithImage = {
    ...post,
    image: imageUrl,
  };

  const entry = getBlogPostBySlug('es', slug);
  const related = entry ? getIntentRelatedPosts(entry.id, 'es').flatMap(p=>{const post=toLegacyBlogPost(p,'es');return post?[{slug:post.slug,title:post.title,excerpt:post.excerpt}]:[]}) : [];
  return (
    <BlueprintReferralProvider partner={getBlueprintPartner((await searchParams).partner)}>
      <BreadcrumbSchema
        items={[
          { name: 'Inicio', url: '/' },
          { name: 'Blog', url: '/blog' },
          { name: post.title, url: `/blog/${post.slug}` }
        ]}
      />
      <ArticleSchema
        title={post.title}
        description={post.metaDescription}
        datePublished={post.date}
        dateModified={post.dateModified}
        imageUrl={imageUrl.startsWith('http') ? imageUrl : `https://valentinproteccionintegral.com${imageUrl}`}
        articleUrl={`https://valentinproteccionintegral.com/blog/${post.slug}`}
        authorUrl="https://valentinproteccionintegral.com/sobre-nosotros"
        inLanguage="es"
      />
      {post.faqs && <SchemaFAQ faqs={post.faqs} />}
      <Header />
      <main>
        <div className="container-shell pt-6 md:pt-8">
          <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog', href: '/blog' }, { label: post.title }]} />
        </div>
          <BlogArticle post={postWithImage} locale="es" relatedPosts={related} resources={entry ? <LegacyEditorialResources id={entry.id} locale="es"/> : undefined} />
      </main>
      <Footer />
      <StickyWhatsApp />
    </BlueprintReferralProvider>
  );
}

import data from "./blog-explicit-content.json";
import type { Metadata } from "next";
import { corporateSocialImage } from "./social-image";
export const reviewedExplicitArticles = data;
export const explicitArticle = (slug: string) => {
  const article = data.find((item) => item.slug === slug);
  if (!article) throw new Error("Unknown reviewed legacy article");
  return article;
};
export function explicitMetadata(slug: string): Metadata {
  const p = explicitArticle(slug),
    url = `https://valentinproteccionintegral.com/blog/${slug}`;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: p.metaTitle,
      description: p.metaDescription,
      url,
      locale: "es_ES",
      publishedTime: p.date,
      modifiedTime: p.dateModified,
      images: [corporateSocialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: p.metaTitle,
      description: p.metaDescription,
      images: [corporateSocialImage.url],
    },
  };
}

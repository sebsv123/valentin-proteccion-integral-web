import "server-only";
import {
  getBlogPosts,
  toLegacyBlogPost,
  type BlogLocale,
} from "./blog-catalog";
import { topicsForArticle } from "./blog-discovery";
/** Both indexes consume the same publication-aware register, including real ES-only content. */
export function getBlogIndexPosts(locale: BlogLocale) {
  return getBlogPosts(locale)
    .flatMap((entry) => {
      const post = toLegacyBlogPost(entry, locale);
      if (!post) return [];
      const {
        slug,
        title,
        excerpt,
        image,
        imageAlt,
        date,
        dateModified,
        readTime,
        category,
      } = post;
      return [
        {
          slug,
          title,
          excerpt,
          image,
          imageAlt,
          date,
          dateModified,
          readTime,
          category,
          id: entry.id,
          pexelsImage: post.image,
          topics: topicsForArticle(entry.id),
          organizationalAuthor: entry.renderer !== "shared",
        },
      ];
    })
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
    );
}

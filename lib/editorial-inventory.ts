import 'server-only';
import { getBlogPosts, getPublishedEnglishPosts } from './blog-catalog';

// Only the published path and public identifier cross the client boundary.
export function editorialInventory(): [string, string][] {
  const entries: [string, string][] = [];
  for (const locale of ['es', 'en'] as const) {
    const posts = locale === 'en' ? getPublishedEnglishPosts() : getBlogPosts('es');
    for (const post of posts) {
      const slug = post.slug[locale];
      if (slug) entries.push([
        (locale === 'en' ? '/en/blog/' : '/blog/') + slug,
        post.id.replace(/^blog-(pilot-)?/, ''),
      ]);
    }
  }
  return entries;
}

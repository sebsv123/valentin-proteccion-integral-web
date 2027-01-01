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

// Keep translation pairs, but never embed a single-language article in the
// opposite listing, including the serialized data used for hydration.
export function routesForLocale(locale: string) {
  const entries = editorialInventory();
  const prefix = locale === 'en' ? '/en/blog/' : '/blog/';
  const local = new Set(entries.filter(([path]) => path.startsWith(prefix)).map(([, id]) => id));
  return entries.filter(([, id]) => local.has(id));
}

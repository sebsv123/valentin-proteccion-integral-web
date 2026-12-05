import type { BlogCatalogEntry, BlogContent } from '@/lib/blog-catalog';
import catalogContent from './catalog-content.json';
import { pilotRegistry } from './registry';
import { publicationDate, releaseArticleIds } from './release';
export function getPilotCatalogEntries(): BlogCatalogEntry[] {
  const date = publicationDate();
  if (!date) return [];
  return releaseArticleIds.map((id) => {
    const content = (locale: 'es' | 'en'): BlogContent =>
      catalogContent[id][locale];
    return {
      id: `blog-pilot-${id}`,
      slug: pilotRegistry[id],
      shared: {
        date,
        dateModified: date,
        readTime: '12 min',
        category: 'consejos',
      },
      content: { es: content('es'), en: content('en') },
      renderer: 'practical',
      sitemap: { indexableEs: true, priority: 0.6 },
    };
  });
}

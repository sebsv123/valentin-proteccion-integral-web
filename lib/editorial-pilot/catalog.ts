import type { BlogCatalogEntry, BlogContent } from '@/lib/blog-catalog';
import pilotContent from './catalog-content.json';
import batchContent from './batch-catalog-content.json';
import thirdContent from './third-catalog-content.json';
import fourthContent from './fourth-catalog-content.json';
const catalogContent = {
  ...pilotContent,
  ...batchContent,
  ...thirdContent,
  ...fourthContent,
};
import { pilotRegistry } from './registry';
import {
  articlePublicationDate,
  releaseArticleIds,
  batchArticleIds,
  thirdArticleIds,
  fourthArticleIds,
} from './release';
export function getPilotCatalogEntries(): BlogCatalogEntry[] {
  return [
    ...releaseArticleIds,
    ...batchArticleIds,
    ...thirdArticleIds,
    ...fourthArticleIds,
  ].flatMap((id) => {
    const date = articlePublicationDate(id);
    if (!date) return [];
    const content = (locale: 'es' | 'en'): BlogContent =>
      catalogContent[id][locale];
    return [
      {
        id: `blog-pilot-${id}`,
        slug: pilotRegistry[id],
        shared: {
          date,
          dateModified: date,
          readTime: '12 min',
          category:
            id === 'life' ? 'vida' : id === 'copays' ? 'salud' : 'consejos',
        },
        content: { es: content('es'), en: content('en') },
        renderer: 'practical',
        sitemap: { indexableEs: true, priority: 0.6 },
      },
    ];
  });
}

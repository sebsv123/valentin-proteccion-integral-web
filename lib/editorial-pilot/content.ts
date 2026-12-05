import 'server-only';
import data from './articles.json';
import type { PilotId, PilotLocale } from './registry';
export type PilotArticle = {
  category: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  imageAlt: string;
  imageCredit: string;
  quick: string;
  note: string;
  sections: {
    id: string;
    title: string;
    paragraphs: string[];
    sources: string[];
  }[];
  tableTitle?: string;
  tableHeaders?: string[];
  tableRows?: string[][];
  checklistTitle: string;
  pdfTitle: string;
  checklist: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  closingTitle: string;
  closing: string;
};
export const getPilotArticle = (
  id: PilotId,
  locale: PilotLocale,
): PilotArticle => data.articles[id][locale];
export const pilotSources = data.sources;

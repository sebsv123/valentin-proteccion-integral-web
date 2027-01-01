import { editorialPhotograph } from '../editorial-photography.ts';
import sixthData from './sixth-articles.json' with { type: 'json' };
import fifthData from './fifth-articles.json' with { type: 'json' };
import 'server-only';
import data from './articles.json' with { type: 'json' };
import thirdData from './third-articles.json' with { type: 'json' };
import fourthData from './fourth-articles.json' with { type: 'json' };
const articles = {
  ...data.articles,
  ...thirdData.articles,
  ...fourthData.articles,
  ...fifthData.articles,
  ...sixthData.articles,
};
import type { PilotId, PilotLocale } from './registry';
export type EditorialToolDescriptor = {
  id: string;
  anchor: string;
  name: string;
  description: string;
  categories: string[];
  keywords: string[];
};
export type PilotArticle = {
  tools?: EditorialToolDescriptor[];
  copyQuestions?: string[];
  category: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  imageAlt: string;
  imageCredit: string;
  quick: string;
  quickLinks?: { href: string; label: string }[];
  note: string;
  sections: {
    id: string;
    title: string;
    paragraphs: string[];
    links?: { href: string; label: string }[];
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
): PilotArticle => {
  const post = articles[id][locale];
  const photo = editorialPhotograph(`blog-pilot-${id}`);
  return photo ? { ...post, imageAlt: photo.alt[locale], imageCredit: photo.credit[locale] } : post;
};
export const pilotSources = [
  ...data.sources,
  ...thirdData.sources,
  ...fourthData.sources,
  ...fifthData.sources,
  ...sixthData.sources,
];

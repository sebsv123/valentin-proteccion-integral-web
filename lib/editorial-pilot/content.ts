import 'server-only';
import data from './articles.json';
import thirdData from './third-articles.json';
import fourthData from './fourth-articles.json';
const articles = {
  ...data.articles,
  ...thirdData.articles,
  ...fourthData.articles,
};
import type { PilotId, PilotLocale } from './registry';
export type PilotArticle = {
  copyQuestions?: string[];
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
): PilotArticle => articles[id][locale];
export const pilotSources = [
  ...data.sources,
  ...thirdData.sources,
  ...fourthData.sources,
];

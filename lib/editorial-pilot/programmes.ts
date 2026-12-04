import data from './programmes.json' with { type: 'json' };
import type { PilotLocale } from './registry.ts';
import type { StudyArea } from './partners.ts';
type Localized = Record<PilotLocale, string>;
export type EducationProgramme = {
  id: string;
  partner: 'kors' | 'albali';
  area: StudyArea;
  name: string;
  url: string;
  verified: string;
  confirmed2027: boolean;
  skills: Localized;
  duration: Localized;
  practice: Localized;
  mode: Localized;
  location: Localized;
  entry: Localized;
  award: Localized;
  price: Localized;
  question: Localized;
};
export const educationProgrammes = data as EducationProgramme[];
export const programmesForArea = (area: StudyArea) =>
  educationProgrammes.filter((p) => p.area === area);

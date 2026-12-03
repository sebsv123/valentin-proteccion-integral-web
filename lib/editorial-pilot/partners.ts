import type { PilotLocale } from './registry.ts';
export type StudyArea =
  'beauty' | 'technical' | 'business' | 'hospitality' | 'health' | 'undecided';
export type EducationPartner = {
  id: 'kors' | 'albali';
  name: string;
  url: string;
  source: string;
  verified: string;
  areas: readonly StudyArea[];
  location: Record<PilotLocale, string>;
  description: Record<PilotLocale, string>;
};
/** Evidence-backed subject matches, not a ranking or confirmation of 2027 admissions. */
export const educationPartners: readonly EducationPartner[] = [
  {
    id: 'kors',
    name: 'KORS Academy',
    url: 'https://korsacademy.com/',
    source: 'https://korsacademy.com/landing/',
    verified: '2026-12-03',
    areas: ['beauty', 'business', 'hospitality'],
    location: {
      es: 'Madrid · confirmar sede del programa',
      en: 'Madrid · confirm the programme venue',
    },
    description: {
      es: 'El catálogo consultado incluye estética, marketing y ventas, logística comercial y operaciones de restaurante y bar. Consulta la ficha de tu programa, su modalidad, horas y documentación antes de decidir.',
      en: 'The current catalogue includes beauty training, marketing and sales, commercial logistics, and restaurant and bar operations. Ask for the programme specification, delivery format, hours and documentation before deciding.',
    },
  },
  {
    id: 'albali',
    name: 'Albali Centros',
    url: 'https://albalicentros.com/',
    source: 'https://albalicentros.com/cursos/master-electricidad/',
    verified: '2026-12-03',
    areas: ['technical', 'hospitality', 'health'],
    location: {
      es: 'Sant Vicent del Raspeig, Alicante · confirmar lugar de impartición',
      en: 'Sant Vicent del Raspeig, Alicante · confirm the teaching location',
    },
    description: {
      es: 'El catálogo consultado incluye electricidad, climatización y otras especialidades industriales, hostelería y cuidados de salud. La sede del centro no identifica por sí sola el lugar donde se imparte cada curso.',
      en: 'The catalogue reviewed includes electrical work, air conditioning and other industrial specialisms, hospitality and healthcare-related training. The centre’s address does not establish where every course is delivered.',
    },
  },
];
export const partnersForArea = (
  area: StudyArea,
  partners: readonly EducationPartner[] = educationPartners,
) =>
  area === 'undecided'
    ? []
    : partners.filter((partner) => partner.areas.includes(area));

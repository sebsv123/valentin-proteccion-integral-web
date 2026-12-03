export type PilotLocale = 'es' | 'en';
export type PilotId = 'stories' | 'study';
export const pilotReviewed = '2026-12-03';
export const pilotRegistry = {
  stories: {
    es: 'experiencias-clientes-internacionales-espana',
    en: 'international-client-stories-spain',
  },
  study: {
    es: 'que-estudiar-en-espana-extranjeros',
    en: 'what-to-study-in-spain-international-students',
  },
} as const;
export function pilotPath(id: PilotId, locale: PilotLocale) {
  return `${locale === 'en' ? '/en' : ''}/blog/${pilotRegistry[id][locale]}`;
}
export function pilotLanguageTarget(pathname: string, locale: PilotLocale) {
  if (!/^\/(?:en\/)?blog\/[^/]+$/.test(pathname)) return undefined;
  const slug = pathname.split('/').filter(Boolean).at(-1);
  const id = (Object.keys(pilotRegistry) as PilotId[]).find((id) =>
    Object.values(pilotRegistry[id]).some((value) => value === slug),
  );
  return id ? pilotPath(id, locale === 'es' ? 'en' : 'es') : undefined;
}
export const pilotAsset = (name: string) => `/editorial-pilot/assets/${name}`;

import manifest from './release.json' with { type: 'json' };
/** Deliberately separate from the registry: adding a future draft never publishes it. */
export const releaseArticleIds = ['insurance', 'study'] as const;
export const editorialAuthor = {
  name: 'Valentín Protección Integral',
  url: 'https://valentinproteccionintegral.com',
};
export function publicationDate(value: unknown = manifest): string | null {
  if (!value || typeof value !== 'object') return null;
  const m = value as Record<string, unknown>;
  if (
    m.releaseId !== 'vpi-editorial-pilot-2026' ||
    m.status !== 'published' ||
    typeof m.publishedAt !== 'string'
  )
    return null;
  if (
    !Array.isArray(m.articles) ||
    m.articles.length !== 2 ||
    new Set(m.articles).size !== 2 ||
    !m.articles.every((id) =>
      releaseArticleIds.some((allowed) => allowed === id),
    )
  )
    return null;
  const date = new Date(m.publishedAt);
  return Number.isFinite(date.getTime()) && date.toISOString() === m.publishedAt
    ? m.publishedAt
    : null;
}
export function isPilotPublished(id: string) {
  return (
    releaseArticleIds.some((allowed) => allowed === id) &&
    publicationDate() !== null
  );
}
export const releaseAssetNames = releaseArticleIds.flatMap((id) => [
  `${id}-hero.webp`,
  ...['es', 'en'].flatMap((locale) => [
    `${id}-${locale}-social.jpg`,
    `${id}-${locale}.pdf`,
  ]),
]);
export function isReleasedAsset(name: string) {
  return (
    releaseAssetNames.includes(name) && isPilotPublished(name.split('-')[0])
  );
}

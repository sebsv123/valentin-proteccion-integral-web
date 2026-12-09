import manifest from './release.json' with { type: 'json' };
import batchManifest from './batch-release.json' with { type: 'json' };
import thirdManifest from './third-release.json' with { type: 'json' };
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
export const batchArticleIds = ['senior', 'property', 'corporate'] as const;
export function batchPublicationDate(
  value: unknown = batchManifest,
): string | null {
  if (!value || typeof value !== 'object') return null;
  const m = value as Record<string, unknown>;
  if (
    m.releaseId !== 'vpi-editorial-batch-two-2026' ||
    m.status !== 'published' ||
    typeof m.publishedAt !== 'string'
  )
    return null;
  if (
    !Array.isArray(m.articles) ||
    m.articles.length !== 3 ||
    new Set(m.articles).size !== 3 ||
    !m.articles.every((id) => batchArticleIds.some((a) => a === id))
  )
    return null;
  const date = new Date(m.publishedAt);
  return Number.isFinite(date.getTime()) && date.toISOString() === m.publishedAt
    ? m.publishedAt
    : null;
}
/** Explicit third cohort; registering another article never publishes it. */
export const thirdArticleIds = ['copays', 'life', 'renewal'] as const;
export function thirdPublicationDate(
  value: unknown = thirdManifest,
): string | null {
  if (!value || typeof value !== 'object') return null;
  const m = value as Record<string, unknown>;
  if (
    m.releaseId !== 'vpi-editorial-batch-three-2026' ||
    m.status !== 'published' ||
    typeof m.publishedAt !== 'string'
  )
    return null;
  if (
    !Array.isArray(m.articles) ||
    m.articles.length !== 3 ||
    new Set(m.articles).size !== 3 ||
    !m.articles.every((id) => thirdArticleIds.some((a) => a === id))
  )
    return null;
  const date = new Date(m.publishedAt);
  return Number.isFinite(date.getTime()) && date.toISOString() === m.publishedAt
    ? m.publishedAt
    : null;
}
export function articlePublicationDate(id: string): string | null {
  if (releaseArticleIds.some((a) => a === id)) return publicationDate();
  if (batchArticleIds.some((a) => a === id)) return batchPublicationDate();
  if (thirdArticleIds.some((a) => a === id)) return thirdPublicationDate();
  return null;
}
export function isPilotPublished(id: string) {
  return articlePublicationDate(id) !== null;
}
export const releaseAssetNames = releaseArticleIds.flatMap((id) => [
  `${id}-hero.webp`,
  ...['es', 'en'].flatMap((locale) => [
    `${id}-${locale}-social.jpg`,
    `${id}-${locale}.pdf`,
  ]),
]);
export const batchAssetNames = batchArticleIds.flatMap((id) => [
  `${id}-hero.webp`,
  ...['es', 'en'].flatMap((l) => [`${id}-${l}-social.jpg`, `${id}-${l}.pdf`]),
]);
export const thirdAssetNames = thirdArticleIds.flatMap((id) => [
  `${id}-hero.webp`,
  ...['es', 'en'].flatMap((l) => [`${id}-${l}-social.jpg`, `${id}-${l}.pdf`]),
]);
export function isReleasedAsset(name: string) {
  return (
    [...releaseAssetNames, ...batchAssetNames, ...thirdAssetNames].includes(
      name,
    ) && isPilotPublished(name.split('-')[0])
  );
}

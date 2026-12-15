import sixthManifest from './sixth-release.json' with { type: 'json' };
import fifthManifest from './fifth-release.json' with { type: 'json' };
import manifest from './release.json' with { type: 'json' };
import batchManifest from './batch-release.json' with { type: 'json' };
import thirdManifest from './third-release.json' with { type: 'json' };
import fourthManifest from './fourth-release.json' with { type: 'json' };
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
/** Fixed fourth cohort: a future registry entry cannot become public implicitly. */
export const fourthArticleIds = [
  'passport',
  'sports',
  'funeral',
  'occupation',
  'latam',
] as const;
export const isFourthArticle = (
  id: string,
): id is (typeof fourthArticleIds)[number] =>
  fourthArticleIds.some((a) => a === id);
export function fourthPublicationDate(
  value: unknown = fourthManifest,
): string | null {
  if (!value || typeof value !== 'object') return null;
  const m = value as Record<string, unknown>;
  if (
    m.releaseId !== 'vpi-editorial-batch-four-2026' ||
    m.status !== 'published' ||
    typeof m.publishedAt !== 'string'
  )
    return null;
  if (
    !Array.isArray(m.articles) ||
    m.articles.length !== fourthArticleIds.length ||
    new Set(m.articles).size !== fourthArticleIds.length ||
    !m.articles.every((id) => fourthArticleIds.some((a) => a === id))
  )
    return null;
  const date = new Date(m.publishedAt);
  return Number.isFinite(date.getTime()) && date.toISOString() === m.publishedAt
    ? m.publishedAt
    : null;
}
/** Fixed fifth cohort: a future registry entry cannot become public implicitly. */
export const fifthArticleIds = [
  "mortgage",
  "return",
  "international",
  "job",
  "single",
  "landlord",
] as const;
export const isFifthArticle = (
  id: string,
): id is (typeof fifthArticleIds)[number] =>
  fifthArticleIds.some((a) => a === id);
export function fifthPublicationDate(
  value: unknown = fifthManifest,
): string | null {
  if (!value || typeof value !== "object") return null;
  const m = value as Record<string, unknown>;
  if (
    m.releaseId !== "vpi-editorial-batch-five-2026" ||
    m.status !== "published" ||
    typeof m.publishedAt !== "string"
  )
    return null;
  if (
    !Array.isArray(m.articles) ||
    m.articles.length !== fifthArticleIds.length ||
    new Set(m.articles).size !== fifthArticleIds.length ||
    !m.articles.every((id) => fifthArticleIds.some((a) => a === id))
  )
    return null;
  const date = new Date(m.publishedAt);
  return Number.isFinite(date.getTime()) && date.toISOString() === m.publishedAt
    ? m.publishedAt
    : null;
}
/** Fixed sixth cohort: registry entries and future drafts cannot publish implicitly. */
export const sixthArticleIds = ['switch', 'underwriting', 'nomad', 'income', 'parents', 'business'] as const;
export const isSixthArticle = (id: string): id is (typeof sixthArticleIds)[number] => sixthArticleIds.some(a => a === id);
export function sixthPublicationDate(value: unknown = sixthManifest): string | null {
  if (!value || typeof value !== 'object') return null;
  const m = value as Record<string, unknown>;
  if (m.releaseId !== 'vpi-editorial-batch-six-2026' || m.status !== 'published' || typeof m.publishedAt !== 'string') return null;
  if (!Array.isArray(m.articles) || m.articles.length !== sixthArticleIds.length || new Set(m.articles).size !== sixthArticleIds.length || !m.articles.every(id => sixthArticleIds.some(a => a === id))) return null;
  const date = new Date(m.publishedAt);
  return Number.isFinite(date.getTime()) && date.toISOString() === m.publishedAt ? m.publishedAt : null;
}
export function articlePublicationDate(id: string): string | null {
  if (releaseArticleIds.some((a) => a === id)) return publicationDate();
  if (batchArticleIds.some((a) => a === id)) return batchPublicationDate();
  if (thirdArticleIds.some((a) => a === id)) return thirdPublicationDate();
  if (isFourthArticle(id)) return fourthPublicationDate();
  if (isFifthArticle(id)) return fifthPublicationDate();
  if (isSixthArticle(id)) return sixthPublicationDate();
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
export const fourthAssetNames = fourthArticleIds.flatMap((id) => [
  `${id}-hero.webp`,
  ...['es', 'en'].flatMap((l) => [`${id}-${l}-social.jpg`, `${id}-${l}.pdf`]),
]);
export const fifthAssetNames = fifthArticleIds.flatMap((id) => [
  `${id}-hero.webp`,
  ...['es', 'en'].flatMap((l) => [`${id}-${l}-social.jpg`, `${id}-${l}.pdf`]),
]);
export const sixthAssetNames = sixthArticleIds.flatMap(id => [id + '-hero.webp', ...['es', 'en'].flatMap(l => [id + '-' + l + '-social.jpg', id + '-' + l + '.pdf'])]);
export function isReleasedAsset(name: string) {
  return (
    [
      ...releaseAssetNames,
      ...batchAssetNames,
      ...thirdAssetNames,
      ...fourthAssetNames,
      ...fifthAssetNames,
      ...sixthAssetNames,
    ].includes(name) && isPilotPublished(name.split('-')[0])
  );
}

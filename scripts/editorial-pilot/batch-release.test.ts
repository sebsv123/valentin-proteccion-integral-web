import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  publicationDate,
  batchPublicationDate,
  articlePublicationDate,
  isPilotPublished,
  isReleasedAsset,
  releaseAssetNames,
  batchAssetNames,
} from '../../lib/editorial-pilot/release.ts';
const good = {
  releaseId: 'vpi-editorial-batch-two-2026',
  status: 'published',
  publishedAt: '2026-12-05T16:00:00.000Z',
  articles: ['senior', 'property', 'corporate'],
};
test('first publication stays live; second cohort follows its independent manifest', () => {
  assert(publicationDate());
  assert.equal(articlePublicationDate('insurance'), publicationDate());
  assert.equal(articlePublicationDate('study'), publicationDate());
  const date = batchPublicationDate();
  const current = JSON.parse(
    readFileSync('lib/editorial-pilot/batch-release.json', 'utf8'),
  );
  assert.equal(
    Boolean(date),
    current.status === 'published',
    'A published manifest must have a valid explicit cohort and timestamp',
  );
  for (const id of good.articles)
    assert.equal(isPilotPublished(id), Boolean(date));
  assert.equal(batchPublicationDate(good), good.publishedAt);
  assert.equal(articlePublicationDate('future'), null);
  assert.equal(releaseAssetNames.length, 10);
  assert.equal(batchAssetNames.length, 15);
  assert.equal(isReleasedAsset('insurance-es.pdf'), true);
  assert.equal(isReleasedAsset('senior-es.pdf'), Boolean(date));
});
for (const [name, value] of Object.entries({
  empty: null,
  missing: {},
  review: { ...good, status: 'review' },
  dateMissing: { ...good, publishedAt: null },
  dateOnly: { ...good, publishedAt: '2026-12-05' },
  invalid: { ...good, publishedAt: '2026-02-30T00:00:00.000Z' },
  wildcard: { ...good, articles: ['*'] },
  duplicate: { ...good, articles: ['senior', 'senior', 'corporate'] },
  extra: { ...good, articles: [...good.articles, 'future'] },
  unknown: { ...good, articles: ['senior', 'property', 'future'] },
  wrongRelease: { ...good, releaseId: 'other' },
}))
  test(`second cohort fails closed: ${name}`, () =>
    assert.equal(batchPublicationDate(value), null));
test('second catalogue is explicit summaries, never article bodies or arbitrary registry entries', () => {
  const full = JSON.parse(
    readFileSync('lib/editorial-pilot/articles.json', 'utf8'),
  ).articles;
  const summaries = JSON.parse(
    readFileSync('lib/editorial-pilot/batch-catalog-content.json', 'utf8'),
  );
  assert.deepEqual(Object.keys(summaries).sort(), [...good.articles].sort());
  for (const id of good.articles)
    for (const locale of ['es', 'en']) {
      const a = full[id][locale],
        s = summaries[id][locale];
      assert.equal(s.title, a.title);
      assert.equal(s.excerpt, a.subtitle);
      assert.equal(s.metaTitle, a.metaTitle);
      assert.equal(s.metaDescription, a.metaDescription);
      assert.deepEqual(s.sections, [
        { heading: a.sections[0].title, content: [a.quick] },
      ]);
    }
});

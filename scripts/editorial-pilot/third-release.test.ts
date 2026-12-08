import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  thirdPublicationDate,
  articlePublicationDate,
  isReleasedAsset,
  thirdAssetNames,
  publicationDate,
  batchPublicationDate,
} from '../../lib/editorial-pilot/release.ts';
const good = {
  releaseId: 'vpi-editorial-batch-three-2026',
  status: 'published',
  publishedAt: '2026-12-08T14:00:00.000Z',
  articles: ['copays', 'life', 'renewal'],
};
test('third cohort is separate from both previously published cohorts', () => {
  assert.equal(publicationDate(), '2026-12-05T17:34:32.199Z');
  assert.equal(batchPublicationDate(), '2026-12-08T12:37:37.051Z');
  const current = JSON.parse(
    readFileSync('lib/editorial-pilot/third-release.json', 'utf8'),
  );
  const date = thirdPublicationDate();
  assert.equal(Boolean(date), current.status === 'published');
  for (const id of good.articles)
    assert.equal(articlePublicationDate(id), date);
  assert.equal(thirdPublicationDate(good), good.publishedAt);
  assert.equal(thirdAssetNames.length, 15);
  for (const name of thirdAssetNames)
    assert.equal(isReleasedAsset(name), Boolean(date));
  assert.equal(articlePublicationDate('future'), null);
  assert.equal(isReleasedAsset('future-es.pdf'), false);
  assert.equal(isReleasedAsset('life-private.pdf'), false);
});
for (const [name, value] of Object.entries({
  empty: null,
  missing: {},
  review: { ...good, status: 'review' },
  wrongRelease: { ...good, releaseId: 'vpi-editorial-batch-two-2026' },
  nullDate: { ...good, publishedAt: null },
  noncanonical: { ...good, publishedAt: '2026-12-08' },
  invalidDate: { ...good, publishedAt: 'not-a-date' },
  missingId: { ...good, articles: ['life', 'copays'] },
  duplicate: { ...good, articles: ['life', 'life', 'copays'] },
  unknown: { ...good, articles: ['life', 'copays', 'future'] },
  wildcard: { ...good, articles: ['*'] },
  includesPrior: { ...good, articles: ['senior', 'life', 'copays'] },
  extra: { ...good, articles: [...good.articles, 'future'] },
}))
  test('third release rejects ' + name, () =>
    assert.equal(thirdPublicationDate(value), null),
  );

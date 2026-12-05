import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  publicationDate,
  isPilotPublished,
  isReleasedAsset,
  releaseAssetNames,
} from '../../lib/editorial-pilot/release.ts';
const good = {
  releaseId: 'vpi-editorial-pilot-2026',
  status: 'published',
  publishedAt: '2026-12-04T08:00:00.000Z',
  articles: ['insurance', 'study'],
};
test('repository manifest publishes only its explicit release or stays closed', () => {
  const date = publicationDate();
  assert.equal(isPilotPublished('insurance'), Boolean(date));
  assert.equal(isPilotPublished('study'), Boolean(date));
  assert.equal(isReleasedAsset('insurance-es.pdf'), Boolean(date));
  assert.equal(isPilotPublished('future-draft'), false);
  assert.equal(
    publicationDate({ ...good, status: 'review', publishedAt: null }),
    null,
  );
});
test('explicit release accepts only its two articles and a real timestamp', () =>
  assert.equal(publicationDate(good), good.publishedAt));
for (const [name, value] of Object.entries({
  empty: null,
  missing: {},
  review: { ...good, status: 'review' },
  dateMissing: { ...good, publishedAt: null },
  dateInvalid: { ...good, publishedAt: '2026-02-30T00:00:00.000Z' },
  dateOnly: { ...good, publishedAt: '2026-12-04' },
  futureDraft: { ...good, articles: ['insurance', 'future-draft'] },
  wildcard: { ...good, articles: ['*'] },
  duplicate: { ...good, articles: ['insurance', 'insurance'] },
  extra: { ...good, articles: ['insurance', 'study', 'future-draft'] },
  wrongRelease: { ...good, releaseId: 'other-release' },
}))
  test(`fail closed: ${name}`, () =>
    assert.equal(publicationDate(value), null));
test('assets are a fixed allowlist, not a directory or future draft flag', () => {
  assert.equal(releaseAssetNames.length, 10);
  for (const n of [
    'future-es.pdf',
    'study-private.pdf',
    '../release.json',
    'unknown.pdf',
  ])
    assert(!releaseAssetNames.includes(n));
  assert.equal(isPilotPublished('future'), false);
});

test('public catalogue summaries match approved content and never contain full article bodies', () => {
  const articles = JSON.parse(
    readFileSync(
      new URL('../../lib/editorial-pilot/articles.json', import.meta.url),
      'utf8',
    ),
  ).articles;
  const summaries = JSON.parse(
    readFileSync(
      new URL(
        '../../lib/editorial-pilot/catalog-content.json',
        import.meta.url,
      ),
      'utf8',
    ),
  );
  assert.deepEqual(Object.keys(summaries).sort(), ['insurance', 'study']);
  for (const id of ['insurance', 'study'])
    for (const locale of ['es', 'en']) {
      const a = articles[id][locale],
        s = summaries[id][locale];
      for (const key of ['title', 'imageAlt', 'metaTitle', 'metaDescription'])
        assert.equal(s[key], a[key]);
      assert.equal(s.excerpt, a.subtitle);
      assert.deepEqual(s.sections, [
        { heading: a.sections[0].title, content: [a.quick] },
      ]);
      assert.deepEqual(s.tips, [a.quick]);
    }
  assert(
    readFileSync(
      new URL('../../lib/editorial-pilot/content.ts', import.meta.url),
      'utf8',
    ).includes("import 'server-only'"),
  );
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  fourthQuestions,
  passportGuidance,
  sportsGuidance,
  studyPlan,
  emptyFuneral,
  estimateFuneral,
  emptyOccupationOffer,
  compareOccupation,
  occupationBenefits,
} from '../../lib/editorial-pilot/fourth-models.ts';
import { fourthContactMessage } from '../../lib/editorial-pilot/fourth-contact.ts';
import {
  fourthArticleIds,
  fourthAssetNames,
  fourthPublicationDate,
  articlePublicationDate,
  isReleasedAsset,
  publicationDate,
  batchPublicationDate,
  thirdPublicationDate,
} from '../../lib/editorial-pilot/release.ts';
const combinations = (id: 'passport' | 'sports' | 'latam') =>
  fourthQuestions[id].reduce<Record<string, string>[]>(
    (rows, q) =>
      rows.flatMap((row) => q.options.map((o) => ({ ...row, [q.key]: o[0] }))),
    [{}],
  );
for (const locale of ['es', 'en'] as const)
  for (const id of ['passport', 'sports', 'latam'] as const) {
    const rows = combinations(id);
    assert.equal(rows.length, { passport: 144, sports: 1080, latam: 112 }[id]);
    for (const row of rows)
      test(`${id} ${locale} ${Object.values(row).join('/')}`, () => {
        const result =
          id === 'passport'
            ? passportGuidance(row, locale)
            : id === 'sports'
              ? sportsGuidance(row, locale)
              : studyPlan({ ...row, month: '2027-09' }, locale);
        assert.ok(result);
        const steps = Array.isArray(result) ? result : result.steps;
        assert.equal(steps.length, id === 'sports' ? 6 : 4);
        for (const step of steps) {
          assert.ok(step.length > 45);
          assert.doesNotMatch(step, /undefined|NaN|convocatoria2027/);
        }
        if (!Array.isArray(result)) {
          assert.equal(result.timeline.length, 6);
          assert.deepEqual(
            result.timeline.map((m) => m.month),
            ['2027-03', '2027-05', '2027-06', '2027-07', '2027-08', '2027-09'],
          );
          assert.ok(result.timeline.every((m) => m.kind === 'planning'));
          assert.match(result.source.url, /^https:/);
        }
      });
    test(`${id} ${locale} rejects incomplete/invalid`, () => {
      const fn =
        id === 'passport'
          ? passportGuidance
          : id === 'sports'
            ? sportsGuidance
            : studyPlan;
      assert.equal(fn({}, locale), null);
      assert.equal(
        fn(
          {
            ...rows[0],
            document: 'invalid',
            country: 'invalid',
            role: 'invalid',
            month: '2027-13',
          },
          locale,
        ),
        null,
      );
    });
  }
for (const value of [
  '',
  '-1',
  'abc',
  '1.001',
  '1e3',
  'Infinity',
  '9007199254740991',
])
  test('funeral rejects ' + value, () => {
    const input = emptyFuneral();
    input.services.amount = value;
    assert.equal(estimateFuneral(input).result, null);
  });
test('funeral cents, zero, included lines, chains, cycles and missing parent', () => {
  const input = emptyFuneral();
  input.services.amount = '1800';
  input.burial.amount = '500';
  input.cemetery.amount = '250';
  input.transfer = { amount: '150', includedIn: 'services' };
  input.extras.amount = '100';
  assert.equal(estimateFuneral(input).result?.total, 265000);
  input.burial.includedIn = 'services';
  assert.equal(estimateFuneral(input).result?.total, 215000);
  input.transfer.includedIn = 'burial';
  assert.equal(estimateFuneral(input).result?.total, 215000);
  input.services.includedIn = 'transfer';
  assert.equal(estimateFuneral(input).result, null);
  input.services.includedIn = '';
  input.transfer.includedIn = 'repatriation';
  assert.equal(estimateFuneral(input).result, null);
  const cents = emptyFuneral();
  cents.services.amount = '0.10';
  cents.extras.amount = '0,20';
  assert.equal(estimateFuneral(cents).result?.total, 30);
  cents.services.amount = '0';
  cents.extras.amount = '';
  assert.equal(estimateFuneral(cents).result?.total, 0);
});
test('occupation state combinations retain each benefit, never a sum or ranking', () => {
  for (const type of ['flat', 'house', 'other'])
    for (const use of ['main', 'holiday', 'rental'])
      for (const stateA of ['included', 'excluded', 'unknown'] as const)
        for (const stateB of ['included', 'excluded', 'unknown'] as const) {
          const offers = [emptyOccupationOffer(), emptyOccupationOffer()];
          for (const [i, state] of [stateA, stateB].entries())
            for (const k of occupationBenefits)
              offers[i].benefits[k] = { state, amount: '700', months: '6' };
          const r = compareOccupation(type, use, offers).result;
          assert.ok(r);
          assert.equal(r.offers.length, 2);
          assert.equal(r.offers[0].length, 6);
          assert.equal('total' in r, false);
          assert.equal('winner' in r, false);
          assert.equal(
            r.offers[0][0]?.amount,
            stateA === 'included' ? 70000 : null,
          );
        }
});
for (const value of ['-1', 'abc', '0.001', 'Infinity'])
  test('occupation rejects active invalid amount ' + value, () => {
    const a = emptyOccupationOffer();
    a.benefits.defence = { state: 'included', amount: value, months: '' };
    assert.equal(
      compareOccupation('flat', 'main', [a, emptyOccupationOffer()]).result,
      null,
    );
    a.benefits.defence.state = 'excluded';
    assert.ok(
      compareOccupation('flat', 'main', [a, emptyOccupationOffer()]).result,
    );
  });
test('occupation unknown limits stay unknown, monthly durations validated', () => {
  const a = emptyOccupationOffer();
  a.benefits.accommodation.state = 'included';
  let r = compareOccupation('house', 'holiday', [
    a,
    emptyOccupationOffer(),
  ]).result;
  assert.equal(r?.offers[0][1]?.amount, null);
  for (const months of ['0', '-1', '1.5', '121', 'abc']) {
    a.benefits.accommodation.months = months;
    assert.equal(
      compareOccupation('house', 'holiday', [a, emptyOccupationOffer()]).result,
      null,
    );
  }
  a.benefits.accommodation.months = '6';
  assert.ok(
    compareOccupation('house', 'holiday', [a, emptyOccupationOffer()]).result,
  );
  assert.equal(
    compareOccupation('', '', [a, emptyOccupationOffer()]).result,
    null,
  );
});
test('study planner civil months, invalid and leap-year starts', () => {
  const row = combinations('latam')[0];
  for (const month of ['2028-02', '2027-01', '2026-12']) {
    const r = studyPlan({ ...row, month }, 'en');
    assert.ok(r);
    assert.equal(r.timeline.at(-1)?.month, month);
    assert.deepEqual(
      r.timeline.map((m) => m.month),
      r.timeline.map((m) => m.month).sort(),
    );
  }
  for (const month of ['', '2027-00', '2027-13', 'foo', '2027-1', '2027-02-01'])
    assert.equal(studyPlan({ ...row, month }, 'es'), null);
});
test('generic contacts do not embed administrative status or answers', () => {
  for (const id of fourthArticleIds)
    for (const locale of ['es', 'en'] as const) {
      const s = fourthContactMessage(id, locale);
      assert.doesNotMatch(s, /pasaporte|passport|asilo|asylum|NIE|TIE|\d/);
      assert.equal(
        fourthContactMessage(id, locale, 'blueprint'),
        s + ' Blueprint Spain.',
      );
      assert.equal(fourthContactMessage(id, locale, 'other'), s);
    }
});
const good = {
  releaseId: 'vpi-editorial-batch-four-2026',
  status: 'published',
  publishedAt: '2026-12-10T12:00:00.000Z',
  articles: [...fourthArticleIds],
};
test('fourth cohort closed; prior dates preserved; no implicit future release', () => {
  assert.equal(publicationDate(), '2026-12-05T17:34:32.199Z');
  assert.equal(batchPublicationDate(), '2026-12-08T12:37:37.051Z');
  assert.equal(thirdPublicationDate(), '2026-12-09T13:49:13.000Z');
  const manifest = JSON.parse(
    readFileSync('lib/editorial-pilot/fourth-release.json', 'utf8'),
  );
  const currentDate =
    manifest.status === 'published' ? manifest.publishedAt : null;
  assert.equal(fourthPublicationDate(), currentDate);
  assert.equal(fourthPublicationDate(good), good.publishedAt);
  assert.equal(fourthAssetNames.length, 25);
  for (const id of fourthArticleIds)
    assert.equal(articlePublicationDate(id), currentDate);
  for (const name of fourthAssetNames)
    assert.equal(isReleasedAsset(name), Boolean(currentDate));
  assert.equal(isReleasedAsset('future-es.pdf'), false);
});
for (const value of [
  null,
  {},
  { ...good, status: 'review' },
  { ...good, publishedAt: null },
  { ...good, publishedAt: '2026-12-10' },
  { ...good, articles: [...good.articles, 'future'] },
  {
    ...good,
    articles: ['passport', 'passport', 'funeral', 'occupation', 'latam'],
  },
  {
    ...good,
    articles: ['passport', 'sports', 'funeral', 'occupation', 'insurance'],
  },
  { ...good, releaseId: 'vpi-editorial-batch-three-2026' },
])
  test('fourth rejects malformed manifest ' + JSON.stringify(value), () =>
    assert.equal(fourthPublicationDate(value), null),
  );
test('fourth content evidence IDs, G2, complete bilingual resources and generic contact privacy', () => {
  const data = JSON.parse(
    readFileSync('lib/editorial-pilot/fourth-articles.json', 'utf8'),
  );
  const ids = new Set(data.sources.map((s: { id: string }) => s.id));
  for (const id of fourthArticleIds)
    for (const locale of ['es', 'en']) {
      const p = data.articles[id][locale];
      assert.ok(
        p.title &&
          p.quick &&
          p.copyQuestions.length >= 7 &&
          p.checklist.length === 8,
      );
      for (const s of p.sections)
        for (const ref of s.sources) assert.ok(ids.has(ref), ref);
      const pdf = readFileSync(
        `content/editorial-pilot/assets/${id}-${locale}.pdf`,
      );
      assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    }
  const contact = readFileSync(
    'components/editorial-pilot/fourth-contact.tsx',
    'utf8',
  );
  assert.doesNotMatch(contact, /JSON.stringify|input\[|fetch\(/);
});

test('passport quotation keeps a generic message and a direct contact without visa selection', () => {
  const contact = readFileSync(
    'components/editorial-pilot/fourth-contact.tsx',
    'utf8',
  );
  assert.match(contact, /Solicitar presupuesto con pasaporte/);
  assert.match(contact, /Request a quote with a passport/);
  assert.doesNotMatch(
    contact,
    /visa-health-insurance|\/visados\/|<form|LeadForm/,
  );
  for (const locale of ['es', 'en'] as const) {
    assert.doesNotMatch(
      fourthContactMessage('passport', locale),
      /passport|pasaporte|NIE|asylum|asilo|residencia|residency/i,
    );
  }
});
test('municipal costs remain tax-exclusive and Ocaso Senior has product-specific evidence', () => {
  const data = JSON.parse(
    readFileSync('lib/editorial-pilot/fourth-articles.json', 'utf8'),
  );
  for (const locale of ['es', 'en']) {
    const p = data.articles.funeral[locale];
    assert.match(
      p.tableHeaders.join(' '),
      locale === 'es' ? /sin IVA/ : /excluding VAT/,
    );
    assert.equal(p.tableRows.length, 3);
    const section = p.sections.find((s: { id: string }) => s.id === 'poliza');
    assert.ok(section.sources.includes('f4-ocaso-senior-terms'));
    assert.ok(section.sources.includes('f4-ocaso-assistance'));
  }
});

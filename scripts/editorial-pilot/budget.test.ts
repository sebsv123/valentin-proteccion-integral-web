import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBudget,
  parseBudgetValue,
} from '../../lib/editorial-pilot/budget.ts';
import {
  educationProgrammes,
  programmesForArea,
} from '../../lib/editorial-pilot/programmes.ts';
import { recommend } from '../../lib/editorial-pilot/recommendations.ts';
for (const [raw, expected] of [
  ['', 0],
  ['0', 0],
  ['12.34', 1234],
  ['12,34', 1234],
  ['.5', 50],
  [' 2 ', 200],
  ['-1', null],
  ['NaN', null],
  ['Infinity', null],
  ['1e4', null],
  ['1,200.50', null],
  ['1.234', null],
  ['abc', null],
  ['9007199254740991', null],
] as const)
  test(`parse money ${raw}`, () =>
    assert.equal(parseBudgetValue(raw), expected));
test('no initial result and positive duration required', () => {
  for (const months of ['', '0', '-1', 'abc'])
    assert.equal(calculateBudget({ months }).result, null);
});
test('empty costs and valid duration give zero', () =>
  assert.deepEqual(calculateBudget({ months: '9' }).result, {
    initial: 0,
    monthly: 0,
    recurring: 0,
    total: 0,
    months: 9,
  }));
test('one-time insurance is not repeated', () =>
  assert.deepEqual(
    calculateBudget({
      tuition: '1200',
      materials: '100',
      housing: '500',
      food: '200',
      transport: '50',
      insurance: '600',
      travel: '100',
      other: '50',
      months: '10',
    }).result,
    {
      initial: 205000,
      monthly: 75000,
      recurring: 750000,
      total: 955000,
      months: 10,
    },
  ));
test('monthly insurance is not counted as initial', () =>
  assert.deepEqual(
    calculateBudget({ tuition: '100', insurance: '50', months: '2' }, 'monthly')
      .result,
    {
      initial: 10000,
      monthly: 5000,
      recurring: 10000,
      total: 20000,
      months: 2,
    },
  ));
for (const months of ['1', '6', '12', '2.5', '0.25'])
  test(`duration ${months}`, () =>
    assert.equal(
      calculateBudget({ housing: '100', months }).result?.total,
      Math.round(Number(months) * 10000),
    ));
test('round fractional months once after summing monthly costs', () => {
  assert.equal(
    calculateBudget({ housing: '10.01', food: '0.01', months: '1.25' }).result
      ?.recurring,
    1253,
  );
  assert.equal(
    calculateBudget({ insurance: '0,10', months: '3' }, 'monthly').result
      ?.total,
    30,
  );
});
test('invalid cost is not silently discarded; invalid payment mode rejected', () => {
  assert.deepEqual(calculateBudget({ months: '2', tuition: '-1' }).errors, [
    'tuition',
  ]);
  assert.equal(calculateBudget({ months: '2' }, 'invalid').result, null);
  assert.equal(
    calculateBudget({ housing: '90071992547400', months: '1000' }).result,
    null,
  );
});
test('five evidenced programmes per collaborator, no inferred 2027 dates', () => {
  for (const partner of ['kors', 'albali'])
    assert.equal(
      educationProgrammes.filter((p) => p.partner === partner).length,
      5,
    );
  for (const p of educationProgrammes) {
    assert(new URL(p.url).protocol === 'https:');
    assert.equal(p.confirmed2027, false);
    assert.equal(p.verified, '2026-12-03');
    assert(p.skills.es && p.skills.en && p.question.es && p.question.en);
  }
  assert.equal(programmesForArea('undecided').length, 0);
});
for (const locale of ['es', 'en'] as const)
  for (const area of [
    'beauty',
    'technical',
    'business',
    'hospitality',
    'health',
    'undecided',
  ])
    test(`programme relevance ${locale} ${area}`, () => {
      const r = recommend('study', locale, {
        area,
        location: 'outside',
        choice: 'searching',
      })!;
      for (const p of r.programmes) {
        assert.equal(p.area, area);
        assert(r.partners.some((c) => c.id === p.partner));
        assert(r.copyText.includes(p.url));
      }
      assert.equal(
        recommend('study', locale, {
          area,
          location: 'outside',
          choice: 'chosen',
        })!.programmes.length,
        0,
      );
    });

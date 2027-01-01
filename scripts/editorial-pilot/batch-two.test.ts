import { test } from 'node:test';
import assert from 'node:assert/strict';
import { batchToolCopy } from '../../lib/editorial-pilot/batch-copy.ts';
import { recommend } from '../../lib/editorial-pilot/recommendations.ts';
import { calculateBusinessBudget } from '../../lib/editorial-pilot/business-budget.ts';
import {
  isPilotPublished,
  batchPublicationDate,
} from '../../lib/editorial-pilot/release.ts';
let combinations = 0;
for (const locale of ['es', 'en'] as const)
  for (const id of ['senior', 'property'] as const) {
    const config = batchToolCopy[locale][id];
    const walk = (i: number, answers: Record<string, string>) => {
      if (i < config.questions.length) {
        const q = config.questions[i];
        for (const o of q.options) walk(i + 1, { ...answers, [q.key]: o[0] });
        return;
      }
      test(`${locale}/${id}/${Object.values(answers).join('/')}`, () => {
        const r = recommend(id, locale, answers);
        assert(r);
        assert.equal(r.steps.length, 5);
        assert.equal(new Set(r.steps).size, 5);
        for (const answer of r.selected) assert(!r.message.includes(answer));
        assert.match(r.message, /^(Hola, me gustaría recibir asesoramiento\. Origen editorial:|Hello, I would like guidance\. Editorial source:)/);
        assert(r.message.startsWith(locale === 'es' ? 'Hola,' : 'Hello,'));
        for (const q of config.questions)
          assert(
            r.copyText.includes(
              q.options.find(([k]) => k === answers[q.key])![1],
            ),
          );
        if (
          id === 'senior' &&
          answers.cover === 'none' &&
          answers.change === 'switch'
        )
          assert(
            r.steps[4].includes(
              locale === 'es'
                ? 'póliza anterior ya terminó'
                : 'previous policy has ended',
            ),
          );
        assert.equal(r.partners.length, 0);
        assert.equal(r.programmes.length, 0);
        assert(!/guaranteed acceptance|admisión garantizada/i.test(r.copyText));
      });
      combinations++;
    };
    walk(0, {});
    test(`${id}/${locale} incomplete and tampered`, () => {
      assert.equal(recommend(id, locale, {}), null);
      const a = Object.fromEntries(
        config.questions.map((q) => [q.key, q.options[0][0]]),
      );
      assert.equal(
        recommend(id, locale, { ...a, [config.questions[0].key]: 'bad' }),
        null,
      );
    });
  }
test('all 504 combinations covered; cohort follows its independent manifest', () => {
  assert.equal(combinations, 504);
  for (const id of ['senior', 'property', 'corporate'])
    assert.equal(isPilotPublished(id), Boolean(batchPublicationDate()));
});
const input = {
  employees: '10',
  premium: '60',
  companyPercent: '75',
  dependants: '4',
  dependantPremium: '50',
  dependantPercent: '25',
  months: '6',
};
test('business example reconciles every contribution', () =>
  assert.deepEqual(calculateBusinessBudget(input).result, {
    monthly: 50000,
    annual: 600000,
    period: 300000,
    employeeContribution: 30000,
    average: 5000,
    totalBill: 80000,
    months: 6,
  }));
for (const percent of ['0', '50', '100'])
  test(`employer share ${percent}`, () => {
    const r = calculateBusinessBudget({
      ...input,
      companyPercent: percent,
      dependantPercent: percent,
    }).result!;
    assert.equal(r.monthly + r.employeeContribution, r.totalBill);
  });
for (const [field, value] of [
  ['employees', '0'],
  ['employees', '1.5'],
  ['premium', '-1'],
  ['premium', 'bad'],
  ['premium', 'Infinity'],
  ['companyPercent', '101'],
  ['dependants', '-2'],
  ['dependants', '2.3'],
  ['dependantPercent', '-1'],
  ['months', '0'],
  ['months', '2.5'],
  ['months', '1e3'],
  ['premium', '9007199254740991'],
])
  test(`invalid ${field}:${value}`, () =>
    assert.equal(
      calculateBusinessBudget({ ...input, [field]: value }).result,
      null,
    ));
test('empty state, zero prices, no dependants, decimal premiums and comma separator', () => {
  assert.equal(calculateBusinessBudget({}).result, null);
  assert.equal(
    calculateBusinessBudget({ ...input, premium: '0', dependantPremium: '0' })
      .result?.monthly,
    0,
  );
  assert.equal(
    calculateBusinessBudget({
      employees: '1',
      premium: '10,05',
      companyPercent: '50',
      months: '1',
    }).result?.monthly,
    503,
  );
  assert.equal(
    calculateBusinessBudget({ ...input, dependants: '1', dependantPremium: '' })
      .result,
    null,
  );
});

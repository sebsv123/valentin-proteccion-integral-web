import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recommend } from '../../lib/editorial-pilot/recommendations.ts';
import {
  educationPartners,
  partnersForArea,
} from '../../lib/editorial-pilot/partners.ts';
import {
  pilotPath,
  pilotLanguageTarget,
} from '../../lib/editorial-pilot/registry.ts';
import { toolCopy } from '../../lib/editorial-pilot/tool-copy.ts';
for (const locale of ['es', 'en'] as const)
  for (const id of ['insurance', 'study'] as const) {
    const questions = toolCopy[locale][id].questions;
    for (const a of questions[0].options)
      for (const b of questions[1].options)
        for (const c of questions[2].options) {
          const answers = Object.fromEntries(
            [a, b, c].map((o, i) => [questions[i].key, o[0]]),
          );
          test(`${locale} ${id} ${a[0]} / ${b[0]} / ${c[0]}`, () => {
            const result = recommend(id, locale, answers);
            assert(result);
            assert.equal(result.steps.length, 3);
            assert.equal(new Set(result.steps).size, 3);
            for (const option of [a, b, c])
              assert(result.copyText.includes(option[1]));
            for (const answer of result.selected) assert(!result.message.includes(answer));
            assert.match(result.message, /^(Hola, me gustaría recibir asesoramiento\. Origen editorial:|Hello, I would like guidance\. Editorial source:)/);
            assert(
              result.message.startsWith(locale === 'es' ? 'Hola,' : 'Hello,'),
            );
            assert(
              result.message.includes(
                locale === 'es' ? 'Origen editorial:' : 'Editorial source:',
              ),
            );
            assert(result.copyText.includes(toolCopy[locale].caveat));
            if (id === 'study') {
              assert.equal(result.searching, c[0] === 'searching');
              const expected =
                c[0] === 'chosen' || a[0] === 'undecided'
                  ? []
                  : a[0] === 'beauty' || a[0] === 'business'
                    ? ['kors']
                    : a[0] === 'hospitality'
                      ? ['kors', 'albali']
                      : ['albali'];
              assert.deepEqual(
                result.partners.map((p) => p.id),
                expected,
              );
            } else {
              assert.equal(result.partners.length, 0);
              if (a[0] === 'retirement')
                assert.match(
                  result.steps[0],
                  locale === 'es'
                    ? /No existe un trámite único/
                    : /does not identify a single/,
                );
              if (b[0] === 'here')
                assert.match(
                  result.steps[1],
                  locale === 'es' ? /no determina/ : /does not/,
                );
              if (c[0] === 'family')
                assert.match(
                  result.steps[2],
                  locale === 'es' ? /por persona/ : /individually/,
                );
            }
          });
        }
    test(`empty/partial/tampered ${locale} ${id}`, () => {
      assert.equal(recommend(id, locale, {}), null);
      assert.equal(
        recommend(id, locale, {
          [questions[0].key]: questions[0].options[0][0],
        }),
        null,
      );
      const answers = Object.fromEntries(
        questions.map((q) => [q.key, q.options[0][0]]),
      );
      assert.equal(
        recommend(id, locale, { ...answers, [questions[1].key]: '<script>' }),
        null,
      );
    });
  }
test('no forced matches; collaborator changes flow through configuration', () => {
  assert.deepEqual(partnersForArea('health', []), []);
  assert.deepEqual(partnersForArea('technical', [educationPartners[0]]), []);
  assert.deepEqual(partnersForArea('undecided'), []);
  const result = recommend(
    'study',
    'en',
    { area: 'technical', location: 'outside', choice: 'searching' },
    [],
  );
  assert(result);
  assert.deepEqual(result.partners, []);
});
test('language pair maps only the pilot routes; ordinary navigation is unchanged', () => {
  for (const id of ['insurance', 'study'] as const) {
    assert.equal(
      pilotLanguageTarget(pilotPath(id, 'es'), 'es'),
      pilotPath(id, 'en'),
    );
    assert.equal(
      pilotLanguageTarget(pilotPath(id, 'en'), 'en'),
      pilotPath(id, 'es'),
    );
  }
  assert.equal(
    pilotLanguageTarget('/en/blog/fbi-background-check-spain', 'en'),
    undefined,
  );
  assert.equal(
    pilotLanguageTarget(
      '/insurance/seguro-medico-antes-de-mudarse-a-espana',
      'es',
    ),
    undefined,
  );
});

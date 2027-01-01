import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  moneyInput,
  scaledCents,
} from '../../lib/editorial-pilot/decision-money.ts';
import {
  emptyCopayInputs,
  exampleCopays,
  parseCopayComparison,
  copayCost,
  copayIntersections,
  acts,
  type CopayOffer,
} from '../../lib/editorial-pilot/copay-comparison.ts';
import {
  calculateLifeProtection,
  exampleLife,
} from '../../lib/editorial-pilot/life-protection.ts';
import {
  civilDate,
  addCivilDays,
  addCivilMonths,
  planRenewal,
  renewalCalendar,
  foldIcsLine,
  renewalProcedures,
  renewalCoverage,
} from '../../lib/editorial-pilot/renewal-planner.ts';
const offer = (
  premium: number,
  eligible = 0,
  cap: number | null = null,
  outside = 0,
): CopayOffer => ({ premium, eligible, cap, outside });
test('money accepts cents/commas, rejects negative, exponent, precision loss and out-of-scope amounts', () => {
  for (const value of [
    '-1',
    'NaN',
    'Infinity',
    '1e3',
    '1.234',
    '2,345',
    '9007199254740991',
    '1000000000.01',
  ])
    assert.equal(moneyInput(value), null, value);
  assert.equal(moneyInput('0'), 0);
  assert.equal(moneyInput('0,05'), 5);
  assert.equal(moneyInput(''), 0);
  assert.equal(moneyInput('', true), null);
  assert.equal(moneyInput('1000000000'), 100_000_000_000);
  assert.equal(scaledCents(1, 50), 1);
  assert.equal(scaledCents(1, 149), 1);
  assert.equal(scaledCents(1, 150), 2);
});
test('simple comparison accepts two explicit zero copays and annualises premiums', () => {
  const input = emptyCopayInputs();
  Object.assign(input.offers[0], { premium: '50', eligible: '0' });
  Object.assign(input.offers[1], { premium: '720', period: 'annual', eligible: '0,00' });
  const result = parseCopayComparison(input);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.result?.map((offer) => copayCost(offer).total), [60000, 72000]);
});
test('copay initial empty does not yield a comparison', () =>
  assert.equal(parseCopayComparison(emptyCopayInputs()).result, null));
test('reproducible example 1: 780 vs 840 EUR; crossing at 4/3 times use', () => {
  const offers = parseCopayComparison(exampleCopays()).result!;
  assert.equal(copayCost(offers[0]).total, 78000);
  assert.equal(copayCost(offers[1]).total, 84000);
  assert.equal(copayIntersections(...offers).points[0], 4 / 3);
});
test('example 2: cap below annual premium difference means no break-even', () => {
  const a = offer(60000, 10000, 30000),
    b = offer(96000);
  assert.deepEqual(copayIntersections(a, b), { points: [], intervals: [] });
  assert.equal(copayCost(a, 1000).total, 90000);
});
test('example 3: both charge copayments and outside expenses remain outside the cap', () => {
  assert.equal(copayCost(offer(72000, 10000, 30000, 20000)).total, 102000);
  assert.equal(copayCost(offer(78000, 20000, 10000, 2000)).total, 90000);
});
test('family limits are applied to each person before adding', () => {
  const p1 = copayCost(offer(0, 50000, 30000)),
    p2 = copayCost(offer(0, 5000, 30000));
  assert.equal(p1.effective + p2.effective, 35000);
});
test('caps reached, unreached, zero, missing and costs outside caps', () => {
  assert.equal(copayCost(offer(0, 25000, 30000)).effective, 25000);
  assert.equal(copayCost(offer(0, 50000, 30000, 10000)).total, 40000);
  assert.equal(copayCost(offer(0, 50000, 0)).effective, 0);
  assert.equal(copayCost(offer(0, 50000)).effective, 50000);
  assert.equal(
    copayCost(offer(60000, 50000, 30000, 10000)).limitedMaximum,
    90000,
  );
});
test('equality is an interval; inverted premiums and negative intersections are handled', () => {
  assert.deepEqual(copayIntersections(offer(50000), offer(50000)), {
    points: [],
    intervals: [{ from: 0, to: null }],
  });
  assert.equal(
    copayIntersections(offer(90000, 10000), offer(60000)).points.length,
    0,
  );
  assert.equal(
    copayIntersections(offer(60000), offer(90000, 10000)).points.length,
    0,
  );
  assert.equal(
    copayIntersections(offer(90000), offer(60000, 10000)).points[0],
    3,
  );
});
test('two copayment curves can cross twice, never force a single answer', () => {
  // A starts cheaper, rises faster until capped, B eventually overtakes.
  const c = copayIntersections(offer(0, 10000, 10000), offer(2000, 3000));
  assert.equal(c.points.length, 2);
  assert(Math.abs(c.points[0] - 2 / 7) < 1e-10);
  assert(Math.abs(c.points[1] - 8 / 3) < 1e-10);
});
test('zero-cap produces a flat eligible curve; exact crossing at a cap can lead to equality interval', () => {
  const c = copayIntersections(offer(0, 10000, 10000), offer(10000));
  assert.deepEqual(c.intervals, [{ from: 1, to: null }]);
  assert.equal(c.points[0], 1);
  assert.deepEqual(copayIntersections(offer(0, 10000, 0), offer(0)), {
    points: [],
    intervals: [{ from: 0, to: null }],
  });
});
test('detailed counts and rates: only explicitly eligible categories receive the cap', () => {
  const input = emptyCopayInputs();
  input.mode = 'detailed';
  input.counts = { general: '3', specialist: '2' };
  for (const o of input.offers) {
    o.premium = '10';
    o.cap = '5';
    o.rates = { general: '1,01', specialist: '4' };
    o.capped = { general: true };
  }
  const parsed = parseCopayComparison(input);
  assert.deepEqual(parsed.errors, []);
  assert.equal(copayCost(parsed.result![0]).beforeCap, 303);
  assert.equal(copayCost(parsed.result![0]).outside, 800);
  assert.equal(copayCost(parsed.result![0]).total, 13103);
  input.offers[0].rates.general = '';
  assert(parseCopayComparison(input).errors.includes('offer-0-general'));
  input.offers[0].rates.general = '0';
  input.counts.general = '-1';
  assert(parseCopayComparison(input).errors.includes('count-general'));
});
test('annual premium input is not multiplied; optional outside empty is zero; simple estimated charges required', () => {
  const i = exampleCopays();
  i.offers[0].period = 'annual';
  i.offers[0].premium = '600';
  assert.equal(parseCopayComparison(i).result![0].premium, 60000);
  i.offers[0].eligible = '';
  assert.equal(parseCopayComparison(i).result, null);
});
for (const bad of ['-1', 'abc', 'Infinity', '1e3', '0.001', '1000000000000'])
  test(`copay invalid monetary input: ${bad}`, () => {
    const i = exampleCopays();
    i.offers[0].premium = bad;
    assert.equal(parseCopayComparison(i).result, null);
  });
test('extreme detailed multiplication cannot silently overflow', () => {
  const i = emptyCopayInputs();
  i.mode = 'detailed';
  i.counts = { general: '10000' };
  for (const o of i.offers) {
    o.premium = '0';
    o.rates = { general: '1000000000' };
  }
  assert.equal(parseCopayComparison(i).result, null);
});
test('life example: gross 260k, applicable135k, gap125k', () => {
  const r = calculateLifeProtection(exampleLife()).result!;
  assert.equal(r.gross, 26000000);
  assert.equal(r.resources, 13500000);
  assert.equal(r.gap, 12500000);
  assert.equal(r.linkedApplied, 6000000);
});
test('life no-debt rental example and surplus resources', () => {
  assert.equal(
    calculateLifeProtection({
      deficit: '900',
      years: '5',
      education: '12000',
      extra: '4000',
      savings: '10000',
      existing: '20000',
    }).result!.gap,
    4000000,
  );
  const r = calculateLifeProtection({
    deficit: '400',
    years: '3',
    extra: '2000',
    savings: '20000',
  }).result!;
  assert.equal(r.gross, 1640000);
  assert.equal(r.gap, 0);
});
test('life zero horizon is valid and keeps one-off debts; empty horizon is not zero', () => {
  assert.equal(
    calculateLifeProtection({ deficit: '1000', years: '0', extra: '2000' })
      .result!.gross,
    200000,
  );
  assert.equal(
    calculateLifeProtection({ deficit: '0', years: '0' }).result!.gap,
    0,
  );
  assert.equal(calculateLifeProtection({ deficit: '0' }).result, null);
});
test('loan-linked cover is clipped to included debt, never used as free household resources', () => {
  const r = calculateLifeProtection({
    deficit: '1000',
    years: '1',
    debts: '10000',
    linked: '20000',
    debtPaymentsRemoved: true,
  }).result!;
  assert.equal(r.linkedApplied, 1000000);
  assert.equal(r.linkedUnused, 1000000);
  assert.equal(r.gap, 1200000);
  const noDebt = calculateLifeProtection({
    deficit: '1000',
    years: '1',
    linked: '20000',
  }).result!;
  assert.equal(noDebt.linkedApplied, 0);
  assert.equal(noDebt.gap, 1200000);
});
test('debt-repayment acknowledgement prevents displaying a double-counted result', () => {
  assert(
    calculateLifeProtection({
      deficit: '1200',
      years: '10',
      debts: '90000',
    }).errors.includes('debtPaymentsRemoved'),
  );
});
for (const bad of ['-1', 'abc', 'Infinity', '1e3', '0.001', '1000000000000'])
  test(`life invalid input ${bad}`, () =>
    assert.equal(
      calculateLifeProtection({ deficit: bad, years: '10' }).result,
      null,
    ));
test('life large cumulative income and invalid horizons are rejected', () => {
  assert.equal(
    calculateLifeProtection({ deficit: '1000000000', years: '100' }).result,
    null,
  );
  for (const years of ['-1', '1.5', '101', 'Infinity'])
    assert.equal(calculateLifeProtection({ deficit: '0', years }).result, null);
});
test('civil dates reject invalid days and account for leap years', () => {
  assert(civilDate('2028-02-29'));
  assert.equal(civilDate('2027-02-29'), null);
  assert.equal(civilDate('2028-02-30'), null);
  assert.equal(civilDate('2028-2-2'), null);
  assert.equal(addCivilDays('2028-03-01', -1), '2028-02-29');
  assert.equal(addCivilDays('2027-03-01', -1), '2027-02-28');
  assert.equal(addCivilMonths('2028-03-31', -1), '2028-02-29');
  assert.equal(addCivilMonths('2027-03-31', -1), '2027-02-28');
  assert.equal(addCivilMonths('2027-01-31', -2), '2026-11-30');
  assert.equal(addCivilDays('2027-01-01', -1), '2026-12-31');
});
const base = {
  procedure: 'nonlucrative',
  authorisationEnd: '2028-03-31',
  policyEnd: '2028-02-29',
  coverage: 'private',
  intention: 'change',
  household: 'family',
};
test('one-month contractual notice is not 30 days; official windows use civil months', () => {
  const p = planRenewal(base, '2028-01-01').result!;
  assert.equal(
    p.milestones.find((x) => x.key === 'policyholderNotice')!.date,
    '2028-01-29',
  );
  assert.equal(
    p.milestones.find((x) => x.key === 'windowStart')!.date,
    '2028-01-31',
  );
  assert.equal(
    p.milestones.find((x) => x.key === 'lateWindowEnd')!.date,
    '2028-06-30',
  );
  assert(p.insuranceEndsBefore);
});
test('expired and upcoming milestones are labelled, chronology is stable', () => {
  const p = planRenewal(base, '2028-04-01').result!;
  assert(p.expired);
  assert(p.milestones.some((x) => x.status === 'past'));
  assert.deepEqual(
    p.milestones.map((x) => x.date),
    p.milestones.map((x) => x.date).sort(),
  );
});
test('insurance ending after authorisation is identified; missing private expiry rejected', () => {
  assert(
    planRenewal({ ...base, policyEnd: '2028-12-31' }, '2028-01-01').result!
      .insuranceEndsAfter,
  );
  assert.equal(
    planRenewal({ ...base, policyEnd: '' }, '2028-01-01').result,
    null,
  );
});
for (const procedure of renewalProcedures)
  for (const coverage of renewalCoverage)
    for (const intention of ['keep', 'change'])
      for (const household of ['individual', 'couple', 'family'])
        test(`planner ${procedure}/${coverage}/${intention}/${household}`, () => {
          const p = planRenewal(
            { ...base, procedure, coverage, intention, household },
            '2028-01-01',
          ).result!;
          assert(p);
          assert(p.adviceKeys.includes(procedure));
          assert.equal(
            p.hasOfficialWindow,
            ['nonlucrative', 'studies'].includes(procedure),
          );
          assert.equal(
            p.milestones.some((x) => x.kind === 'contract'),
            coverage === 'private',
          );
          assert.deepEqual(
            p.milestones.map((x) => x.date),
            p.milestones.map((x) => x.date).sort(),
          );
        });
for (const locale of ['es', 'en'] as const)
  test(`ICS valid structure/localised generic preparation events only ${locale}`, () => {
    const p = planRenewal(base, '2028-01-01').result!;
    const ics = renewalCalendar(p.milestones, locale, '2028-01-01');
    assert(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0'));
    assert(ics.endsWith('END:VCALENDAR\r\n'));
    assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 2);
    assert(!ics.includes('nonlucrative'));
    assert(!ics.includes('family'));
    assert(!ics.includes('20280331'));
    assert(!ics.includes('policyholderNotice'));
    for (const line of ics.split('\r\n'))
      assert(new TextEncoder().encode(line).length <= 75);
    const unfolded = ics.replaceAll('\r\n ', '');
    assert(unfolded.includes('DTSTART;VALUE=DATE:20280101'));
    assert(unfolded.includes('DTEND;VALUE=DATE:20280102'));
  });
test('UTF8 folding preserves accented characters at 75-byte boundary', () => {
  const text = 'DESCRIPTION:' + 'Preparación médica € '.repeat(15),
    folded = foldIcsLine(text);
  assert.equal(folded.replaceAll('\r\n ', ''), text);
  for (const line of folded.split('\r\n'))
    assert(new TextEncoder().encode(line).length <= 75);
});

test('reminders crossing accepted input-year boundaries still export valid civil-date ICS', () => {
  for (const authorisationEnd of ['1900-01-01', '2200-12-31']) {
    const result = planRenewal(
      { ...base, authorisationEnd, policyEnd: authorisationEnd },
      '2026-12-09',
    ).result;
    assert(result);
    const ics = renewalCalendar(result.milestones, 'en', '2026-12-09');
    assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 2);
    assert(!ics.includes('Invalid'));
  }
  assert.equal(addCivilDays('1899-10-03', 1), '1899-10-04');
});
test('planner input bounds remain distinct from derived calendar dates', () => {
  for (const date of ['1899-12-31', '2201-01-01']) {
    assert.equal(civilDate(date), null);
    assert.equal(
      planRenewal({ ...base, authorisationEnd: date }, '2026-12-09').result,
      null,
    );
  }
});

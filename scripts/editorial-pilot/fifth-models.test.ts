import { test } from "node:test";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import {
  mortgageSchedule,
  compareMortgage,
  compareSingle,
  fifthFields,
  fifthGuidance,
  parseFifth,
  emptyFifth,
} from "../../lib/editorial-pilot/fifth-models.ts";
import {
  fifthPublicationDate,
  articlePublicationDate,
} from "../../lib/editorial-pilot/release.ts";
const mortgage = {
  capital: "120000",
  months: "120",
  rate: "0",
  discount: "0",
  currentPremium: "600",
  alternativePremium: "250",
  costs: "0",
  horizon: "12",
  growthCurrent: "0",
  growthAlternative: "0",
};
test("zero-rate mortgage, equality, last instalment and partial horizon", () => {
  const r = compareMortgage(mortgage).result!;
  assert.equal(r.current.payment, 100000);
  assert.equal(r.current.principal, 1200000);
  assert.equal(r.current.interest, 0);
  assert.equal(r.scenarios[0].saving, 35000);
  assert.equal(r.scenarios[0].breakEvenAnnual, 60000);
  assert.equal(
    compareMortgage({ ...mortgage, alternativePremium: "600" }).result!
      .scenarios[0].saving,
    0,
  );
  const s = mortgageSchedule(10000, 0, 3);
  assert.equal(s.balance, 0);
  assert.equal(s.principal, 10000);
  assert.equal(s.cash, 10000);
  const partial = compareMortgage({
    ...mortgage,
    months: "15",
    horizon: "term",
  }).result!;
  assert.equal(partial.current.balance, 0);
  assert.equal(partial.currentPremium.paid, 120000);
  assert.equal(partial.currentPremium.accrued, 75000);
});
test("French formula independently checked against closed-form balance at multiple rates", () => {
  for (const rate of [0.01, 1, 3, 7, 15])
    for (const months of [12, 120, 240, 360])
      for (const h of [1, 6, Math.floor(months / 2), months]) {
        const r = rate / 1200,
          p = 15000000,
          payment = (p * r) / (1 - Math.pow(1 + r, -months));
        const analytical =
          p * Math.pow(1 + r, h) - (payment * (Math.pow(1 + r, h) - 1)) / r;
        const result = mortgageSchedule(p, rate, months, h);
        assert.ok(
          Math.abs(result.balance - analytical) < months * 3,
          `${rate}/${months}/${h}`,
        );
        assert.equal(result.cash, result.interest + result.principal);
        if (h === months) assert.equal(result.balance, 0);
      }
});
test("discount lost can have no non-negative break-even; premiums never imply legal discount loss", () => {
  const r = compareMortgage({
    ...mortgage,
    rate: "3",
    discount: "5",
    currentPremium: "0",
    alternativePremium: "0",
  }).result!;
  assert.equal(r.scenarios[1].breakEvenAnnual, null);
  assert.ok(r.scenarios[1].saving < 0);
  assert.ok(
    compareMortgage({ ...mortgage, rate: "99", discount: "2" }).errors.includes(
      "discount",
    ),
  );
});
test("invalid, empty, extreme inputs and tiny cent balance", () => {
  for (const raw of ["", "-1", "abc", "Infinity", "1e9"])
    assert.ok(compareMortgage({ ...mortgage, capital: raw }).errors.length);
  assert.equal(
    compareMortgage({ ...mortgage, capital: "0" }).result!.current.payment,
    0,
  );
  assert.equal(mortgageSchedule(1, 0, 600).balance, 0);
  assert.ok(compareMortgage({ ...mortgage, months: "601" }).errors.length);
  assert.ok(compareMortgage({ ...mortgage, months: "1.5" }).errors.length);
  assert.ok(
    compareMortgage({
      ...mortgage,
      growthAlternative: "100",
      months: "600",
      horizon: "term",
      alternativePremium: "1000000000",
    }).errors.length,
  );
  assert.equal(
    compareMortgage({
      ...mortgage,
      currentPremium: "600,25",
      alternativePremium: "250,25",
    }).result!.scenarios[0].saving,
    35000,
  );
});
const single = {
  single: "5000",
  periodic: "30",
  period: "month",
  growth: "0",
  singleExtras: "0",
  periodicExtras: "0",
  capitalA: "5000",
  capitalB: "5000",
  years: "15",
};
test("single premium, equality, no crossing, growth and extras", () => {
  const r = compareSingle(single).result!;
  assert.equal(r.firstCrossing, 14);
  assert.equal(r.rows[9].periodic, 360000);
  assert.equal(r.rows[14].periodic, 540000);
  assert.equal(
    compareSingle({ ...single, single: "360", years: "1" }).result!
      .firstCrossing,
    1,
  );
  assert.equal(
    compareSingle({ ...single, periodic: "0" }).result!.firstCrossing,
    null,
  );
  assert.equal(
    compareSingle({
      ...single,
      growth: "10",
      years: "2",
      singleExtras: "20",
      periodicExtras: "5",
    }).result!.rows[1].periodic,
    76600,
  );
  for (const raw of ["", "-1", "bad"])
    assert.ok(compareSingle({ ...single, years: raw }).errors.length);
});
function cartesian(fields: typeof fifthFields.return) {
  let rows = [{} as Record<string, string>];
  for (const f of fields) {
    const opts = f.options?.map((o) => o[0]) ?? ["2028-03-01"];
    rows = rows.flatMap((r) => opts.map((v) => ({ ...r, [f.key]: v })));
  }
  return rows;
}
for (const locale of ["es", "en"] as const)
  for (const id of ["return", "job", "landlord"] as const)
    for (const [i, input] of cartesian(fifthFields[id]).entries())
      test(`${id} ${locale} combination ${i + 1}`, () => {
        const r = fifthGuidance(id, input, locale)!;
        assert.ok(r);
        assert.ok(r.steps.length >= 3);
        assert.equal(r.summary.length, fifthFields[id].length);
        assert.deepEqual(
          r.timeline,
          [...r.timeline].sort((a, b) => a.date.localeCompare(b.date)),
        );
        if (locale === "en")
          assert.doesNotMatch(
            r.steps.join(" "),
            /Comprueba|Solicita|Guarda|Pide /,
          );
        else assert.doesNotMatch(r.steps.join(" "), /Request |Confirm |Check /);
      });
test("civil dates, leap years, year transition, invalid dates", () => {
  const base = {
    origin: "eu",
    previous: "private",
    date: "2028-03-01",
    group: "family",
    public: "pending",
  };
  assert.equal(
    fifthGuidance("return", base, "es")!.timeline[1].date,
    "2028-01-31",
  );
  assert.equal(
    fifthGuidance("return", { ...base, date: "2027-01-15" }, "en")!.timeline[0]
      .date,
    "2026-11-16",
  );
  assert.equal(
    fifthGuidance("return", { ...base, date: "2027-02-29" }, "en"),
    null,
  );
});
test("international blank fields and invalid percentages never produce a complete result", () => {
  assert.equal(
    parseFifth("international", emptyFifth("international")).errors.length,
    20,
  );
});
test("fifth cohort configured activation, explicit review and unknown IDs stay controlled", () => {
  const configured = JSON.parse(readFileSync(new URL("../../lib/editorial-pilot/fifth-release.json", import.meta.url), "utf8"));
  assert.equal(fifthPublicationDate(), configured.status === "published" ? configured.publishedAt : null);
  assert.equal(fifthPublicationDate({ ...configured, status: "review", publishedAt: null }), null);
  assert.equal(articlePublicationDate("future"), null);
  assert.equal(
    fifthPublicationDate({
      releaseId: "vpi-editorial-batch-five-2026",
      status: "published",
      publishedAt: "2026-12-10T12:00:00.000Z",
      articles: [
        "mortgage",
        "return",
        "international",
        "job",
        "single",
        "future",
      ],
    }),
    null,
  );
});

test("matches independent Python Decimal 50-digit monetary fixtures exactly", async () => {
  const { readFileSync } = await import("node:fs");
  const fixture = JSON.parse(
    readFileSync(
      new URL("./fifth-mortgage-independent.json", import.meta.url),
      "utf8",
    ),
  );
  for (const { input: i, expected } of fixture.cases)
    assert.deepEqual(
      mortgageSchedule(i.principal, i.rate, i.term, i.horizon),
      expected,
    );
});

test("partial-year premiums round half a cent up using exact integer twelfths", () => {
  for (const [annual, months, expected] of [
    ["0.01", "6", 1],
    ["0.01", "18", 2],
    ["0.03", "6", 2],
    ["0.01", "5", 0],
    ["0.01", "7", 1],
  ] as const) {
    const result = compareMortgage({
      ...mortgage,
      currentPremium: annual,
      alternativePremium: "0",
      months,
      horizon: "term",
    }).result!;
    assert.equal(result.currentPremium.accrued, expected);
    assert.equal(result.scenarios[0].saving, expected);
  }
});

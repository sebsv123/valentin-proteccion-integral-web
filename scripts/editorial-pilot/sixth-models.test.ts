import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  sixthFields,
  emptySixth,
  type SixthId,
  type SixthValues,
} from "../../lib/editorial-pilot/sixth-fields.ts";
import {
  sixthGuidance,
  sixthErrors,
} from "../../lib/editorial-pilot/sixth-guidance.ts";
import {
  parseIncome,
  incomeProjection,
  incomeExample,
} from "../../lib/editorial-pilot/income-gap.ts";
import {
  sixthPublicationDate,
  sixthArticleIds,
  articlePublicationDate,
  isReleasedAsset,
} from "../../lib/editorial-pilot/release.ts";
function* combinations(
  id: Exclude<SixthId, "income">,
  i = 0,
  v: SixthValues = {},
): Generator<SixthValues> {
  const fields = sixthFields[id];
  if (i === fields.length) {
    yield v;
    return;
  }
  const f = fields[i];
  for (const val of f.options?.map((o) => o[0]) ?? [
    f.key === "end"
      ? "2028-03-31"
      : f.key === "start"
        ? "2028-04-01"
        : "2028-01-15",
  ])
    yield* combinations(id, i + 1, { ...v, [f.key]: val });
}
const expected = {
  switch: 72,
  underwriting: 144,
  nomad: 324,
  parents: 1800,
  business: 8640,
};
for (const id of Object.keys(sixthFields) as Exclude<SixthId, "income">[])
  for (const locale of ["es", "en"] as const)
    test(`exhaustive ${id} ${locale}: ${expected[id]} combinations and every field mutation`, () => {
      let count = 0;
      for (const v of combinations(id)) {
        const r = sixthGuidance(id, v, locale, "2027-12-14");
        assert.deepEqual(r.errors, []);
        assert(r.summary.length >= 5);
        assert(r.steps.length >= 3 || r.risks.length >= 3);
        assert.equal(
          r.milestones.map((m) => m.date).join(","),
          r.milestones
            .map((m) => m.date)
            .sort()
            .join(","),
        );
        assert(r.steps.every((s) => s.title && s.text));
        if (id === "business")
          assert(r.risks.every((r) => Object.values(r).every(Boolean)));
        if (id === "switch" && v.acceptance === "declined")
          assert(
            r.steps
              .find((s) => s.key === "acceptance")!
              .text.includes(
                locale === "es" ? "no está aceptada" : "not accepted",
              ),
          );
        if (id === "underwriting" && v.questionnaire === "notrequired")
          assert(r.steps.some((s) => /hospital/i.test(s.text)));
        count++;
      }
      assert.equal(count, expected[id]);
      const first = combinations(id).next().value!;
      for (const f of sixthFields[id]) {
        assert(
          sixthErrors(id, { ...first, [f.key]: "invalid" }).includes(f.key),
        );
        if (!f.optional)
          assert(sixthErrors(id, { ...first, [f.key]: "" }).includes(f.key));
      }
      assert(sixthErrors(id, emptySixth(id)).length);
      assert(
        sixthGuidance(id, first, locale, "invalid").errors.includes("today"),
      );
    });
test("civil dates, leap years, expired notice, gaps and missing dates", () => {
  const v = combinations("switch").next().value!;
  for (const [end, notice] of [
    ["2028-03-31", "2028-02-29"],
    ["2027-03-31", "2027-02-28"],
    ["2027-01-31", "2026-12-31"],
  ]) {
    const r = sixthGuidance(
      "switch",
      { ...v, end, start: "" },
      "es",
      "2029-01-01",
    );
    assert.equal(r.milestones.find((x) => x.key === "notice")!.date, notice);
    assert(r.milestones.every((x) => x.status === "past"));
    assert(r.steps.some((s) => s.key === "start-pending"));
  }
  assert(sixthErrors("switch", { ...v, end: "2027-02-29" }).includes("end"));
  assert(
    sixthGuidance(
      "switch",
      { ...v, start: "2028-04-02" },
      "en",
      "2028-01-01",
    ).steps.some((s) => s.key === "gap"),
  );
  assert(
    !sixthGuidance("switch", v, "en", "2028-01-01").steps.some(
      (s) => s.key === "gap",
    ),
  );
});
test("146 independently generated Decimal oracle fixtures, daily/monthly receipts and extreme cents", () => {
  const fixtures = JSON.parse(
    readFileSync("scripts/editorial-pilot/income-oracle.json", "utf8"),
  );
  assert.equal(fixtures.length, 146);
  for (const f of fixtures) {
    const r = incomeProjection(f.input);
    for (const [k, v] of Object.entries(f.expected))
      assert.equal(r[k as keyof typeof r], v, k);
  }
});
test("hypothetical example is reproducible and net income is never added to expenses", () => {
  const v = parseIncome(incomeExample).value!;
  const r = incomeProjection(v);
  assert.equal(r.expenses, 400000);
  assert.equal(r.resources, 211000);
  assert.equal(r.beforeReserve, 189000);
  assert.equal(r.afterReserve, 89000);
  assert.equal(r.unpaid, 0);
  assert(r.peakAfterReserve >= r.afterReserve);
  assert.equal(incomeProjection({ ...v, net: 99000000 }).expenses, r.expenses);
  assert.equal(incomeProjection({ ...v, reserve: 99000000 }).afterReserve, 0);
  const delayed = incomeProjection({ ...v, publicPay: 90 });
  assert.equal(delayed.resources, 40000);
  assert.equal(delayed.unpaid, 171000);
});
test("empty, zero, invalid, negative, decimal and range inputs fail safely", () => {
  assert(parseIncome(emptySixth("income")).errors.length);
  for (const bad of ["-1", "NaN", "Infinity", "1e6", "1.001", "1000000000.01"])
    assert(
      parseIncome({ ...incomeExample, personal: bad }).errors.includes(
        "personal",
      ),
    );
  const zero = {
    ...incomeExample,
    net: "0",
    personal: "0",
    business: "0",
    reserve: "0",
    other: "",
    public: "",
    private: "",
    duration: "0",
  };
  assert.equal(incomeProjection(parseIncome(zero).value!).expenses, 0);
  assert.equal(
    parseIncome({ ...zero, duration: "2", unit: "months" }).value!.days,
    60,
  );
  assert(
    parseIncome({ ...incomeExample, publicPay: "3" }).errors.includes(
      "publicPay",
    ),
  );
  assert(
    parseIncome({ ...incomeExample, publicStart: "" }).errors.includes(
      "publicStart",
    ),
  );
  assert(
    parseIncome({ ...zero, duration: "123", unit: "months" }).errors.includes(
      "duration",
    ),
  );
  assert.equal(parseIncome({ ...zero, personal: "0,01" }).value!.personal, 1);
  assert.throws(() =>
    incomeProjection({ ...parseIncome(incomeExample).value!, personal: -1 }),
  );
});
test("sixth release is strict, independent and initially protected", () => {
  const configured = JSON.parse(
    readFileSync("lib/editorial-pilot/sixth-release.json", "utf8"),
  );
  assert.equal(
    sixthPublicationDate(),
    configured.status === "published" ? configured.publishedAt : null,
  );
  const good = {
    releaseId: "vpi-editorial-batch-six-2026",
    status: "published",
    publishedAt: "2026-12-14T12:00:00.000Z",
    articles: [...sixthArticleIds],
  };
  assert.equal(sixthPublicationDate(good), good.publishedAt);
  for (const bad of [
    null,
    {},
    { ...good, status: "review" },
    { ...good, releaseId: "future" },
    { ...good, publishedAt: "2026-02-30T12:00:00.000Z" },
    { ...good, articles: [...sixthArticleIds, "future"] },
    { ...good, articles: Array(6).fill("switch") },
  ])
    assert.equal(sixthPublicationDate(bad), null);
  for (const id of sixthArticleIds) {
    assert.equal(articlePublicationDate(id), sixthPublicationDate());
    assert.equal(isReleasedAsset(id + "-es.pdf"), !!sixthPublicationDate());
  }
  assert.equal(articlePublicationDate("future"), null);
  assert.equal(isReleasedAsset("future-es.pdf"), false);
});

test("small business discovery separates agreement accidents from sport and links income protection", () => {
  const related = readFileSync(
    "components/editorial-pilot/sixth-related.tsx",
    "utf8",
  );
  assert.match(related, /business: \["corporate", "income"\]/);
  assert.match(related, /blog-employer-accident-insurance-madrid/);
  assert.doesNotMatch(related, /business: \[[^\]]*"sports"/);
});

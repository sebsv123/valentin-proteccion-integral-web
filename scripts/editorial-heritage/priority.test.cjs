const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  { createHash } = require("node:crypto"),
  fs = require("node:fs"),
  read = require("./load-catalogue.cjs");
const { blogCatalog } = read("lib/blog-catalog.ts"),
  { reviewedLegacyIds, legacyResourceTargets } = read(
    "lib/legacy-editorial-relations.ts",
  ),
  { publishedTools } = read("lib/tools-centre/registry.ts"),
  { pilotRegistry } = read("lib/editorial-pilot/registry.ts"),
  { getIntentRelatedPosts } = read("lib/legacy-editorial-discovery.ts");
const canonical = (v) =>
  v === null || typeof v !== "object"
    ? JSON.stringify(v)
    : Array.isArray(v)
      ? "[" + v.map(canonical).join(",") + "]"
      : "{" +
        Object.keys(v)
          .filter((k) => v[k] !== undefined)
          .sort()
          .map((k) => JSON.stringify(k) + ":" + canonical(v[k]))
          .join(",") +
        "}";
test("original URLs and dates survive; only the declared priority set receives review dates", () => {
  assert.equal(blogCatalog.length, 53);
  assert.equal(reviewedLegacyIds.length, 13);
  for (const id of reviewedLegacyIds) {
    const p = blogCatalog.find((p) => p.id === id);
    assert(p);
    assert(p.slug.es && p.slug.en);
    assert.equal(p.shared.dateModified, "2026-12-11");
    assert.notEqual(p.shared.date, p.shared.dateModified);
    for (const l of ["es", "en"]) assert(p.content[l].sections.length > 0);
  }
});
test("37 other article records and all published cohorts remain unchanged", () => {
  const expected = JSON.parse(
    fs.readFileSync("scripts/editorial-heritage/preserved-articles.json"),
  );
  assert.equal(Object.keys(expected).length, 37);
  for (const [id, hash] of Object.entries(expected))
    assert.equal(
      createHash("sha256")
        .update(canonical(blogCatalog.find((p) => p.id === id)))
        .digest("hex"),
      hash,
      id,
    );
});
test("unverified real stories and neonatal lifetime cover cannot regress", () => {
  const family = JSON.stringify(
    blogCatalog.find((p) => p.id === "blog-family-life-insurance"),
  );
  assert(!/Caso real:|Real case:|Casos reales|real cases/.test(family));
  assert(/hipotético/.test(family) && /Hypothetical/.test(family));
  const newborn = JSON.stringify(
    blogCatalog.find((p) => p.id === "blog-newborn-health-cover"),
  );
  for (const claim of [
    "cubiertas de por vida",
    "accepts the baby regardless",
    "acepta al bebé independientemente",
  ])
    assert(!newborn.includes(claim));
  assert(newborn.includes("ASISA"));
});
test("no universal rate tables, automatic inflation returns or police inspection claims", () => {
  for (const id of reviewedLegacyIds) {
    const text = JSON.stringify(blogCatalog.find((p) => p.id === id));
    for (const phrase of [
      "precio se duplica o triplica",
      "suelen superar a la inflación",
      "solicitar de forma sistemática",
      "entre un 15% y un 40%",
      "18.000€ mínimo",
      "the baby regardless",
    ])
      assert(!text.includes(phrase), id + phrase);
  }
});
test("resources are existing published tools, with localized anchors; no sports substitute for collective agreements", () => {
  assert.equal(Object.keys(legacyResourceTargets).length, 34);
  assert.deepEqual(
    legacyResourceTargets["blog-employer-accident-insurance-madrid"],
    [],
  );
  for (const ids of Object.values(legacyResourceTargets))
    for (const id of ids) assert(id in pilotRegistry);
  for (const l of ["es", "en"]) {
    const tools = publishedTools(l);
    assert.equal(tools.length, 20);
    for (const t of tools) {
      assert(t.href.includes("#"));
      assert(t.pdf.endsWith("-" + l + ".pdf"));
    }
    const relevant = getIntentRelatedPosts("blog-family-funeral-madrid", l);
    assert.deepEqual(
      relevant.map((p) => p.id),
      ["blog-pilot-funeral", "blog-pilot-single"],
    );
  }
});

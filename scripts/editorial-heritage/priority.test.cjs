const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  { createHash } = require("node:crypto"),
  fs = require("node:fs"),
  read = require("./load-catalogue.cjs");
const { blogCatalog } = read("lib/blog-catalog.ts"),
  {
    reviewedLegacyIds,
    legacyResourceTargets,
    legacyReviewDateFor,
    legacySources,
  } = read("lib/legacy-editorial-relations.ts"),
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
  const routing = JSON.parse(
    fs.readFileSync("scripts/editorial-heritage/original-routing.json"),
  );
  assert.deepEqual(
    blogCatalog.map((p) => p.id).sort(),
    Object.keys(routing).sort(),
  );
  for (const entry of blogCatalog) {
    assert.deepEqual(entry.slug, routing[entry.id].slug, entry.id + " URL");
    assert.equal(
      entry.shared.date,
      routing[entry.id].date,
      entry.id + " original publication",
    );
  }
  assert.equal(reviewedLegacyIds.length, 29);
  for (const id of reviewedLegacyIds) {
    const p = blogCatalog.find((p) => p.id === id);
    assert(p);
    assert(p.slug.es && p.slug.en);
    assert.equal(p.shared.dateModified, legacyReviewDateFor(id));
    assert(legacySources(id).length > 0);
    assert.notEqual(p.shared.date, p.shared.dateModified);
    for (const l of ["es", "en"]) assert(p.content[l].sections.length > 0);
  }
});
test("21 untouched records and all published cohorts remain unchanged", () => {
  const expected = JSON.parse(
    fs.readFileSync("scripts/editorial-heritage/preserved-articles.json"),
  );
  assert.equal(Object.keys(expected).length, 21);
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

test("the thirteen previously reviewed articles are preserved exactly", () => {
  const hashes = JSON.parse(
    fs.readFileSync("scripts/editorial-heritage/previous-reviews.json"),
  );
  assert.equal(Object.keys(hashes).length, 13);
  for (const [id, hash] of Object.entries(hashes))
    assert.equal(
      createHash("sha256")
        .update(canonical(blogCatalog.find((p) => p.id === id)))
        .digest("hex"),
      hash,
      id,
    );
});
test("completed reviews remove documented contractual and medical generalisations in both languages", () => {
  const text = (id) =>
    JSON.stringify(blogCatalog.find((p) => p.id === id).content);
  for (const [id, phrases] of Object.entries({
    "blog-policy-cover-details": [
      "Manda el de Condiciones Particulares",
      "modificarlos en cualquier momento",
    ],
    "blog-health-travel-assistance": [
      "fuera de la UE no tiene ninguna validez",
      "carencia de 72h",
      "100.000 € de capital",
      "3–8",
    ],
    "blog-insurance-agent-benefits": [
      "Situaciones reales donde marcamos",
      "colegiado",
    ],
    "blog-insurance-boadilla": ["mejores precios", "150.000"],
    "blog-health-insurance-cost-madrid": [
      'seguro "gratis"',
      "precios reales en Madrid",
      "es probable que esa enfermedad",
    ],
    "blog-family-dental-madrid": [
      "gran vacío",
      "clínicas más prestigiosas",
      "free events",
    ],
    "blog-employer-accident-insurance-madrid": [
      "190.000",
      "6.000",
      "30.000 y 60.000",
      "desde el minuto",
    ],
    "blog-dental-vs-health-madrid": [
      "te diagnostican en 48",
      "20-40%",
      "cobertura dental completa",
    ],
    "blog-sunscreen-guide": [
      "para cada zona del cuerpo",
      "mineral (con",
      "avalada por dermatólogos",
      "80% de los rayos",
      "12 meses después",
    ],
    "blog-private-health-madrid": [
      "más de 10 años",
      "entre 20 € y 160",
      "garantía de no exclusión",
    ],
    "blog-best-health-madrid-2026": [
      "40.000",
      "entre 1 y 6",
      "no represento a una",
    ],
    "blog-self-employed-health-tax": [
      "over 45",
      "mayores de 45",
      "they will avoid long breaks",
    ],
    "blog-pet-insurance-worth-it": [
      "2.000-3.000",
      "2,000-3,000",
      "gatos, los precios suelen",
    ],
  }))
    for (const phrase of phrases)
      assert(!text(id).includes(phrase), id + " " + phrase);
  const convention = text("blog-employer-accident-insurance-madrid");
  assert(
    convention.includes("REGCON") &&
      convention.includes("patronal") &&
      convention.includes("Hypothetical"),
  );
  const mediation = text("blog-insurance-agent-benefits");
  assert(mediation.includes("exclusive") && mediation.includes("corredor"));
  const sunscreen = text("blog-sunscreen-guide");
  assert(
    sunscreen.includes("AEMPS") &&
      sunscreen.includes("NHS") &&
      sunscreen.includes("30 ml"),
  );
});

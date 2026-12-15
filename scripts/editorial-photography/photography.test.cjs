const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  { createHash } = require("node:crypto"),
  sharp = require("sharp"),
  read = require("../editorial-heritage/load-catalogue.cjs");
const sha = (x) => createHash("sha256").update(x).digest("hex");
const { blogCatalog } = read("lib/blog-catalog.ts");
const register = JSON.parse(
  fs.readFileSync("docs/editorial-photography/REGISTER.json"),
);
const photographs = JSON.parse(
  fs.readFileSync("lib/editorial-photography.json"),
);
const canonical = (v) =>
  v === null || typeof v !== "object"
    ? JSON.stringify(v)
    : Array.isArray(v)
      ? "[" + v.map(canonical).join(",") + "]"
      : "{" +
        Object.keys(v)
          .filter(
            (k) =>
              v[k] !== undefined &&
              !["image", "imageAlt", "imageCredit", "socialImage"].includes(k),
          )
          .sort()
          .map((k) => JSON.stringify(k) + ":" + canonical(v[k]))
          .join(",") +
        "}";
test("all 59 records and 113 versions preserve every nonvisual content field and date", () => {
  const expected = JSON.parse(
    fs.readFileSync("scripts/editorial-photography/preserved-content.json"),
  );
  assert.equal(blogCatalog.length, 59);
  assert.equal(blogCatalog.filter((p) => p.slug.es).length, 57);
  assert.equal(blogCatalog.filter((p) => p.slug.en).length, 56);
  assert.deepEqual(
    blogCatalog.map((p) => p.id).sort(),
    Object.keys(expected).sort(),
  );
  for (const p of blogCatalog)
    assert.equal(sha(canonical(p)), expected[p.id], p.id);
});
test("complete individual audit retains nine photographs and replaces fifty distinct covers", () => {
  assert.equal(register.length, 59);
  assert.equal(register.filter((x) => x.decision === "keep").length, 9);
  assert.equal(Object.keys(photographs).length, 50);
  assert.equal(new Set(register.map((x) => x.source)).size, 59);
  for (const r of register) {
    assert(
      r.photographer &&
        r.originalFile &&
        r.source &&
        r.license &&
        r.checked &&
        r.transformations &&
        r.usageReview,
    );
    assert.equal(r.checked, "2026-12-15");
    assert(/^https:\/\/(www\.pexels\.com|unsplash\.com)\//.test(r.source));
    assert(
      [
        "https://www.pexels.com/license/",
        "https://unsplash.com/license",
      ].includes(r.license),
    );
    const p = blogCatalog.find((p) => p.id === r.id);
    assert(p);
    for (const l of Object.keys(p.slug)) {
      const c = p.content[l];
      assert(c);
      assert.equal(c.image, r.output);
      assert(
        c.imageAlt &&
          !/illustration|ilustraci[oó]n|generad[ao]|vector/i.test(c.imageAlt),
      );
      if (r.decision === "replace") {
        assert.equal(c.imageAlt, photographs[r.id].alt[l]);
        assert.equal(c.imageCredit, photographs[r.id].credit[l]);
        assert(photographs[r.id].social[l]);
      }
    }
  }
});
test("optimised photographs and G2 social crops match their versioned checksums and dimensions", async () => {
  const manifest = JSON.parse(
    fs.readFileSync("docs/editorial-photography/asset-manifest.json"),
  );
  assert.equal(manifest.length, 146);
  assert.equal(manifest.filter((x) => x.locale).length, 96);
  for (const a of manifest) {
    const buf = fs.readFileSync(a.path);
    assert.equal(sha(buf), a.sha256, a.path);
    const m = await sharp(buf).metadata();
    assert.equal(m.width, a.width);
    assert.equal(m.height, a.height);
    assert(a.bytes < 250000, a.path + " byte budget");
    if (a.locale) {
      assert.equal(m.width, 1200);
      assert.equal(m.height, 630);
      assert.equal(
        a.officialSymbol,
        "public/brand/vpi/VPI_G2_symbol_master.svg",
      );
    } else assert.equal(m.format, "webp");
  }
});
test("all old resources, 50 PDFs, six publication manifests and centre remain byte-identical", () => {
  const files = JSON.parse(
    fs.readFileSync("scripts/editorial-photography/preserved-files.json"),
  );
  assert.equal(Object.keys(files).filter((p) => p.endsWith(".pdf")).length, 50);
  assert.equal(
    Object.keys(files).filter(
      (p) => p.includes("lib/editorial-pilot/") && p.endsWith("release.json"),
    ).length,
    6,
  );
  for (const [path, hash] of Object.entries(files))
    assert.equal(sha(fs.readFileSync(path)), hash, path);
  assert.equal(
    read("lib/tools-centre/registry.ts").publishedTools("es").length,
    26,
  );
  assert.equal(
    read("lib/tools-centre/registry.ts").publishedTools("en").length,
    26,
  );
});
test("branch stays protected and the permanent standard requires genuine photography", () => {
  const config = JSON.parse(fs.readFileSync("vercel.json"));
  assert.equal(
    config.git.deploymentEnabled["codex/editorial-real-photography"],
    false,
  );
  assert.equal(
    read("lib/editorial-pilot/release.ts").isPilotPublished("future-draft"),
    false,
  );
  const standard = fs.readFileSync("docs/VPI_EDITORIAL_STANDARD.md", "utf8");
  assert(standard.includes("fotografías reales"));
  assert(standard.includes("fotografías sintéticas"));
  assert(standard.includes("séptima cohorte"));
});

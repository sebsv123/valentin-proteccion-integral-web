const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  { createHash } = require("node:crypto"),
  read = require("../editorial-heritage/load-catalogue.cjs");
const restorePreviousVisuals = require("../editorial-photography/restore-previous-visuals.cjs");
const sha = (s) => createHash("sha256").update(s).digest("hex");
test("all 53 prior records, their localized content and original dates remain identical", () => {
  const expected = JSON.parse(
    fs.readFileSync("scripts/editorial-pilot/sixth-preserved-catalogue.json"),
  );
  const catalogue = read("lib/blog-catalog.ts").blogCatalog;
  for (const [id, hash] of Object.entries(expected)) {
    const p = catalogue.find((x) => x.id === id);
    assert(p, id);
    assert.equal(sha(JSON.stringify(restorePreviousVisuals(p))), hash, id);
  }
  assert.equal(Object.keys(expected).length, 53);
  const extras = catalogue.filter((p) => !expected[p.id]);
  assert(
    extras.every((p) =>
      /^blog-pilot-(switch|underwriting|nomad|income|parents|business)$/.test(
        p.id,
      ),
    ),
  );
  const tools = read("lib/tools-centre/registry.ts").publishedTools("es");
  assert.equal(tools.length, extras.length ? 26 : 20);
});
test("published assets, five manifests, centre and canonical commercial configuration preserve exact bytes", () => {
  const fixture = JSON.parse(
    fs.readFileSync("scripts/editorial-pilot/sixth-preservation.json"),
  );
  assert(Object.keys(fixture.files).length >= 100);
  for (const [path, hash] of Object.entries(fixture.files))
    assert.equal(sha(fs.readFileSync(path)), hash, path);
});

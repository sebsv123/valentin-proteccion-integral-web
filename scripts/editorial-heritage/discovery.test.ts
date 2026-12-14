import { test } from "node:test";
import assert from "node:assert/strict";
import {
  normalizeEditorialSearch,
  topicsForArticle,
  editorialTopics,
} from "../../lib/blog-discovery.ts";
test("search folds accents, case and whitespace without writing URL state", () => {
  assert.equal(normalizeEditorialSearch("  HIPÓTECA  "), "hipoteca");
  assert.equal(normalizeEditorialSearch("Éducation"), "education");
});
test("multiple topics reflect relevant decisions and retain ES-only entries", () => {
  assert.deepEqual(topicsForArticle("blog-pilot-mortgage"), [
    "life",
    "mortgage",
  ]);
  for (const id of [
    "blog-mortgage-disability-gap-2026",
    "blog-family-protection-18000-2026",
    "blog-european-pet-passport-2026",
  ])
    assert.ok(topicsForArticle(id).length);
  for (const labels of Object.values(editorialTopics))
    assert.equal(labels.length, 2);
});

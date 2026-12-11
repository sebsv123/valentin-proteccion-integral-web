import { test } from "node:test";
import assert from "node:assert/strict";
import { toolsPublicationDate } from "../../lib/tools-centre/release.ts";
import { publishedTools } from "../../lib/tools-centre/registry.ts";
import { readFileSync } from "node:fs";
test("explicit review stays closed; approved release requires exact identity and timestamp", () => {
  const configured = JSON.parse(readFileSync(new URL('../../lib/tools-centre/release.json', import.meta.url), 'utf8'));
  assert.equal(toolsPublicationDate(), configured.status === 'review' ? null : configured.publishedAt);
  assert.equal(toolsPublicationDate({releaseId:'vpi-tools-centre-2026',status:'review',publishedAt:'2026-12-10T00:00:00.000Z'}),null);
  for (const v of [
    {},
    null,
    {
      releaseId: "future",
      status: "published",
      publishedAt: "2026-12-10T00:00:00.000Z",
    },
    {
      releaseId: "vpi-tools-centre-2026",
      status: "published",
      publishedAt: "invalid",
    },
  ])
    assert.equal(toolsPublicationDate(v), null);
  assert.equal(
    toolsPublicationDate({
      releaseId: "vpi-tools-centre-2026",
      status: "published",
      publishedAt: "2026-12-10T00:00:00.000Z",
    }),
    "2026-12-10T00:00:00.000Z",
  );
});
for (const locale of ["es", "en"] as const)
  test(`Published tools include the 14 baseline resources, unique anchors and accessible resources ${locale}`, () => {
    const tools = publishedTools(locale);
    assert.ok(tools.length >= 14);
    assert.equal(new Set(tools.map((t) => t.id)).size, tools.length);
    for (const t of tools) {
      assert.ok(t.href.includes("#"));
      assert.ok(t.name && t.description && t.articleTitle);
      assert.ok(t.pdf.endsWith(`-${locale}.pdf`));
      assert.ok(
        readFileSync(
          `content/editorial-pilot/assets/${t.pdf.split("/").at(-1)}`,
        ).length > 1000,
      );
    }
  });

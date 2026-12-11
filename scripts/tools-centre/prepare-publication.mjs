import { readFileSync, writeFileSync } from "node:fs";
const file = new URL("../../lib/tools-centre/release.json", import.meta.url),
  m = JSON.parse(readFileSync(file));
if (process.argv[2] === "--review") {
  m.status = "review";
  m.publishedAt = null;
} else if (process.argv[2] === "--publish-at") {
  const raw = process.argv[3],
    date = new Date(raw);
  if (
    !Number.isFinite(date.getTime()) ||
    date.toISOString() !== raw ||
    date.getTime() > Date.now()
  )
    throw Error("Use an actual, nonfuture UTC ISO timestamp");
  m.status = "published";
  m.publishedAt = raw;
} else throw Error("Use --review or --publish-at UTC_ISO");
writeFileSync(file, JSON.stringify(m, null, 2) + "\n");

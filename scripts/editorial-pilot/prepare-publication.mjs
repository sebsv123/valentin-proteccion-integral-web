/** Local manifest preparation only. Never merges, deploys or changes Vercel settings. */
import { readFileSync, writeFileSync } from 'node:fs';
import { publicationDate } from '../../lib/editorial-pilot/release.ts';
const file = new URL('../../lib/editorial-pilot/release.json', import.meta.url);
const args = process.argv.slice(2);
if (args.length === 1 && args[0] === '--review') {
  const m = JSON.parse(readFileSync(file));
  m.status = 'review';
  m.publishedAt = null;
  writeFileSync(file, JSON.stringify(m, null, 2) + '\n');
  console.log(
    'Review protection restored locally. Rebuild before serving; nothing deployed.',
  );
} else if (args.length === 2 && args[0] === '--publish-at') {
  const date = args[1];
  const m = JSON.parse(readFileSync(file));
  m.status = 'published';
  m.publishedAt = date;
  if (!publicationDate(m) || Date.parse(date) > Date.now())
    throw new Error(
      'Use the actual publication timestamp in canonical UTC ISO format, not a future or provisional date.',
    );
  writeFileSync(file, JSON.stringify(m, null, 2) + '\n');
  console.log(
    'Publication manifest prepared locally. Commit, CI and explicitly authorised merge/deployment are separate actions.',
  );
} else
  throw new Error(
    'After final approval: --publish-at ACTUAL_UTC_ISO; rollback: --review. No deployment is performed.',
  );

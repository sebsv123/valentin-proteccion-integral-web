/** Explicit fourth-batch manifest only. Never merges, deploys or edits the first batch. */
import { readFileSync, writeFileSync } from 'node:fs';
import { fourthPublicationDate } from '../../lib/editorial-pilot/release.ts';
const file = new URL(
    '../../lib/editorial-pilot/fourth-release.json',
    import.meta.url,
  ),
  args = process.argv.slice(2),
  manifest = JSON.parse(readFileSync(file));
if (args.length === 1 && args[0] === '--review') {
  manifest.status = 'review';
  manifest.publishedAt = null;
} else if (args.length === 2 && args[0] === '--publish-at') {
  manifest.status = 'published';
  manifest.publishedAt = args[1];
  if (!fourthPublicationDate(manifest) || Date.parse(args[1]) > Date.now())
    throw Error(
      'Use an actual canonical UTC timestamp after final approval, never a future date.',
    );
} else
  throw Error(
    'After explicit approval: --publish-at ACTUAL_UTC_ISO; rollback this batch only: --review.',
  );
writeFileSync(file, JSON.stringify(manifest, null, 2) + '\n');
console.log(
  'Fourth-batch manifest prepared locally only. All three earlier manifests untouched. Rebuild and authorised publication are separate steps.',
);

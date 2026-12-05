import {
  releaseAssetNames,
  isReleasedAsset,
} from '@/lib/editorial-pilot/release';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pilotPreviewEnabled } from '@/lib/editorial-pilot/preview';
export const dynamic = 'force-dynamic';
const draftAssets = ['senior', 'property', 'corporate'].flatMap((id) => [
  `${id}-hero.webp`,
  ...['es', 'en'].flatMap((locale) => [
    `${id}-${locale}-social.jpg`,
    `${id}-${locale}.pdf`,
  ]),
]);
const allowed = new Set([...releaseAssetNames, ...draftAssets]);
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  if ((!pilotPreviewEnabled() && !isReleasedAsset(name)) || !allowed.has(name))
    return new Response(null, {
      status: 404,
      headers: { 'X-Robots-Tag': 'noindex, nofollow' },
    });
  const file = await readFile(
    join(process.cwd(), 'content/editorial-pilot/assets', name),
  );
  return new Response(new Uint8Array(file), {
    headers: {
      'Content-Type': name.endsWith('.pdf')
        ? 'application/pdf'
        : name.endsWith('.webp')
          ? 'image/webp'
          : 'image/jpeg',
      'Content-Disposition': `inline; filename="${name}"`,
      'Cache-Control': 'no-store',
      ...(!isReleasedAsset(name) || name.endsWith('.pdf')
        ? { 'X-Robots-Tag': 'noindex, nofollow' }
        : {}),
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

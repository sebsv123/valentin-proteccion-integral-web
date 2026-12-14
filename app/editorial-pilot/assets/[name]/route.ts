import {
  releaseAssetNames,
  batchAssetNames,
  thirdAssetNames,
  fourthAssetNames,
  fifthAssetNames,
  sixthAssetNames,
  isReleasedAsset,
} from '@/lib/editorial-pilot/release';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pilotPreviewEnabled } from '@/lib/editorial-pilot/preview';
export const dynamic = 'force-dynamic';
const allowed = new Set([
  ...releaseAssetNames,
  ...batchAssetNames,
  ...thirdAssetNames,
  ...fourthAssetNames,
  ...fifthAssetNames,
  ...sixthAssetNames,
]);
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

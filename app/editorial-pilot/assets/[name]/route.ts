import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pilotPreviewEnabled } from '@/lib/editorial-pilot/preview';
export const dynamic = 'force-dynamic';
const allowed = new Set([
  'insurance-hero.webp',
  'study-hero.webp',
  ...['insurance', 'study'].flatMap((id) =>
    ['es', 'en'].flatMap((locale) => [
      `${id}-${locale}-social.jpg`,
      `${id}-${locale}.pdf`,
    ]),
  ),
]);
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  if (!pilotPreviewEnabled() || !allowed.has(name))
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
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

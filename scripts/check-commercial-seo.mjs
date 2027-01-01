// Run against a local production build or a preview URL.
import assert from 'node:assert/strict';
const host = process.argv[2] || 'http://127.0.0.1:3000';
const origin = 'https://valentinproteccionintegral.com';
const get = async path => {
  const response = await fetch(host + path, { redirect: 'error' });
  assert.equal(response.status, 200, path);
  return response.text();
};
const xml = await get('/sitemap.xml');
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert.equal(paths.length, new Set(paths).size);
assert(paths.includes('/empresas/recursos'));
const pages = new Map();
for (const path of paths.filter(p => !p.includes('/blog/'))) {
  const html = await get(path);
  const links = [...html.matchAll(/<link [^>]+>/g)].map(m => m[0]);
  assert(links.some(l => l.includes('rel="canonical"') && l.includes('href="' + origin + (path === '/' ? '' : path) + '"')), path);
  assert(!html.includes('href="/seguros/accidentes"'), path);
  for (const tag of ['og:title','og:description','og:image','og:image:height','og:image:width','og:image:alt','og:url','twitter:card','twitter:image']) {
    assert(html.includes('"' + tag + '" content="'), path + ' ' + tag);
  }
  assert(html.includes('property="og:url" content="' + origin + (path === '/' ? '' : path) + '"'), path);
  pages.set(path, links.filter(l => /hreflang=/i.test(l)).sort());
  const record = xml.split('<url>').find(row => row.includes('<loc>' + origin + (path === '/' ? '' : path) + '</loc>'));
  const alternates = tags => tags.map(tag => [
    tag.match(/hreflang="([^"]+)"/i)[1],
    tag.match(/href="([^"]+)"/)[1],
  ]).sort();
  assert.deepEqual(alternates(record.match(/<xhtml:link[^>]+>/g) ?? []), alternates(pages.get(path)), path);
  if (path.endsWith('/india')) {
    assert(html.includes('property="og:image:width" content="5641"'));
    assert(html.includes('property="og:image:height" content="3761"'));
  }
}
for (const [path, links] of pages) {
  for (const link of links) {
    const target = new URL(link.match(/href="([^"]+)"/)[1]).pathname;
    assert.deepEqual(pages.get(target), links, path + ' → ' + target);
  }
}
console.log(pages.size, 'commercial and index pages checked');

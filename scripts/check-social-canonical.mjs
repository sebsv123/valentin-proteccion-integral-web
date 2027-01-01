import assert from 'node:assert/strict';
const host = process.argv[2] || 'http://127.0.0.1:3000';
const origin = 'https://valentinproteccionintegral.com';
async function read(path) {
  const response = await fetch(host + path, { redirect: 'error' });
  assert.equal(response.status, 200, path);
  return response.text();
}
const xml = await read('/sitemap.xml');
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert(urls.length > 0 && urls.length === new Set(urls).size);
async function check(url, suffix = '') {
  const path = new URL(url).pathname;
  const html = await read(path + suffix);
  const values = (selector, attr) => [...html.matchAll(/<(?:meta|link) [^>]+>/g)]
    .filter(([tag]) => tag.includes(selector))
    .map(([tag]) => tag.match(new RegExp(attr + '="([^"]*)"'))?.[1]);
  assert.equal(new URL(url).origin, origin);
  assert.deepEqual(values('rel="canonical"', 'href'), [url], path);
  assert.deepEqual(values('property="og:url"', 'content'), [url], path);
}
for (const url of urls) await check(url);
for (const url of urls.filter(u => u.includes('/blog/')).slice(0, 3)) {
  await check(url, '?partner=blueprint&utm_source=test');
}
console.log(urls.length, 'canonical and social URLs verified');

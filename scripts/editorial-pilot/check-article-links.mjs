import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pilotPath, pilotRegistry } from '../../lib/editorial-pilot/registry.ts';
import { isPilotPublished } from '../../lib/editorial-pilot/release.ts';

const fifthSections = {
  mortgage: 'comparar', return: 'poliza', job: 'opciones',
  international: 'modalidades', single: 'conceptos', landlord: 'intereses',
};
const articles = Object.assign({}, ...['', 'third-', 'fourth-', 'fifth-', 'sixth-'].map(prefix =>
  JSON.parse(readFileSync('lib/editorial-pilot/' + prefix + 'articles.json', 'utf8')).articles));

const decode = text => text.replaceAll('&amp;', '&').replaceAll('&#x27;', "'")
  .replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>');

export async function checkArticleLinks(base) {
  let count = 0;
  for (const id of Object.keys(pilotRegistry).filter(isPilotPublished)) {
    for (const locale of ['es', 'en']) {
      const path = pilotPath(id, locale);
      const response = await fetch(base + path, {redirect:'manual'});
      assert.equal(response.status, 200, path);
      const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
      const article = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1];
      assert(article, path);
      const links = [...article.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)].map(m => decode(m[1]));
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
      for (const href of links.filter(value => value.startsWith('#'))) {
        assert.equal(ids.filter(value => value === href.slice(1)).length, 1, path + href);
      }
      const copy = articles[id][locale];
      const section = fifthSections[id];
      const scope = section ? article.split('id="' + section + '"')[1]?.split('</section>')[0] : article;
      assert(scope, path);
      const tables = [...scope.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/g)].map(m =>
        [...m[1].matchAll(/<t[hd]\b[^>]*>(.*?)<\/t[hd]>/gs)].map(cell => decode(cell[1])));
      const expected = [copy.tableHeaders, ...copy.tableRows].flat();
      assert.equal(tables.filter(cells => JSON.stringify(cells) === JSON.stringify(expected)).length, 1, path + ' table');
      assert(links.some(link => link.startsWith('https://wa.me/') || ['/extranjeros','/en/foreigners','/contacto','/en/contact'].includes(link)), path + ' contact');
      if (section) {
        assert(links.includes('#fifth-tool'), path);
        assert.equal(article.match(/data-fifth-contact/g)?.length, 1, path);
        const block = article.split('data-fifth-contact')[1].split('</section>')[0];
        assert.match(block, /https:\/\/wa\.me\/34603448765\?text=/);
        const contact = ['landlord','mortgage','single'].includes(id);
        const destination = locale === 'en' ? (contact ? '/en/contact' : '/en/insurance/health')
          : (contact ? '/contacto' : '/seguros/salud');
        assert(block.includes('href="' + destination + '"'), path + ' destination');
      }
      count++;
    }
  }
  console.log('PASS published article anchors, tables, contacts and destinations', count);
}

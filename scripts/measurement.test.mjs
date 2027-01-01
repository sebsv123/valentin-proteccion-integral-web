import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyticsAllowed, marketingAllowed, choice, readChoice } from '../lib/consent.ts';
import { setPublishedEntries, intakeDestination, acquisition, clearAcquisition, connectGoogle, leadContext, measurementId, sendHit } from '../lib/measurement.ts';
import { submitLead } from '../lib/submit-lead.ts';
import { trackEvent, trackHealthProposal } from '../lib/analytics.ts';
import { trackForeignersPartner } from '../lib/extranjeros/foreigners-partner-analytics.ts';

import read from './editorial-heritage/load-catalogue.cjs';
import fs from 'node:fs';

const inventory = () => read('lib/editorial-inventory.ts').editorialInventory();
const published = inventory();
const site = 'https://valentinproteccionintegral.com';
let store, frame, scripts, pixels, posts;
function consent(s) { store.set('cookie-consent', s); }
const hits = () => (frame.contentWindow.dataLayer || []).filter(args => args[0] === 'event');
const names = () => hits().map(args => args[1]);
function response(code = 200, body = {success:true}) {
  globalThis.fetch = async (url, init) => {
    assert.equal(url,'/api/leads');
    posts.push(JSON.parse(init.body));
    return Response.json(body,{status:code});
  };
}
beforeEach(() => {
  store = new Map(); scripts = []; pixels = []; posts = [];
  const storage = { getItem:k=>store.get(k), setItem:(k,v)=>store.set(k,v), removeItem:k=>store.delete(k) };
  globalThis.window = {
    localStorage: storage, sessionStorage: storage, dataLayer: [],
    location: new URL(site + '/en/blog/sample?utm_source=source&utm_medium=email&utm_campaign=winter&extra=PRIVATE#secret'),
    fbq:(...args)=>pixels.push(args),
  };
  globalThis.document = {referrer:'https://example.org/referrer?token=PRIVATE'};
  frame = {contentWindow:{},contentDocument:{
    location:{pathname:'/vpi-measurement.html'}, getElementById:id=>scripts.find(s=>s.id===id),
    createElement:()=>({}), head:{appendChild:s=>scripts.push(s)},
  }};
  clearAcquisition();
  setPublishedEntries(published);
  response();
});

for (const [a,m] of [[false,false],[false,true],[true,false],[true,true]]) {
  test('independent permissions '+a+'/'+m,async()=>{
    consent(choice(a,m));
    assert.equal(analyticsAllowed(),a);assert.equal(marketingAllowed(),m);
    connectGoogle(frame); sendHit('page_view');
    await submitLead('salud',{name:'PRIVATE'});
    assert.equal(scripts.length,Number(a));assert.equal(pixels.length,Number(m));
    assert.deepEqual(names(),a?['page_view','generate_lead']:[]);
    assert.equal(!!posts[0].metadata.entrada_web,a);
    assert.doesNotMatch(JSON.stringify(hits()),/PRIVATE|secret/);
  });
}
for (const v of [undefined,'accepted','unknown']) test('no implicit acceptance '+v,()=>{
  consent(v); assert.equal(readChoice(),null);
  connectGoogle(frame);trackEvent('editorial_tool_start');assert.deepEqual(window.dataLayer,[]);
  assert.equal(scripts.length,0);
});
test('failed and malformed responses never count',async()=>{
  consent('both');connectGoogle(frame);
  response(502,{success:false});assert.equal((await submitLead('demo',{})).ok,false);
  response(200,{success:'true'});await assert.rejects(submitLead('demo',{}));
  assert.equal(posts.length,2);assert.deepEqual(names(),[]);assert.deepEqual(pixels,[]);
});
test('one event per confirmed request, never from thanks or storage',async()=>{
  consent('both');connectGoogle(frame);
  for(const name of ['alquileres-extranjeros','dental','salud','asesoria-gratuita']){
    const result=await submitLead(name,{});
    assert.equal((await result.json()).success,true);
  }
  assert.deepEqual(names(),Array(4).fill('generate_lead'));
  assert.equal(pixels.length,4);
  const thanks=readFileSync('app/gracias/GraciasClientPage.tsx','utf8');
  assert.doesNotMatch(thanks,/generate_lead|confirmedLead|trackLeadFormSubmit|sessionStorage|submitLead/);
});
test('single load, no auto page view, SPA paths and queue',()=>{
  consent('analytics');sendHit('page_view');connectGoogle(frame);connectGoogle(frame);
  sendHit('page_view');window.location=new URL(site+'/contacto');sendHit('page_view');
  assert.equal(scripts.length,1);assert.ok(scripts[0].src.endsWith(measurementId));
  assert.equal(frame.contentWindow.dataLayer.find(c=>c[0]==='config')[2].send_page_view,false);
  assert.deepEqual(names(),['page_view','page_view']);
  const context = frame.contentWindow.dataLayer.filter(args=>args[0]==='set');
  assert.deepEqual(context.map(args=>args[1].page_location),[site+'/en/blog/sample',site+'/contacto']);
  assert.equal(hits()[0][2].campaign_source,'source');
  assert.equal(hits()[1][2].page_referrer,site+'/en/blog/sample');
  assert.equal(hits()[0][2].page_referrer,'https://example.org');
});
test('origin is retained, partner routing survives without arbitrary URL parameters',async()=>{
  consent('analytics');acquisition();
  window.location=new URL(site+'/contacto?partner=gottalovespain&utm_source=second&email=PRIVATE');
  await submitLead('salud',{metadata:{company:'Example'},pageUrl:window.location.href});
  const p=posts[0];assert.equal(p.pageUrl,site+'/contacto?partner=gottalovespain');
  assert.equal(p.metadata.idioma_entrada,'en');assert.equal(p.metadata.company,'Example');
  assert.equal(p.utm.utm_source,'source');assert.doesNotMatch(JSON.stringify(p),/PRIVATE/);
  consent('rejected');clearAcquisition();
  assert.equal(leadContext().pageUrl,p.pageUrl);assert.deepEqual(acquisition(),{});
  assert.equal(store.has('vpi.acquisition.v1'),false);
});
test('no URL payloads, free text, medical answers or telephone numbers',()=>{
  consent('analytics');connectGoogle(frame);
  trackEvent('editorial_tool_complete',{article_id:'example',language:'es',message:'PRIVATE',answer:'PRIVATE',location:'123456789',page_location:'PRIVATE',contact:'PRIVATE'});
  assert.deepEqual(window.dataLayer,[{event:'editorial_tool_complete',article_id:'example',language:'es'}]);
  assert.doesNotMatch(JSON.stringify(hits()),/PRIVATE|123456789/);
});
test('revocation blocks pending and future hits',()=>{
  consent('analytics');sendHit('page_view');consent('rejected');clearAcquisition();
  connectGoogle(frame);sendHit('page_view');assert.equal(scripts.length,0);
  consent('analytics');connectGoogle(frame);assert.deepEqual(names(),[]);
});
test('blocked storage does not prevent delivery',async()=>{
  Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}});
  Object.defineProperty(window,'sessionStorage',{get(){throw Error('disabled')}});
  connectGoogle(frame);await submitLead('salud',{});assert.equal(posts.length,1);
  assert.deepEqual(names(),[]);assert.deepEqual(pixels,[]);
});
test('no gtag global required for the foreigners funnel',()=>{
  consent('analytics');connectGoogle(frame);
  trackForeignersPartner({action:'cta_click',label:'hero_quote'});
  trackForeignersPartner({action:'section_view',section:'start'});
  assert.deepEqual(names(),['foreigners_particular_cta_click','foreigners_section_view']);
});
test('intermediate breadcrumb links to Empresas',()=>{
  assert.match(readFileSync('app/empresas/ciberseguridad/page.tsx','utf8'),/position: 2, name: 'Empresas y Autónomos', item: .*\/empresas/);
});

test('Ads destinations only for consented WhatsApp clicks, without link data', async () => {
  const { connectMarketing, marketingClick } = await import('../lib/marketing.ts');
  consent('analytics');
  connectMarketing(frame);
  marketingClick();
  assert.equal(scripts.length, 0);
  consent('marketing');
  connectMarketing(frame, '123456');
  assert.equal(scripts.length, 2);
  assert.deepEqual(names(), []);
  marketingClick();
  for (const command of frame.contentWindow.dataLayer.filter(args=>args[0]==='config'||args[0]==='event')) {
    assert.equal(command[2].page_location,site+'/en/blog/sample');
    assert.equal(command[2].page_referrer,'');
    assert.doesNotMatch(JSON.stringify(command),/PRIVATE|secret|utm_/);
  }
  assert.deepEqual(hits().map(hit=>({send_to:hit[2].send_to})), [
    {send_to:'AW-8075017174/7527054876'},
    {send_to:'AW-18002759587/aNErCPamu6gcEKOfsYhD'},
  ]);
  consent('rejected');
  marketingClick();
  assert.equal(hits().length, 2);
});

test('only published guides supply editorial identifiers in both languages', async () => {
  const {default: read} = await import('./editorial-heritage/load-catalogue.cjs');
  const catalogue = read('lib/blog-catalog.ts').blogCatalog;
  const entries = Object.fromEntries(inventory());
  const published = {};
  for (const item of catalogue) {
    for (const locale of ['es','en']) {
      if (!item.slug[locale]) continue;
      const path = (locale === 'en' ? '/en' : '') + '/blog/' + item.slug[locale];
      published[path] = item.id.replace(/^blog-(pilot-)?/, '');
    }
  }
  assert.deepEqual(entries, published);
  assert.equal(new Set(Object.values(entries)).size, catalogue.length);
  consent('analytics');
  for (const [path,id] of Object.entries(entries)) {
    clearAcquisition();
    frame = {...frame, contentWindow:{}};
    scripts = [];
    window.location = new URL(site+path+'?customer=PRIVATE');
    connectGoogle(frame);
    sendHit('page_view');
    assert.equal(hits()[0][2].article_id,id);
    assert.equal(hits()[0][2].origin_article,id);
    assert.doesNotMatch(JSON.stringify(hits()), /PRIVATE/);
  }
});
test('study click, external intake and confirmed delivery remain separate', async () => {
  consent('analytics');
  window.location = new URL(site+'/blog/que-estudiar-en-espana-extranjeros?name=PRIVATE');
  connectGoogle(frame);
  sendHit('page_view');
  trackEvent('editorial_study_insurance_click',{article_id:'study',placement:'budget',answer:'PRIVATE'});
  window.location = new URL(site+'/visados/seguro-medico/estudios');
  sendHit('page_view');
  sendHit('intake_click',{placement:'student_quote'});
  sendHit('whatsapp_click',{placement:'student_whatsapp'});
  assert.deepEqual(names(),['page_view','editorial_study_insurance_click','page_view','intake_click','whatsapp_click']);
  assert.equal(hits()[1][2].placement,'budget');
  assert.equal(hits()[3][2].article_id,undefined);
  assert.equal(hits()[3][2].placement,'student_quote');
  response(502,{success:false});await submitLead('salud',{});
  response();await submitLead('salud',{});
  assert.equal(names().filter(n=>n==='generate_lead').length,1);
  assert.ok(hits().every(h=>h[2].origin_article==='study'));
  assert.doesNotMatch(JSON.stringify(hits()),/PRIVATE/);
});
test('later article views do not become the entry article and callers cannot forge it',()=>{
  consent('analytics');connectGoogle(frame);
  window.location=new URL(site+'/blog/unknown');
  sendHit('page_view',{origin_article:'forged'});
  window.location=new URL(site+'/en/blog/studying-spain-from-latin-america');
  sendHit('page_view');
  assert.equal(hits()[1][2].article_id,'latam');
  assert.ok(hits().every(h=>!('origin_article' in h[2])));
  consent('rejected'); clearAcquisition();
  trackEvent('editorial_study_insurance_click',{placement:'intro'});
  assert.equal(hits().length,2);
  assert.equal(store.has('vpi.acquisition.v1'),false);
});
test('study metadata matches the catalogue and its original page title is protected',()=>{
  for (const [name,id] of [['','study'],['fourth-','latam']]) {
    const readJSON = file => JSON.parse(readFileSync('lib/editorial-pilot/'+name+file+'.json','utf8'));
    const articles = readJSON('articles').articles[id];
    const cards = readJSON('catalog-content')[id];
    for(const locale of ['es','en']) {
      assert.equal(articles[locale].metaTitle,cards[locale].metaTitle);
      assert.equal(articles[locale].metaDescription,cards[locale].metaDescription);
    }
    if(id==='study') assert.equal(articles.es.metaTitle,'Qué estudiar en España siendo extranjero en 2027 | VPI');
    else assert.match(articles.es.metaDescription,/planificador mensual/);
  }
});

for (const mode of ['blocked', 'quota']) {
  for (const home of [true, false]) {
    test(`first consented entry survives ${mode} storage from ${home ? 'home' : 'guide'} until withdrawal`, () => {
      const fail = () => { throw new DOMException(mode, mode === 'blocked' ? 'SecurityError' : 'QuotaExceededError'); };
      if (mode === 'blocked') Object.defineProperty(window, 'sessionStorage', { get: fail });
      else window.sessionStorage = { ...window.sessionStorage, setItem: fail };
      consent('analytics');
      connectGoogle(frame);
      const guide = '/blog/que-estudiar-en-espana-extranjeros';
      const paths = [...(home ? ['/'] : []), guide, '/visados/seguro-medico/estudios'];
      for (const path of paths) {
        window.location = new URL(site + path);
        sendHit('page_view');
        assert.equal(acquisition().entry, paths[0]);
        assert.equal(hits().at(-1)[2].origin_article, home ? undefined : 'study');
      }
      consent('rejected');
      clearAcquisition();
      assert.deepEqual(acquisition(), {});
      consent('analytics');
      assert.equal(acquisition().entry, paths.at(-1));
    });
  }
}

test('published paths follow independent fourth and sixth rollbacks', (t) => {
  const original = fs.readFileSync;
  let withdrawn;
  t.mock.method(fs, 'readFileSync', (file, ...args) => {
    const data = original(file, ...args);
    if (!withdrawn || !String(file).endsWith('/' + withdrawn + '-release.json')) return data;
    return JSON.stringify({...JSON.parse(data), status: 'draft'});
  });
  const all = new Map(inventory());
  assert.equal(all.size, 113);
  for (const [batch, size] of [['fourth',103], ['sixth',101]]) {
    const {articles} = JSON.parse(original('lib/editorial-pilot/' + batch + '-release.json', 'utf8'));
    withdrawn = batch;
    const map = new Map(inventory());
    assert.equal(map.size, size);
    assert.deepEqual(map, new Map([...all].filter(([,id]) => !articles.includes(id))));
  }
});

test('intake destinations mirror routing with one validated public partner', () => {
  for (const [path, direct] of [['/start','forms_es'], ['/start/estudios','forms_es'], ['/en/start','forms_en'], ['/en/start/studies','forms_en']]) {
    for (const [query, expected] of [['',direct], ['partner=blueprint','blueprint'], ['partner=gottalovespain','internal_contact'],
      ['partner=PRIVATE',direct], ['partner=blueprint&partner=gottalovespain',direct]]) {
      assert.equal(intakeDestination(new URL(site + path + '?' + query + '&name=PRIVATE')), expected);
    }
  }
  for (const url of [site + '/start/studies', site + '/en/start/estudios', site + '/start/constructor', 'https://example.org/start']) {
    assert.equal(intakeDestination(new URL(url)), undefined);
  }
});

test('localized route payloads preserve all bilingual pairs and exclude foreign-only articles', () => {
  const {routesForLocale} = read('lib/editorial-inventory.ts');
  const es = new Map(routesForLocale('es'));
  const en = new Map(routesForLocale('en'));
  assert.deepEqual(new Map([...es, ...en]), new Map(published));
  for (const [path, id] of published) {
    const local = path.startsWith('/en/') ? en : es;
    const foreign = local === en ? es : en;
    assert.equal(local.get(path), id);
    const translated = published.some(([other, key]) => other !== path && key === id);
    assert.equal(foreign.has(path), translated);
  }
});

for (const [language, path] of [['es','/empresas/salud'], ['en','/en/business/health-insurance']]) {
  for (const [analytics, marketing] of [[false,false], [true,false], [false,true], [true,true]]) {
    test(`business health ${language}: funnel, one delivery and consent ${analytics}/${marketing}`, async () => {
      consent(choice(analytics, marketing));
      connectGoogle(frame);
      const [guide, article] = published.find(([url]) => url.startsWith(language === 'es' ? '/blog/' : '/en/blog/'));
      window.location = new URL(site + guide);
      acquisition();
      const partner = language === 'es' ? 'blueprint' : 'gottalovespain';
      window.location = new URL(site + path + '?partner=' + partner + '&email=PRIVATE');
      assert.equal(trackHealthProposal('started'), analytics);
      trackHealthProposal('validation');
      response(200, { ok: true });
      await assert.rejects(submitLead('salud-empresas', { message: 'PRIVATE' }));
      trackHealthProposal('delivery');
      assert.equal(pixels.length, 0);
      assert.equal(names().includes('generate_lead'), false);
      response();
      await submitLead('salud-empresas', { phone: '+12025550142', message: 'PRIVATE' });
      trackHealthProposal('submitted');
      assert.deepEqual(names(), analytics ? ['b2b_proposal_started', 'b2b_proposal_error',
        'b2b_proposal_error', 'generate_lead', 'b2b_proposal_submitted'] : []);
      assert.equal(pixels.length, Number(marketing));
      if (analytics) {
        assert.deepEqual(hits().filter(hit => hit[1] === 'b2b_proposal_error').map(hit => hit[2].action),
          ['validation', 'delivery']);
      }
      for (const [, , data] of hits()) {
        assert.equal(data.language, language);
        assert.equal(data.partner, partner);
        assert.equal(data.product_slug, 'salud-empresas');
        assert.equal(data.origin_article, article);
      }
      assert.doesNotMatch(JSON.stringify([hits(), pixels, window.dataLayer]), /PRIVATE|12025550142/);
      assert.equal(posts.at(-1).pageUrl, site + path + '?partner=' + partner);
    });
  }
}

test('business health context rejects ambiguous partners and unrelated routes', () => {
  consent('analytics');
  connectGoogle(frame);
  assert.equal(trackHealthProposal('started'), false);
  for (const query of ['partner=PRIVATE', 'partner=blueprint&partner=gottalovespain', '']) {
    window.location = new URL(site + '/empresas/salud?' + query);
    assert.equal(trackHealthProposal('started'), true);
    assert.equal(hits().at(-1)[2].partner, undefined);
  }
});

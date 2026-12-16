import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.VPI_QA_PLAYWRIGHT || 'playwright');
const base = 'http://127.0.0.1:3186', baseline = 'http://127.0.0.1:3187';
const output = 'docs/gottalovespain/screenshots';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({...(process.env.VPI_QA_CHROME ? {executablePath:process.env.VPI_QA_CHROME} : {}),headless:true});
const report = { pages: [], unchanged: [], externalSubmissions: false };
const metadata = page => page.locator('head').evaluate(head => [...head.querySelectorAll('title,meta,link[rel="canonical"],link[rel="alternate"]')].map(e=>e.outerHTML).filter(s=>!s.includes('next-size-adjust')));
try {
 for (const [device, viewport] of [['desktop',{width:1440,height:1000}],['mobile',{width:390,height:844}]]) {
  const context = await browser.newContext({ viewport, reducedMotion:'reduce' });
  await context.route('**/*', route => {
   const req=route.request();
   return [base,baseline].some(origin=>req.url().startsWith(origin)) && ['GET','HEAD'].includes(req.method()) ? route.continue() : route.abort();
  });
  for (const [locale,path] of [['en','/en/foreigners'],['es','/extranjeros']]) {
   let ordinarySEO;
   for (const input of ['', 'blueprint','gottalovespain','unknown']) {
    const partner = input === 'unknown' ? '' : input;
    const name=input||'general', target=path+(input?'?partner='+input:'');
    const page=await context.newPage(); const errors=[];
    page.on('pageerror', e=>errors.push(e.message));
    assert.equal((await page.goto(base+target,{waitUntil:'networkidle'})).status(),200);
    await page.evaluate(()=>document.fonts.ready);
    const reject=page.getByRole('button',{name:/reject|rechazar|only necessary|solo necesarias/i}).first();
    if(await reject.isVisible())await reject.click();
    await page.waitForTimeout(300);
    const seo=await metadata(page);
    if(!partner) ordinarySEO=seo; else assert.deepEqual(seo,ordinarySEO,'unchanged metadata');
    assert.equal(await page.locator('[data-referral-partner]').count(), partner?1:0);
    if(device==='mobile'){
     await page.getByRole('button',{name:locale==='en'?'Open menu':'Abrir menú',exact:true}).click();
     const dialog=page.getByRole('dialog');assert(await dialog.isVisible());
     if(partner==='gottalovespain'){
      assert.equal(await dialog.locator('a[href^="tel:"]').count(),0);
      const links=await dialog.locator('a[href^="https://wa.me/"]').evaluateAll(items=>items.map(a=>a.href));
      assert(links.length);for(const h of links)assert.match(new URL(h).searchParams.get('text'),/gottaloveSpain/);
     }
     await dialog.getByRole('button',{name:locale==='en'?'Close menu':'Cerrar menú',exact:true}).click();
    }
    const hrefs=await page.locator('a[href]').evaluateAll(items=>items.map(a=>a.getAttribute('href')));
    const journey=hrefs.filter(h=>/^\/(?:en\/)?(?:foreigners|extranjeros|visa-health-insurance|visados\/seguro-medico|start)(?:[/?#]|$)/.test(h));
    for(const href of journey)assert.equal(new URL(href,base).searchParams.get('partner'),partner||null,href);
    const language=hrefs.find(h=>h.startsWith(locale==='en'?'/extranjeros':'/en/foreigners'));
    assert(language,'language link');
    const whatsapp=hrefs.filter(h=>h.startsWith('https://wa.me/'));
    for(const href of whatsapp)assert.equal(new URL(href).pathname,'/34603448765');
    // Every request link for gottaloveSpain must carry an actual message, not just a page query.
    const attributed=whatsapp.filter(h=>decodeURIComponent(h).includes(partner==='blueprint'?'Blueprint Spain':'gottaloveSpain'));
    if(partner)assert(attributed.length>=3, 'attributed personal WhatsApp links');
    const email=hrefs.filter(h=>h.startsWith('mailto:')&&h.includes('body='));
    if(partner)assert(email.some(h=>decodeURIComponent(h).includes(partner==='blueprint'?'Blueprint Spain':'gottaloveSpain')));
    if(partner==='gottalovespain'){
     assert.equal(attributed.length,whatsapp.length,'every WhatsApp destination is attributed');
     assert(hrefs.filter(h=>h.startsWith('mailto:')).every(h=>new URL(h).searchParams.get('body')?.includes('gottaloveSpain')));
     assert(!hrefs.some(h=>h.startsWith('tel:')));
     await page.evaluate(()=>{window.__reviewOpened=[];window.open=(url)=>{window.__reviewOpened.push(String(url));return null;};});
     const sticky=page.locator(`a[aria-label="${locale === 'en' ? 'Contact us on WhatsApp' : 'Contactar por WhatsApp'}"]`);
     let clicked=false;
     for(const link of await sticky.all())if(await link.isVisible()){await link.click();clicked=true;break;}
     assert(clicked,'visible floating WhatsApp');
     await page.waitForFunction(()=>window.__reviewOpened.length>0);
     const destination=await page.evaluate(()=>window.__reviewOpened.at(-1));
     assert.match(new URL(destination).searchParams.get('text'),/gottaloveSpain/);
    }
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow');
    if(partner){const logo=page.locator(`[data-referral-partner] img`);assert.equal(await logo.getAttribute('alt'),partner==='blueprint'?'Blueprint Spain':'gottaloveSpain');assert(await logo.evaluate(img=>img.complete&&img.naturalWidth>0));}
    await page.screenshot({path:`${output}/${device}-${locale}-${name}-top.png`,animations:'disabled'});
    const main=await page.locator('main').evaluate(el=>({text:el.innerText,links:[...el.querySelectorAll('a')].map(a=>a.getAttribute('href'))}));
    if(partner!=='gottalovespain'){
     const before=await context.newPage(); assert.equal((await before.goto(baseline+target,{waitUntil:'networkidle'})).status(),200);
     await before.evaluate(()=>document.fonts.ready);
     const dismiss=before.getByRole('button',{name:/reject|rechazar|only necessary|solo necesarias/i}).first();if(await dismiss.isVisible())await dismiss.click();
     assert.deepEqual(await metadata(before),seo,'baseline metadata');
     assert.deepEqual(await before.locator('main').evaluate(el=>({text:el.innerText,links:[...el.querySelectorAll('a')].map(a=>a.getAttribute('href'))})),main,'baseline content and links');
     await before.screenshot({path:`${output}/baseline-${device}-${locale}-${name}-top.png`,animations:'disabled'});
     report.unchanged.push({device,locale,partner:name,content:true,links:true,metadata:true});await before.close();
    }
    await page.goto(base+language,{waitUntil:'networkidle'});assert.equal(new URL(page.url()).searchParams.get('partner'),partner||null);
    assert.equal(await page.locator('[data-referral-partner]').count(),partner?1:0);
    report.pages.push({device,locale,partner:name,seo:true,journeyLinks:journey.length,whatsapp:whatsapp.length,attributedWhatsApp:attributed.length,language:true,errors});
    assert.deepEqual(errors,[]);await page.close();
   }
  }
  await context.close();
 }
} finally { await browser.close(); await writeFile('docs/gottalovespain/browser-results.json',JSON.stringify(report,null,2)+'\n'); }
console.log(JSON.stringify({pages:report.pages.length,baselineComparisons:report.unchanged.length}));

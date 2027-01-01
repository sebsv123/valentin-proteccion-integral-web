import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { mailHarness } from './gottalovespain-mail-harness.ts';
const require=createRequire(import.meta.url);
const { chromium }=require(process.env.VPI_QA_PLAYWRIGHT||'playwright');
const base=process.env.VPI_QA_BASE||'http://127.0.0.1:3186';
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base),'mail capture only runs against loopback');
const browser=await chromium.launch({...(process.env.VPI_QA_CHROME?{executablePath:process.env.VPI_QA_CHROME}:{}),headless:true});
const results=[];
try{
 for(const [device,viewport] of [['desktop',{width:1440,height:1000}],['mobile',{width:390,height:844}]])for(const [locale,landing,contact] of [['es','/extranjeros','/contacto'],['en','/en/foreigners','/en/contact']])for(const partner of ['','blueprint','gottalovespain','unknown','gottalovespain&partner=blueprint']){
  const context=await browser.newContext({viewport,reducedMotion:'reduce'});const harness=mailHarness();
  await context.route('**/*',route=>route.request().url().startsWith(base)&&['GET','HEAD'].includes(route.request().method())?route.continue():route.abort());
  const page=await context.newPage();
  await page.route('**/api/leads',async route=>{
   const request=route.request();
   const response=await harness.POST(new Request(request.url(),{method:'POST',headers:{'content-type':'application/json'},body:request.postData()}));
   await route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});
  });
  await page.goto(base+landing+(partner?'?partner='+partner:''),{waitUntil:'networkidle'});
  const dismiss=page.getByRole('button',{name:/reject|rechazar|only necessary|solo necesarias/i}).first();if(await dismiss.isVisible())await dismiss.click();
  if(partner==='gottalovespain'){
   await page.locator('main a[href^="'+(locale==='en'?'/en':'')+'/start"]').first().click();
   await page.waitForURL('**'+contact+'?partner=gottalovespain');
  }else await page.goto(base+contact+(partner?'?partner='+partner:''),{waitUntil:'networkidle'});
  if(partner==='gottalovespain&partner=blueprint'){
   const links=await page.locator('a[href^="mailto:"]').evaluateAll(items=>items.map(a=>a.href));
   for(const href of links)assert.doesNotMatch(new URL(href).searchParams.get('body')||'',/gottaloveSpain|Blueprint Spain/);
  }
  const form=page.locator('form').first();
  await form.locator('input[name="fullName"]').fill('Prueba controlada VPI');
  await form.locator('input[name="phone"]').fill('+34600000000');
  await form.locator('input[name="consent"]').check();
  await form.locator('button[type="submit"]').click();
  const thanks=new URL('/gracias',base);
  if(partner==='gottalovespain')thanks.searchParams.set('partner',partner);
  if(locale==='en')thanks.searchParams.set('lang','en');
  await page.waitForURL(thanks.href);
  await page.locator('main h1').waitFor();
  assert.match(await page.locator('main h1').innerText(),locale==='en'?/received your enquiry/i:/recibido tu consulta/i);
  assert.equal(harness.messages.length,1);
  const mail=harness.messages[0];assert.equal(mail.to,'sink@example.test');
  for(const body of [mail.text,mail.html]){
   if(partner==='gottalovespain'){assert.match(body,/Partner[\s\S]*gottalovespain/);assert.match(body,/Colaborador[\s\S]*gottaloveSpain/);assert.doesNotMatch(body,/Blueprint Spain/);}
   else assert.doesNotMatch(body,/Colaborador[\s\S]*gottaloveSpain/);
  }
  if(partner==='gottalovespain'){
   const whatsapps=await page.locator('a[href^="https://wa.me/"]').evaluateAll(items=>items.map(a=>a.href));
   assert(whatsapps.length);for(const href of whatsapps)assert.match(new URL(href).searchParams.get('text'),/gottaloveSpain/);
  }
  results.push({device,locale,partner:partner||'general',actualApiAndSchema:true,actualMailFormatter:true,inMemoryRecipient:mail.to,explicitPartnerInTextAndHtml:partner==='gottalovespain',commercialDelivery:false,thankYouPreservesReferral:partner==='gottalovespain'});
  console.log(device,locale,partner||'general','PASS');await context.close();
 }
}finally{await browser.close();await writeFile('docs/gottalovespain/form-results.json',JSON.stringify(results,null,2)+'\n');}
console.log(`PASS ${results.length} browser submissions through actual API/schema/mailer to an in-memory sink; no SMTP or external requests`);

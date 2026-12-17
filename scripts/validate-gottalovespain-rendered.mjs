import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { foreignersIntakeForms } from '../lib/foreigners-intake.ts';
import { blueprintQuoteForm } from '../lib/blueprint-referral.ts';
let server;
let base=process.env.VPI_QA_BASE;
if(!base){
 const reservation=createServer().listen(0,'127.0.0.1');await once(reservation,'listening');const port=reservation.address().port;
 await new Promise(resolve=>reservation.close(resolve));base=`http://127.0.0.1:${port}`;
 server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port',String(port)],{stdio:'ignore',env:{...process.env,LEAD_DELIVERY_CONTEXT:'test'}});
}
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base)||base==='https://valentinproteccionintegral.com');
const results=[];
const html=async path=>{const r=await fetch(base+path);assert.equal(r.status,200,path);return(await r.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');};
const hrefs=html=>[...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m=>m[1].replaceAll('&amp;','&'));
const metadata=html=>html.match(/<(?:title\b[^>]*>[\s\S]*?<\/title|meta\b[^>]*|link\b[^>]*rel="(?:canonical|alternate)"[^>]*)>/g);
try{
 for(let i=0;;i++){try{await fetch(base+'/robots.txt');break;}catch{if(i>120)throw Error('Local server failed');await new Promise(r=>setTimeout(r,250));}}
 for(const locale of ['es','en']){
  const landing=locale==='en'?'/en/foreigners':'/extranjeros';
  const contact=locale==='en'?'/en/contact':'/contacto';
  const ordinary=await html(landing);
  for(const unknown of ['unknown','GottaloveSpain','gottalovespain&partner=blueprint']){
   const content=await html(landing+'?partner='+unknown);
   assert.deepEqual(metadata(content),metadata(ordinary));assert(!content.includes('data-referral-partner='));
   assert(hrefs(content).filter(h=>h.startsWith('/')).every(h=>!h.includes('partner=')));
  }
  const paths=locale==='en'?['/en/foreigners','/en/visa-health-insurance','/en/visa-health-insurance/student-visa','/en/visa-health-insurance/non-lucrative-residence','/en/visa-health-insurance/digital-nomad','/en/visa-health-insurance/consulate-requirements']:['/extranjeros','/visados/seguro-medico','/visados/seguro-medico/estudios','/visados/seguro-medico/residencia-no-lucrativa','/visados/seguro-medico/teletrabajo-internacional','/visados/seguro-medico/requisitos-consulares'];
  for(const path of paths){
   const content=await html(path+'?partner=gottalovespain');const links=hrefs(content);
   const journey=links.filter(h=>/^\/(?:en\/)?(?:foreigners|extranjeros|visa-health-insurance|visados\/seguro-medico|start)(?:[/?#]|$)/.test(h));
   assert(journey.length,path);
   for(const href of journey)assert.equal(new URL(href,base).searchParams.get('partner'),'gottalovespain',path+' -> '+href);
   const whatsapp=links.filter(h=>h.startsWith('https://wa.me/'));
   assert(whatsapp.length,path);
   for(const href of whatsapp){assert.equal(new URL(href).pathname,'/34603448765');assert.match(new URL(href).searchParams.get('text'),/gottaloveSpain/);assert.doesNotMatch(decodeURIComponent(href),/Blueprint Spain/);}
   for(const href of links.filter(h=>h.startsWith('mailto:')))assert.match(new URL(href).searchParams.get('body')||'',/gottaloveSpain/);
   assert(!links.some(h=>h.startsWith('tel:')));
   assert(content.includes(`rel="canonical" href="https://valentinproteccionintegral.com${path}"`),path);
   results.push({path,journeyLinks:journey.length,allWhatsAppAttributed:true,allEmailAttributed:true,noUnattributedTelephone:true,canonicalWithoutPartner:true});
  }
  const gotContact=await html(contact+'?partner=gottalovespain');
  assert.deepEqual(metadata(gotContact),metadata(await html(contact)));
  const contactLinks=hrefs(gotContact);
  assert(!contactLinks.some(h=>h.startsWith('tel:')));
  assert(!contactLinks.some(h=>h.includes('agentes')||h.includes('agentes-exclusivos')),'unattributed external request disabled');
  for(const href of contactLinks.filter(h=>h.startsWith('https://wa.me/')))assert.match(new URL(href).searchParams.get('text'),/gottaloveSpain/);
  for(const href of contactLinks.filter(h=>h.startsWith('mailto:')))assert.match(new URL(href).searchParams.get('body'),/gottaloveSpain/);
  for(const partner of ['gottalovespain','blueprint',undefined,'unknown'])for(const slug of ['',...(locale==='en'?['/studies','/residence','/renewal-family']:['/estudios','/residencia','/renovacion-familia'])]){
   const start=`${locale==='en'?'/en':''}/start${slug}`+(partner?'?partner='+partner:'');
   const response=await fetch(base+start,{redirect:'manual'});assert.equal(response.status,307,start);
   const expected=partner==='gottalovespain'?contact+'?partner=gottalovespain':partner==='blueprint'?blueprintQuoteForm:foreignersIntakeForms[locale];
   assert.equal(response.headers.get('location'),expected,start);
  }
 }
 const sitemap=await(await fetch(base+'/sitemap.xml')).text();assert(!sitemap.includes('partner='));
 await writeFile('docs/gottalovespain/rendered-results.json',JSON.stringify({results,quoteRedirects:32,unknownCodesFallBack:true,contactMetadataUnchanged:true,sitemapHasNoPartnerUrls:true,externalSubmissions:false},null,2)+'\n');
 console.log('PASS 12 attributed routes, 32 quote redirects, unknown/ambiguous codes, all email/WhatsApp destinations, contact metadata and sitemap');
}finally{if(server&&server.exitCode===null){const closed=once(server,'close');server.kill('SIGTERM');await closed;}}

import { getBlueprintPartner } from './blueprint-referral.ts';
import { getForeignersSituationFromSlug } from './foreigners-intake.ts';
import { analyticsAllowed, marketingAllowed } from './consent.ts';

export const measurementId = 'G-81183J2G17';
// Map public, published article paths only. Never copy a URL slug from user input.
let articles = new Map<string, string>();
export function setPublishedEntries(entries: [string, string][]) {
  articles = new Map(entries);
}

export function intakeDestination(url: URL) {
  const match = /^\/(en\/)?start(?:\/([^/]+))?\/?$/.exec(url.pathname);
  if (!match || url.origin !== window.location.origin) return;
  const locale = match[1] ? 'en' : 'es';
  if (match[2] && typeof getForeignersSituationFromSlug(locale, match[2]) !== 'string') return;
  const values = url.searchParams.getAll('partner');
  const partner = getBlueprintPartner(values.length === 1 ? values[0] : undefined);
  if (partner === 'gottalovespain') return 'internal_contact';
  if (partner === 'blueprint') return 'blueprint';
  return locale === 'en' ? 'forms_en' : 'forms_es';
}

const storageKey = 'vpi.acquisition.v1';
const campaign = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;
const token = /^(?!.*\d{7})[a-z][a-z0-9_-]{0,63}$/i;
const route = /^\/(?!.*\d{7})[a-z0-9/_-]{0,240}$/i;
type Fields = Record<string, string>;
type Hit = { name: string; fields: Record<string, unknown> };
let queued: Hit[] = [];
let dispatch: ((hit: Hit) => void) | undefined;
let lastPage = '';
let firstEntry: Fields | undefined;

export function publicPath(path: string) {
  return route.test(path) && !path.includes('//') ? path : '/';
}
function cleanCampaign(input: Fields) {
  const clean: Fields = {};
  for (const key of campaign) {
    if (typeof input[key] === 'string' && token.test(input[key])) clean[key] = input[key];
  }
  return clean;
}
function origin(raw: string) {
  try {
    const url = new URL(raw);
    return /^https?:$/.test(url.protocol) ? url.origin : '';
  } catch { return ''; }
}
export function clearAcquisition() {
  firstEntry = undefined;
  for (const key of [storageKey, 'valentin_utm', 'valentin_conversion_fired']) {
    try { window.sessionStorage.removeItem(key); } catch { /* Storage disabled. */ }
  }
  queued = [];
  lastPage = '';
  dispatch = undefined;
}
export function acquisition(): Fields {
  if (!analyticsAllowed()) return {};
  if (firstEntry) return { ...firstEntry };
  try {
    const data = JSON.parse(window.sessionStorage.getItem(storageKey) || 'null');
    if (typeof data?.entry === 'string' && publicPath(data.entry) === data.entry) {
      firstEntry = {entry: data.entry, referral: origin(data.referral), ...cleanCampaign(data)};
      return { ...firstEntry };
    }
  } catch { /* Keep the first consented entry in memory for client navigation. */ }
  const url = new URL(window.location.href);
  const fields: Fields = {
    entry: publicPath(url.pathname),
    referral: origin(document.referrer),
    ...cleanCampaign(Object.fromEntries(url.searchParams)),
  };
  firstEntry = fields;
  try { window.sessionStorage.setItem(storageKey, JSON.stringify(fields)); } catch { /* Optional. */ }
  return { ...firstEntry };
}
export function leadContext() {
  const { entry, referral, ...utm } = acquisition();
  const url = new URL(window.location.href);
  const partners = url.searchParams.getAll('partner');
  const page = new URL(publicPath(url.pathname), url.origin);
  if (partners.length === 1 && ['blueprint','gottalovespain'].includes(partners[0])) {
    page.searchParams.set('partner', partners[0]);
  }
  return {
    pageUrl: page.href, referrer: referral || '', utm,
    attribution: entry ? { entrada_web: entry, idioma_entrada: /^\/en(\/|$)/.test(entry) ? 'en' : 'es' } : {},
  };
}

// A closed set of public identifiers. Never forward a form payload, link target,
// supplied page_location, search string, medical answer, free text or message.
const fieldNames = new Set([
  'article_id','language','tool_id','method','location','form_id','success','product_slug',
  'lead_type','area','page','cta_location','audience_type','form_type','destination','section',
  'partner','action','locale','placement','source','product','channel','label','service',
]);
export function publicFields(input: Record<string, unknown> = {}) {
  const fields: Record<string, string | boolean> = {};
  for (const [k,v] of Object.entries(input)) {
    if (fieldNames.has(k) && (typeof v === 'boolean' || (typeof v === 'string' && token.test(v)))) fields[k] = v;
  }
  return fields;
}
export function sendHit(name: string, extra: Record<string, unknown> = {}) {
  if (!analyticsAllowed() || !/^[a-z][a-z0-9_]{0,39}$/i.test(name)) return;
  try {
    const path = publicPath(window.location.pathname);
    const location = window.location.origin + path;
    const source = acquisition();
    // First consented entry in this tab, not the last guide read or a sale.
    const entryId = articles.get(source.entry);
    const currentId = articles.get(path);
    const fields: Record<string, unknown> = {
      ...publicFields(extra),
      ...(currentId ? { article_id: currentId } : {}),
      ...(entryId ? { origin_article: entryId } : {}),
      page_location: location, page_title: path,
      page_referrer: lastPage && lastPage !== location ? lastPage : source.referral || '',
    };
    if (name === 'page_view') {
      if (lastPage === location) return;
      if (!lastPage) {
        for (const key of campaign) {
          if (source[key]) fields[key === 'utm_campaign' ? 'campaign_name' : key.replace('utm_', 'campaign_')] = source[key];
        }
      }
      lastPage = location;
    }
    const hit = { name, fields };
    if (dispatch) dispatch(hit);
    else if (queued.length < 50) queued.push(hit);
  } catch { /* Metrics must not interrupt a request or navigation. */ }
}

// Enhanced measurement is active on this stream. Isolate it from the site's
// forms, outbound WhatsApp URLs, downloads and history. Only explicit hits
// enter this first-party, same-origin document. No postMessage or URL inputs.
export function connectGoogle(frame: HTMLIFrameElement) {
  if (!analyticsAllowed() || !frame.contentWindow || !frame.contentDocument) return;
  const target = frame.contentWindow;
  const doc = frame.contentDocument;
  if (doc.location.pathname !== '/vpi-measurement.html' || doc.getElementById('vpi-ga')) return;
  const queue = target.dataLayer = [] as unknown[];
  function gtag(..._args: unknown[]) {
    queue.push(arguments);
  }
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('js', new Date());
  gtag('config',measurementId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
  dispatch = hit => {
    if (!analyticsAllowed()) return;
    if (hit.name === 'page_view') {
      const {page_location, page_title, page_referrer} = hit.fields;
      gtag('set', {page_location, page_title, page_referrer});
    }
    gtag('event',hit.name,{...hit.fields,send_to:measurementId});
  };
  queued.forEach(dispatch);
  queued = [];
  const script = doc.createElement('script');
  script.id = 'vpi-ga';
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  doc.head.appendChild(script);
}
// The business health funnel and its single confirmed lead use the same
// public route context. Never derive analytics fields from form values.
export function businessHealthContext() {
  if (!analyticsAllowed()) return;
  const url = new URL(window.location.href);
  const language = url.pathname === '/empresas/salud' ? 'es'
    : url.pathname === '/en/business/health-insurance' ? 'en' : undefined;
  if (!language) return;
  const partners = url.searchParams.getAll('partner');
  const partner = getBlueprintPartner(partners.length === 1 ? partners[0] : undefined);
  return { page: 'business-health', language, product_slug: 'salud-empresas', partner };
}
export function confirmedLead(product: string) {
  sendHit('generate_lead', {
    product_slug: product, lead_type: 'form',
    ...(product === 'salud-empresas' ? businessHealthContext() : {}),
  });
  if (marketingAllowed()) {
    try { window.fbq?.('track','Lead'); } catch { /* Vendor unavailable. */ }
  }
}

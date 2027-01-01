import { publicPath } from './measurement.ts';
import { marketingAllowed } from './consent.ts';

// Published WhatsApp destinations from GTM-TNB5FR4W. Never pass the link or message.
const destinations = [
  'AW-8075017174/7527054876',
  'AW-18002759587/aNErCPamu6gcEKOfsYhD',
];
let convert: (() => void) | undefined;

// Ads otherwise falls back to the full top-level URL, even inside an iframe.
function pageContext() {
  return { page_location: window.location.origin + publicPath(window.location.pathname), page_referrer: '' };
}

export function marketingClick() {
  if (marketingAllowed()) convert?.();
}

export function connectMarketing(frame: HTMLIFrameElement, pixel?: string) {
  const target = frame.contentWindow;
  const doc = frame.contentDocument;
  if (!marketingAllowed() || !target || !doc || doc.location.pathname !== '/vpi-measurement.html' ||
      doc.getElementById('vpi-ads')) return;
  const queue = target.dataLayer = [] as unknown[];
  function gtag(..._args: unknown[]) { queue.push(arguments); }
  function load(id: string, src: string) {
    const script = doc!.createElement('script');
    script.id = id;
    script.async = true;
    script.src = src;
    doc!.head.appendChild(script);
  }
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'granted',
    ad_user_data: 'granted', ad_personalization: 'denied',
  });
  gtag('js', new Date());
  for (const destination of destinations) {
    gtag('config', destination.split('/')[0], {
      ...pageContext(), send_page_view: false, allow_enhanced_conversions: false,
      allow_ad_personalization_signals: false, url_passthrough: false,
    });
  }
  convert = () => {
    for (const send_to of destinations) gtag('event', 'conversion', { ...pageContext(), send_to });
  };
  load('vpi-ads', 'https://www.googletagmanager.com/gtag/js?id=AW-8075017174');

  if (!pixel || !/^\d+$/.test(pixel)) return;
  // Keep the pixel out of the parent document and disable automatic events.
  const fbq = Object.assign(function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }, { queue: [] as unknown[][], loaded: true, version: '2.0',
    callMethod: undefined as ((...args: unknown[]) => void) | undefined });
  Object.assign(target, { fbq, _fbq: fbq });
  window.fbq = (...args) => fbq(...args);
  fbq('set', 'autoConfig', false, pixel);
  fbq('init', pixel);
  fbq('track', 'PageView');
  load('vpi-meta', 'https://connect.facebook.net/en_US/fbevents.js');
}

"use client";

import { useEffect, useState } from 'react';
import { useEditorialRoutes } from './editorial-routes';
import { usePathname } from 'next/navigation';
import { connectMarketing, marketingClick } from '@/lib/marketing';
import { Analytics } from '@vercel/analytics/react';
import { analyticsAllowed, changed, type Choice, marketingAllowed, readChoice } from '@/lib/consent';
import { acquisition, clearAcquisition, connectGoogle, setPublishedEntries, intakeDestination, publicPath, sendHit } from '@/lib/measurement';

type TrackingScriptsProps = { metaPixelId?: string };

function handleLink(event: MouseEvent) {
  const anchor = event.target instanceof Element ? event.target.closest('a') : null;
  if (!anchor) return;
  const placement = anchor.dataset.vpiPlacement;
  const student = placement === 'student_whatsapp' || placement === 'student_quote'
    ? { placement } : {};
  if (['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(anchor.hostname) ||
      anchor.protocol === 'whatsapp:') {
    if (anchor.hostname === 'wa.me') marketingClick();
    sendHit('whatsapp_click', {location: anchor.dataset.waLocation || 'link', ...student});
  } else if (anchor.protocol === 'mailto:') {
    sendHit('email_click');
  } else if (anchor.protocol === 'tel:') {
    sendHit('phone_click');
  } else if (anchor.origin === window.location.origin && /^\/(en\/)?start(\/|$)/.test(anchor.pathname)) {
    const destination = intakeDestination(new URL(anchor.href));
    if (destination) sendHit('intake_click', { ...student, destination });
  }
}

export function TrackingScripts({ metaPixelId }: TrackingScriptsProps) {
  const entries = useEditorialRoutes();
  const [consent, setConsent] = useState<Choice | null>(null);
  const pathname = usePathname();
  const analytics = analyticsAllowed(consent);
  const marketing = marketingAllowed(consent);
  const live = typeof window !== 'undefined' &&
    ['valentinproteccionintegral.com','www.valentinproteccionintegral.com'].includes(window.location.hostname);

  useEffect(() => { setPublishedEntries(entries); }, [entries]);

  useEffect(() => {
    let previous: Choice | null = null;
    const sync = () => {
      const current = readChoice();
      const revoked = (analyticsAllowed(previous) && !analyticsAllowed(current)) ||
        (marketingAllowed(previous) && !marketingAllowed(current));
      previous = current;
      if (!analyticsAllowed(current)) clearAcquisition();
      if (revoked) {
        // Unmounting a script alone does not stop its vendor's listeners.
        try {
          if (!marketingAllowed(current)) window.fbq?.('consent','revoke');
        } catch { /* Always unload previously authorised scripts. */ }
        window.location.reload();
        return;
      }
      setConsent(current);
    };
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener(changed, sync);
    window.addEventListener('pageshow', sync);
    document.addEventListener('click', handleLink, true);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(changed, sync);
      window.removeEventListener('pageshow', sync);
      document.removeEventListener('click', handleLink, true);
    };
  }, []);

  useEffect(() => {
    if (!analytics || !pathname) return;
    acquisition();
    sendHit('page_view');
  }, [analytics, pathname]);

  if (!analytics && !marketing) return null;
  return (
    <>
      {live && analytics && (
        <>
          {/* A zero-sized viewport triggers a synthetic 90% scroll in GA4. */}
          <iframe title="VPI Analytics" aria-hidden="true" tabIndex={-1}
            style={{position:'fixed',visibility:'hidden',pointerEvents:'none',width:1,height:1,border:0}}
            src="/vpi-measurement.html" referrerPolicy="no-referrer"
            onLoad={event => connectGoogle(event.currentTarget)} />
          <Analytics beforeSend={event => {
            // Insights may append the original referrer independently of beforeSend.
            if (!analyticsAllowed() || /[?#]/.test(document.referrer)) return null;
            const url = new URL(event.url, window.location.origin);
            return { ...event, url: url.origin + publicPath(url.pathname) };
          }} />
        </>
      )}

      {live && marketing && (
        <iframe title="VPI Marketing" hidden aria-hidden="true" tabIndex={-1}
          src="/vpi-measurement.html" referrerPolicy="no-referrer"
          onLoad={event => connectMarketing(event.currentTarget, metaPixelId)} />
      )}
    </>
  );
}

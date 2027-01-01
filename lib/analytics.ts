import { analyticsAllowed } from './consent.ts';
import { businessHealthContext, publicFields, sendHit } from './measurement.ts';
/**
 * Consent-aware local instrumentation and GA4 events
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Track a custom event
 * @param eventName - The event name (e.g., 'Contactar')
 * @param params - Additional event parameters
 */
export function trackEvent(eventName: string, params?: Record<string, unknown>): void {
  if (!analyticsAllowed()) return;
  const fields = publicFields(params);
  // Local instrumentation only. The Google tag lives in a separate document.
  try { window.dataLayer?.push({ event: eventName, ...fields }); } catch { /* Optional local observers. */ }
  sendHit(eventName, fields);
}

/**
 * Track WhatsApp click conversion
 * @param location - Where the button was clicked (e.g., 'hero', 'niveles', 'cta-final')
 */
export function trackWhatsAppClick(location: string): void {
  sendHit('whatsapp_click', { location });
}

/** Track clicks to Rosa's official SegurCaixa Adeslas agent-search channel. No PII is sent. */
export function trackAdeslasAgentClick(location: string): void {
  trackEvent('adeslas_agent_click', {
    location,
    destination: 'official_adeslas_agent_search',
  });
}

/**
 * Handle WhatsApp link click with tracking
 * @param location - Where the button was clicked
 * @param href - The WhatsApp URL to navigate to
 */
export function handleWhatsAppClick(location: string, href: string): void {
  // Track the click
  trackWhatsAppClick(location);

  // Give a small delay for the event to be sent before navigation
  // This is especially important for external links
  setTimeout(() => {
    window.location.href = href;
  }, 150);
}

/**
 * Fire a generic Contactar event.
 */
export function trackContactar(params?: Record<string, unknown>): void {
  trackEvent('Contactar', params);
}

/**
 * Track when a user starts filling a form. No PII is sent.
 */
export function trackFormStart(formId: string): void {
  trackEvent('form_start', {
    form_id: formId,
  });
}

/**
 * Track form submission result. No PII is sent.
 */
export function trackFormSubmit(formId: string, success: boolean): void {
  trackEvent('form_submit', {
    form_id: formId,
    success,
  });
}

/**
 * Track the B2B journey without sending personal data.
 * Event names mirror the B2B information architecture so an existing
 * GA4/GTM setup can consume them without adding a provider.
 */
export function trackB2BEvent(eventName: string, params?: Record<string, unknown>): void {
  trackEvent(eventName, {
    area: 'b2b',
    ...params,
  });
}

// The submitted milestone is a funnel step. Only submitLead records a lead.
export function trackHealthProposal(stage: 'started' | 'validation' | 'delivery' | 'submitted') {
  const context = businessHealthContext();
  if (!context) return false;
  if (stage === 'validation' || stage === 'delivery') {
    trackB2BEvent('b2b_proposal_error', { ...context, action: stage });
  } else {
    trackB2BEvent(stage === 'started' ? 'b2b_proposal_started' : 'b2b_proposal_submitted', context);
  }
  return true;
}

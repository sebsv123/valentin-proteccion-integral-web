import { analyticsAllowed } from '../consent.ts';
import { trackEvent } from '../analytics';
import type { PilotId, PilotLocale } from './registry';
export type PilotEvent =
  | 'tool_start'
  | 'tool_complete'
  | 'checklist_download'
  | 'contact_training'
  | 'contact_insurance'
  | 'partner_kors'
  | 'partner_albali';
/** Only event type + public article identity. Never answers, query parameters or PII. */
export function trackPilotEvent(
  action: PilotEvent,
  article: PilotId,
  locale: PilotLocale,
) {
  if (typeof window === 'undefined') return;
  try {
    if (!analyticsAllowed()) return;
  } catch {
    return;
  }
  trackEvent(`editorial_${action}`, { article_id: article, language: locale });
}

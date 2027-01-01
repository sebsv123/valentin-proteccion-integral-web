export type Choice = 'rejected' | 'analytics' | 'marketing' | 'both';
export const consentKey = 'cookie-consent';
export const changed = 'cookie-consent-updated';
export const preferences = 'vpi-cookie-preferences';
export function choice(analytics: boolean, marketing: boolean): Choice {
  return analytics ? (marketing ? 'both' : 'analytics') : (marketing ? 'marketing' : 'rejected');
}
export function readChoice(): Choice | null {
  try {
    const value = window.localStorage.getItem(consentKey);
    // The old 'accepted' could mean either category. Ask again.
    return value === 'both' || value === 'analytics' || value === 'marketing' || value === 'rejected'
      ? value : null;
  } catch { return null; }
}
export function analyticsAllowed(value = readChoice()) {
  return value === 'both' || value === 'analytics';
}
export function marketingAllowed(value = readChoice()) {
  return value === 'both' || value === 'marketing';
}
export function saveChoice(value: Choice) {
  try {
    window.localStorage.setItem(consentKey, value);
  } catch { return false; }
  window.dispatchEvent(new Event(changed));
  return true;
}

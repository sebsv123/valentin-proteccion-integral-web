import { confirmedLead, leadContext } from './measurement.ts';

// Reuse the server delivery contract. Read a copy so the existing forms can
// still display their own translated validation and delivery errors.
export async function submitLead(product: string, payload: Record<string, unknown>) {
  const { attribution, ...context } = leadContext();
  const metadata = { ...(payload.metadata as Record<string, string> | undefined), ...attribution };
  const response = await fetch('/api/leads', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, ...context, metadata }),
  });
  if (response.ok) {
    const result = await response.clone().json().catch(() => null);
    if (result?.success !== true) throw new Error('Unconfirmed delivery');
    confirmedLead(product);
  }
  return response;
}

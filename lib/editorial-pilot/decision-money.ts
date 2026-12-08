/** Local planning arithmetic. No rates, personal data or analytics are stored here. */
import { parseBudgetValue } from './budget.ts';
export const MAX_CENTS = 100_000_000_000;
export function moneyInput(
  raw: string | undefined,
  required = false,
): number | null {
  if (required && !raw?.trim()) return null;
  const cents = parseBudgetValue(raw);
  return cents !== null && cents <= MAX_CENTS ? cents : null;
}
export function wholeInput(
  raw: string | undefined,
  maximum: number,
  required = false,
) {
  if (!raw?.trim()) return required ? null : 0;
  if (!/^\d+$/.test(raw.trim())) return null;
  const value = Number(raw);
  return Number.isSafeInteger(value) && value <= maximum ? value : null;
}
/** Half-up multiplication using integers, including for large monetary inputs. */
export function scaledCents(
  cents: number,
  numerator: number,
  denominator = 100,
) {
  const n = BigInt(cents) * BigInt(numerator);
  return Number((n + BigInt(denominator) / BigInt(2)) / BigInt(denominator));
}
export function safeCents(value: number) {
  return Number.isSafeInteger(value) && value >= 0 && value <= MAX_CENTS;
}

import { moneyInput, wholeInput, safeCents } from './decision-money.ts';
export const lifeFields = [
  'deficit',
  'years',
  'debts',
  'education',
  'extra',
  'savings',
  'existing',
  'linked',
] as const;
export type LifeInputs = Partial<
  Record<(typeof lifeFields)[number], string>
> & { debtPaymentsRemoved?: boolean };
export function calculateLifeProtection(input: LifeInputs) {
  const errors: string[] = [];
  const amounts = {} as Record<
    Exclude<(typeof lifeFields)[number], 'years'>,
    number
  >;
  const years = wholeInput(input.years, 100, true);
  if (years === null) errors.push('years');
  for (const field of lifeFields)
    if (field !== 'years') {
      const n = moneyInput(input[field], field === 'deficit');
      if (n === null) errors.push(field);
      else amounts[field] = n;
    }
  if (amounts.debts > 0 && !input.debtPaymentsRemoved)
    errors.push('debtPaymentsRemoved');
  if (errors.length) return { errors, result: null };
  const income = amounts.deficit * 12 * years!;
  const gross = income + amounts.debts + amounts.education + amounts.extra;
  const linkedApplied = Math.min(amounts.linked, amounts.debts);
  const resources = amounts.savings + amounts.existing + linkedApplied;
  if (![income, gross, resources].every(safeCents))
    return { errors: ['range'], result: null };
  const horizons = [...new Set([0, 5, 10, years!])]
    .sort((a, b) => a - b)
    .map((y) => {
      const need =
        amounts.deficit * 12 * y +
        amounts.debts +
        amounts.education +
        amounts.extra;
      return { years: y, gross: need, gap: Math.max(0, need - resources) };
    });
  if (horizons.some((h) => !safeCents(h.gross)))
    return { errors: ['range'], result: null };
  return {
    errors,
    result: {
      income,
      debts: amounts.debts,
      education: amounts.education,
      extra: amounts.extra,
      gross,
      resources,
      linkedApplied,
      linkedUnused: amounts.linked - linkedApplied,
      gap: Math.max(0, gross - resources),
      years: years!,
      horizons,
    },
  };
}
export const exampleLife = (): LifeInputs => ({
  deficit: '1200',
  years: '10',
  debts: '90000',
  education: '20000',
  extra: '6000',
  savings: '25000',
  existing: '50000',
  linked: '60000',
  debtPaymentsRemoved: true,
});

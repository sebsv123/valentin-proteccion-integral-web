/** Local arithmetic only. Money is represented in cents; months in hundredths. */
export const budgetFields = [
  'tuition',
  'materials',
  'housing',
  'food',
  'transport',
  'insurance',
  'travel',
  'other',
  'months',
] as const;
export type BudgetField = (typeof budgetFields)[number];
export type BudgetInputs = Partial<Record<BudgetField, string>>;
export function parseBudgetValue(raw: string | undefined) {
  const value = (raw ?? '').trim();
  if (!value) return 0;
  if (!/^(?:\d+(?:[.,]\d{1,2})?|[.,]\d{1,2})$/.test(value)) return null;
  const [whole, fraction = ''] = value.replace(',', '.').split('.');
  const cents = Number(whole || '0') * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(cents) ? cents : null;
}
export function calculateBudget(
  inputs: BudgetInputs,
  insurancePeriod: string = 'once',
) {
  const errors: BudgetField[] = [];
  const values = {} as Record<BudgetField, number>;
  for (const field of budgetFields) {
    const parsed = parseBudgetValue(inputs[field]);
    if (parsed === null || (field === 'months' && parsed === 0))
      errors.push(field);
    else values[field] = parsed;
  }
  if (!['once', 'monthly'].includes(insurancePeriod))
    return { errors, result: null };
  if (errors.length) return { errors, result: null };
  const initial =
    values.tuition +
    values.materials +
    values.travel +
    values.other +
    (insurancePeriod === 'once' ? values.insurance : 0);
  const monthly =
    values.housing +
    values.food +
    values.transport +
    (insurancePeriod === 'monthly' ? values.insurance : 0);
  // Guard the multiplication as well as the final sum against precision loss.
  if (
    !Number.isSafeInteger(monthly * values.months) ||
    !Number.isSafeInteger(initial)
  )
    return { errors: ['months'] as BudgetField[], result: null };
  const recurring = Math.round((monthly * values.months) / 100);
  const total = initial + recurring;
  if (!Number.isSafeInteger(total))
    return { errors: ['months'] as BudgetField[], result: null };
  return {
    errors,
    result: { initial, monthly, recurring, total, months: values.months / 100 },
  };
}

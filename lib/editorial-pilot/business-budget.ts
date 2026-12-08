import { parseBudgetValue } from './budget.ts';
export const businessFields = [
  'employees',
  'premium',
  'companyPercent',
  'dependants',
  'dependantPremium',
  'dependantPercent',
  'months',
] as const;
export type BusinessInputs = Partial<
  Record<(typeof businessFields)[number], string>
>;
export function calculateBusinessBudget(input: BusinessInputs) {
  const errors: string[] = [];
  const v = {} as Record<(typeof businessFields)[number], number>;
  for (const key of businessFields) {
    const raw = input[key] ?? '';
    const value = parseBudgetValue(raw);
    const required =
      ['employees', 'premium', 'companyPercent', 'months'].includes(key) ||
      ((parseBudgetValue(input.dependants) ?? 0) > 0 &&
        ['dependantPremium', 'dependantPercent'].includes(key));
    if (
      value === null ||
      (required && !raw.trim()) ||
      (['employees', 'months'].includes(key) && value === 0) ||
      (['employees', 'dependants', 'months'].includes(key) &&
        value % 100 !== 0) ||
      (['companyPercent', 'dependantPercent'].includes(key) && value > 10000)
    )
      errors.push(key);
    else v[key] = value;
  }
  if (errors.length) return { errors, result: null };
  const employeeBill = (v.employees / 100) * v.premium,
    familyBill = (v.dependants / 100) * v.dependantPremium;
  const weightedEmployee = employeeBill * v.companyPercent,
    weightedFamily = familyBill * v.dependantPercent;
  if (
    ![employeeBill, familyBill, weightedEmployee, weightedFamily].every(
      Number.isSafeInteger,
    )
  )
    return { errors: ['premium'], result: null };
  const monthly =
    Math.round(weightedEmployee / 10000) + Math.round(weightedFamily / 10000);
  const employeeContribution = employeeBill + familyBill - monthly;
  const annual = monthly * 12,
    period = monthly * (v.months / 100),
    average = Math.round(monthly / (v.employees / 100));
  if (
    ![monthly, employeeContribution, annual, period, average].every(
      Number.isSafeInteger,
    )
  )
    return { errors: ['premium'], result: null };
  return {
    errors,
    result: {
      monthly,
      annual,
      period,
      employeeContribution,
      average,
      totalBill: employeeBill + familyBill,
      months: v.months / 100,
    },
  };
}

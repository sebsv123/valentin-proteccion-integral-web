/** Integer-cent cash planning, not an official benefit calculation or an insurance quote. */
import { moneyInput, wholeInput, scaledCents } from "./decision-money.ts";
import { incomeFields, type SixthValues } from "./sixth-fields.ts";
export const MAX_INTERRUPTION_DAYS = 3660;
export type IncomeInputs = {
  net: number;
  personal: number;
  business: number;
  other: number;
  public: number;
  private: number;
  reserve: number;
  days: number;
  publicStart: number;
  publicPay: number;
  publicCycle: number;
  privateStart: number;
  privatePay: number;
  privateCycle: number;
};
export function parseIncome(v: SixthValues) {
  const errors: string[] = [],
    amounts: Record<string, number> = {};
  for (const field of incomeFields.filter((f) => f.kind === "money")) {
    const raw = v[field.key];
    const n =
      typeof raw === "string" || raw === undefined
        ? moneyInput(raw, !field.optional)
        : null;
    if (n === null) errors.push(field.key);
    else amounts[field.key] = n;
  }
  const duration = wholeInput(v.duration, MAX_INTERRUPTION_DAYS, true);
  if (duration === null) errors.push("duration");
  if (!["days", "months"].includes(v.unit)) errors.push("unit");
  const days = (duration ?? 0) * (v.unit === "months" ? 30 : 1);
  if (days > MAX_INTERRUPTION_DAYS) errors.push("duration");
  const timing: Record<string, number> = {};
  for (const key of ["public", "private"]) {
    for (const suffix of ["Start", "Pay"]) {
      const raw = v[key + suffix];
      const n = raw?.trim()
        ? wholeInput(raw, MAX_INTERRUPTION_DAYS + 366, true)
        : amounts[key] > 0
          ? null
          : 1;
      if (n === null || n < 1) errors.push(key + suffix);
      else timing[key + suffix] = n;
    }
    const cycle = v[key + "Cycle"];
    if ((cycle && !["1", "30"].includes(cycle)) || (amounts[key] > 0 && !cycle))
      errors.push(key + "Cycle");
    timing[key + "Cycle"] = cycle === "1" ? 1 : 30;
    if (amounts[key] > 0 && timing[key + "Pay"] < timing[key + "Start"])
      errors.push(key + "Pay");
  }
  const value = errors.length
    ? null
    : ({ ...amounts, ...timing, days } as IncomeInputs);
  return { errors: [...new Set(errors)], value };
}
export function incomeProjection(v: IncomeInputs, days = v.days) {
  if (!Number.isSafeInteger(days) || days < 0 || days > MAX_INTERRUPTION_DAYS)
    throw Error("Invalid duration");
  for (const key of [
    "net",
    "personal",
    "business",
    "other",
    "public",
    "private",
    "reserve",
  ] as const)
    if (!Number.isSafeInteger(v[key]) || v[key] < 0 || v[key] > 100_000_000_000)
      throw Error("Invalid monetary input");
  for (const key of ["public", "private"] as const)
    if (
      !Number.isInteger(v[(key + "Start") as keyof IncomeInputs]) ||
      v[(key + "Start") as keyof IncomeInputs] < 1 ||
      !Number.isInteger(v[(key + "Pay") as keyof IncomeInputs]) ||
      v[(key + "Pay") as keyof IncomeInputs] <
        v[(key + "Start") as keyof IncomeInputs] ||
      ![1, 30].includes(v[(key + "Cycle") as keyof IncomeInputs])
    )
      throw Error("Invalid timing");
  const accrued = (kind: "public" | "private", d: number) =>
    scaledCents(
      v[kind],
      Math.max(0, d - v[(kind + "Start") as keyof IncomeInputs] + 1),
      30,
    );
  let paidPublic = 0,
    paidPrivate = 0,
    peak = 0,
    peakDay = 0;
  const rows: {
    day: number;
    expenses: number;
    receipts: number;
    shortfall: number;
  }[] = [];
  for (let day = 1; day <= days; day++) {
    if (day >= v.publicPay && (day - v.publicPay) % v.publicCycle === 0)
      paidPublic = accrued("public", day);
    if (day >= v.privatePay && (day - v.privatePay) % v.privateCycle === 0)
      paidPrivate = accrued("private", day);
    const expenses =
        scaledCents(v.personal, day, 30) + scaledCents(v.business, day, 30),
      receipts = scaledCents(v.other, day, 30) + paidPublic + paidPrivate,
      shortfall = Math.max(0, expenses - receipts);
    if (shortfall > peak) {
      peak = shortfall;
      peakDay = day;
    }
    if (day % 30 === 0 || day === days)
      rows.push({ day, expenses, receipts, shortfall });
  }
  const householdCosts = scaledCents(v.personal, days, 30),
    businessCosts = scaledCents(v.business, days, 30),
    expenses = householdCosts + businessCosts,
    other = scaledCents(v.other, days, 30),
    resources = other + paidPublic + paidPrivate;
  const publicAccrued = accrued("public", days),
    privateAccrued = accrued("private", days),
    normalNet = scaledCents(v.net, days, 30),
    beforeReserve = Math.max(0, expenses - resources),
    afterReserve = Math.max(0, beforeReserve - v.reserve),
    peakAfterReserve = Math.max(0, peak - v.reserve);
  const result = {
    days,
    householdCosts,
    businessCosts,
    expenses,
    other,
    publicAccrued,
    privateAccrued,
    paidPublic,
    paidPrivate,
    resources,
    unpaid: publicAccrued + privateAccrued - paidPublic - paidPrivate,
    normalNet,
    netReduction: Math.max(0, normalNet - publicAccrued - privateAccrued),
    beforeReserve,
    afterReserve,
    reserve: v.reserve,
    reserveUsed: Math.min(v.reserve, beforeReserve),
    peak,
    peakDay,
    peakAfterReserve,
    rows,
  };
  for (const [key, n] of Object.entries(result))
    if (typeof n === "number" && (!Number.isSafeInteger(n) || n < 0))
      throw Error("Unsafe result: " + key);
  return result;
}
export const incomeExample: SixthValues = {
  net: "2000",
  personal: "1500",
  business: "500",
  other: "200",
  public: "900",
  private: "",
  duration: "60",
  unit: "days",
  reserve: "1000",
  publicStart: "4",
  publicPay: "30",
  publicCycle: "30",
  privateStart: "",
  privatePay: "",
  privateCycle: "",
};

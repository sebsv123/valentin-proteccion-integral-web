import {
  moneyInput,
  wholeInput,
  safeCents,
  scaledCents,
} from './decision-money.ts';
export const acts = [
  'general',
  'specialist',
  'emergency',
  'diagnostic',
  'sessions',
  'other',
] as const;
export type Act = (typeof acts)[number];
export type CopayOfferInput = {
  premium?: string;
  period: 'monthly' | 'annual';
  eligible?: string;
  outside?: string;
  cap?: string;
  rates: Partial<Record<Act, string>>;
  capped: Partial<Record<Act, boolean>>;
};
export type CopayInputs = {
  mode: 'simple' | 'detailed';
  counts: Partial<Record<Act, string>>;
  offers: [CopayOfferInput, CopayOfferInput];
};
export type CopayOffer = {
  premium: number;
  eligible: number;
  outside: number;
  cap: number | null;
};
export const emptyCopayInputs = (): CopayInputs => ({
  mode: 'simple',
  counts: {},
  offers: [
    { period: 'monthly', rates: {}, capped: {} },
    { period: 'monthly', rates: {}, capped: {} },
  ],
});
export function parseCopayComparison(input: CopayInputs) {
  const errors: string[] = [];
  if (!['simple', 'detailed'].includes(input.mode))
    return { errors: ['mode'], result: null };
  const counts = {} as Record<Act, number>;
  if (input.mode === 'detailed')
    for (const act of acts) {
      const n = wholeInput(input.counts[act], 10_000);
      if (n === null) errors.push(`count-${act}`);
      else counts[act] = n;
    }
  const offers = input.offers.map((offer, i): CopayOffer => {
    const prefix = `offer-${i}`;
    const premium = moneyInput(offer.premium, true);
    const outside = moneyInput(offer.outside);
    const cap = offer.cap?.trim() ? moneyInput(offer.cap, true) : null;
    if (premium === null || !['monthly', 'annual'].includes(offer.period))
      errors.push(`${prefix}-premium`);
    if (outside === null) errors.push(`${prefix}-outside`);
    if (offer.cap?.trim() && cap === null) errors.push(`${prefix}-cap`);
    let eligible = 0,
      unbounded = outside ?? 0;
    if (input.mode === 'simple') {
      const e = moneyInput(offer.eligible, true);
      if (e === null) errors.push(`${prefix}-eligible`);
      else eligible = e;
    } else
      for (const act of acts) {
        const rate = moneyInput(offer.rates[act], (counts[act] ?? 0) > 0);
        if (rate === null) errors.push(`${prefix}-${act}`);
        const cost = (rate ?? 0) * (counts[act] ?? 0);
        // Only explicitly selected categories count towards a cap. No assumed product mapping.
        if (offer.capped[act]) eligible += cost;
        else unbounded += cost;
      }
    const annual = (premium ?? 0) * (offer.period === 'monthly' ? 12 : 1);
    if (
      ![annual, eligible, unbounded, annual + eligible + unbounded].every(
        safeCents,
      )
    )
      errors.push(`${prefix}-range`);
    return { premium: annual, eligible, outside: unbounded, cap };
  }) as [CopayOffer, CopayOffer];
  return { errors, result: errors.length ? null : offers };
}
export function copayCost(offer: CopayOffer, utilisationPercent = 100) {
  const beforeCap = scaledCents(offer.eligible, utilisationPercent);
  const effective =
    offer.cap === null ? beforeCap : Math.min(beforeCap, offer.cap);
  const outside = scaledCents(offer.outside, utilisationPercent);
  return {
    premium: offer.premium,
    beforeCap,
    effective,
    outside,
    total: offer.premium + effective + outside,
    limitedMaximum: offer.cap === null ? null : offer.premium + offer.cap,
  };
}
/** All intersections of two piecewise linear fixed-mix cost curves, x >= 0.
 * Money totals use cents; roots are indicative real-valued utilisation factors.
 * Equality on an interval is returned separately, never disguised as one threshold.
 */
export function copayIntersections(a: CopayOffer, b: CopayOffer) {
  const cuts = [
    ...new Set([
      0,
      ...[a, b].flatMap((o) =>
        o.cap !== null && o.eligible > 0 ? [o.cap / o.eligible] : [],
      ),
    ]),
  ].sort((x, y) => x - y);
  const points: number[] = [],
    intervals: { from: number; to: number | null }[] = [];
  const line = (o: CopayOffer, x: number) => {
    const capped = o.cap !== null && x * o.eligible >= o.cap;
    return {
      slope: o.outside + (capped ? 0 : o.eligible),
      intercept: o.premium + (capped ? o.cap! : 0),
    };
  };
  for (let i = 0; i < cuts.length; i++) {
    const left = cuts[i],
      right = cuts[i + 1] ?? Infinity;
    const x = Number.isFinite(right) ? (left + right) / 2 : left + 1;
    const la = line(a, x),
      lb = line(b, x),
      slope = la.slope - lb.slope,
      intercept = la.intercept - lb.intercept;
    if (slope === 0 && intercept === 0)
      intervals.push({ from: left, to: Number.isFinite(right) ? right : null });
    else if (slope !== 0) {
      const root = -intercept / slope;
      if (
        root >= left - 1e-10 &&
        root <= right + 1e-10 &&
        root >= 0 &&
        !points.some((p) => Math.abs(p - root) < 1e-9)
      )
        points.push(root);
    }
  }
  return { points: points.sort((x, y) => x - y), intervals };
}
/** Clearly hypothetical and loaded only by an explicit user action. EUR 50/70, 300 cap. */
export function exampleCopays(): CopayInputs {
  return {
    mode: 'simple',
    counts: {},
    offers: [
      {
        period: 'monthly',
        premium: '50',
        eligible: '180',
        outside: '0',
        cap: '300',
        rates: {},
        capped: {},
      },
      {
        period: 'monthly',
        premium: '70',
        eligible: '0',
        outside: '0',
        cap: '',
        rates: {},
        capped: {},
      },
    ],
  };
}

/** Civil calendar dates, never millisecond durations in the visitor's time zone. */
export const renewalProcedures = [
  'nonlucrative',
  'studies',
  'telework',
  'other',
  'tie',
] as const;
export const renewalCoverage = [
  'private',
  'public',
  'exported',
  'uncertain',
] as const;
export type RenewalInputs = {
  procedure: string;
  authorisationEnd: string;
  policyEnd: string;
  coverage: string;
  intention: string;
  household: string;
};
export type RenewalMilestone = {
  date: string;
  kind: 'planning' | 'contract' | 'official' | 'reference';
  key: string;
  status: 'past' | 'soon' | 'future';
};
export const renewalSources = {
  nonlucrative:
    'https://www.inclusion.gob.es/web/migraciones/w/renovacion-de-la-autorizacion-de-residencia-temporal-no-lucrativa',
  studies:
    'https://www.inclusion.gob.es/web/migraciones/w/estancia-por-estudios',
  telework:
    'https://www.inclusion.gob.es/web/unidadgrandesempresas/teletrabajadores',
  other: 'https://www.inclusion.gob.es/web/migraciones/tipos-de-autorizacion',
  tie: 'https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/extranjeria/regimen-general/tarjeta-de-identidad-de-extranjero/',
};
/** Derived reminders may cross the supported input range at a year boundary. */
function calendarDate(raw: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw) || raw < '0001-01-01') return null;
  const date = new Date(raw + 'T12:00:00.000Z');
  return Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === raw
    ? date
    : null;
}
export function civilDate(raw: string): Date | null {
  if (raw < '1900-01-01' || raw > '2200-12-31') return null;
  return calendarDate(raw);
}
const iso = (date: Date) => date.toISOString().slice(0, 10);
export function addCivilDays(raw: string, days: number) {
  const date = calendarDate(raw);
  if (!date || !Number.isInteger(days))
    throw Error('Invalid civil date/day count');
  date.setUTCDate(date.getUTCDate() + days);
  return iso(date);
}
export function addCivilMonths(raw: string, months: number) {
  const date = calendarDate(raw);
  if (!date || !Number.isInteger(months))
    throw Error('Invalid civil date/month count');
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const last = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0),
  ).getUTCDate();
  date.setUTCDate(Math.min(day, last));
  return iso(date);
}
export function planRenewal(input: RenewalInputs, today: string) {
  const errors: string[] = [];
  if (!renewalProcedures.some((x) => x === input.procedure))
    errors.push('procedure');
  if (!civilDate(input.authorisationEnd)) errors.push('authorisationEnd');
  if (input.policyEnd && !civilDate(input.policyEnd)) errors.push('policyEnd');
  if (input.coverage === 'private' && !input.policyEnd)
    errors.push('policyEnd');
  if (!renewalCoverage.some((x) => x === input.coverage))
    errors.push('coverage');
  if (!['keep', 'change'].includes(input.intention)) errors.push('intention');
  if (!['individual', 'couple', 'family'].includes(input.household))
    errors.push('household');
  if (!civilDate(today)) errors.push('today');
  if (errors.length) return { errors, result: null };
  const rows: Omit<RenewalMilestone, 'status'>[] = [
    {
      date: addCivilDays(input.authorisationEnd, -90),
      kind: 'planning',
      key: 'prepare90',
    },
    {
      date: addCivilDays(input.authorisationEnd, -60),
      kind: 'planning',
      key: 'review60',
    },
    {
      date: input.authorisationEnd,
      kind: 'reference',
      key: input.procedure === 'tie' ? 'cardEnd' : 'authorisationEnd',
    },
  ];
  // Month windows verified only for these explicit procedures; never reused for TIE or UGE.
  const hasOfficialWindow = ['nonlucrative', 'studies'].includes(
    input.procedure,
  );
  if (hasOfficialWindow)
    rows.push(
      {
        date: addCivilMonths(input.authorisationEnd, -2),
        kind: 'official',
        key: 'windowStart',
      },
      {
        date: addCivilMonths(input.authorisationEnd, 3),
        kind: 'official',
        key: 'lateWindowEnd',
      },
    );
  if (input.policyEnd) {
    rows.push({ date: input.policyEnd, kind: 'reference', key: 'policyEnd' });
    if (input.coverage === 'private')
      rows.push({
        date: addCivilMonths(input.policyEnd, -1),
        kind: 'contract',
        key: 'policyholderNotice',
      });
  }
  const soon = addCivilDays(today, 30);
  const milestones: RenewalMilestone[] = rows
    .sort((a, b) => a.date.localeCompare(b.date) || a.key.localeCompare(b.key))
    .map((row) => ({
      ...row,
      status: row.date < today ? 'past' : row.date <= soon ? 'soon' : 'future',
    }));
  return {
    errors,
    result: {
      milestones,
      hasOfficialWindow,
      source: renewalSources[input.procedure as keyof typeof renewalSources],
      insuranceEndsBefore:
        !!input.policyEnd && input.policyEnd < input.authorisationEnd,
      insuranceEndsAfter:
        !!input.policyEnd && input.policyEnd > input.authorisationEnd,
      expired: input.authorisationEnd < today,
      adviceKeys: [
        input.procedure,
        input.coverage,
        input.intention,
        input.household,
      ],
    },
  };
}
const escapeIcs = (s: string) =>
  s
    .replaceAll('\\', '\\\\')
    .replaceAll('\n', '\\n')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,');
/** RFC5545 line folding counts UTF-8 bytes and uses CRLF + one-space continuations. */
export function foldIcsLine(line: string) {
  let out = '',
    part = '',
    bytes = 0;
  for (const char of line) {
    const n = new TextEncoder().encode(char).length;
    if (bytes + n > 75) {
      out += part + '\r\n';
      part = ' ';
      bytes = 1;
    }
    part += char;
    bytes += n;
  }
  return out + part;
}
export function renewalCalendar(
  milestones: RenewalMilestone[],
  locale: 'es' | 'en',
  today: string,
) {
  if (!civilDate(today)) throw Error('Invalid calendar creation date');
  const en = locale === 'en';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//VPI//Preparation reminders//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];
  for (const row of milestones.filter((x) => x.kind === 'planning')) {
    const title =
      row.key === 'prepare90'
        ? en
          ? 'Prepare your insurance documents'
          : 'Preparar documentación del seguro'
        : en
          ? 'Review cover continuity'
          : 'Revisar continuidad de cobertura';
    lines.push(
      'BEGIN:VEVENT',
      `UID:vpi-${row.key}-${row.date}@valentinproteccionintegral.com`,
      `DTSTAMP:${today.replaceAll('-', '')}T120000Z`,
      `DTSTART;VALUE=DATE:${row.date.replaceAll('-', '')}`,
      `DTEND;VALUE=DATE:${addCivilDays(row.date, 1).replaceAll('-', '')}`,
      `SUMMARY:${escapeIcs(title)}`,
      `DESCRIPTION:${escapeIcs(en ? 'Optional planning reminder. Not a legal or contractual deadline.' : 'Recordatorio recomendado de planificación. No es un plazo legal ni contractual.')}`,
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return lines.map(foldIcsLine).join('\r\n') + '\r\n';
}
export const emptyRenewal = (): RenewalInputs => ({
  procedure: '',
  authorisationEnd: '',
  policyEnd: '',
  coverage: '',
  intention: '',
  household: '',
});

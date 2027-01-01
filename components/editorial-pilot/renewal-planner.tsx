'use client';
import { ReferralLink } from '@/components/extranjeros/blueprint-referral';
import { getForeignersIntakePath } from '@/lib/foreigners-intake';
import { useToolCycle } from './use-tool-cycle';
import { useRef, useState } from 'react';
import {
  emptyRenewal,
  planRenewal,
  renewalCalendar,
  type RenewalInputs,
} from '@/lib/editorial-pilot/renewal-planner';
import { renewalCopy } from '@/lib/editorial-pilot/renewal-copy';
import { DecisionField, DecisionActions } from './decision-fields';
import type { PilotLocale } from '@/lib/editorial-pilot/registry';
import styles from './decision-tools.module.css';
export function RenewalPlanner({ locale }: { locale: PilotLocale }) {
  const cycle = useToolCycle('renewal', locale);
  const en = locale === 'en',
    c = renewalCopy[locale];
  const [input, setInput] = useState<RenewalInputs>(emptyRenewal),
    [submitted, setSubmitted] = useState(false),
    [today, setToday] = useState('');
  const target = useRef<HTMLDivElement>(null),
    parsed = planRenewal(input, today),
    result = submitted ? parsed.result : null;
  const change = (next: RenewalInputs) => {
    setInput(next);
    setSubmitted(false);
  };
  const date = (iso: string) =>
    new Intl.DateTimeFormat(en ? 'en-GB' : 'es-ES', {
      dateStyle: 'long',
      timeZone: 'UTC',
    }).format(new Date(iso + 'T12:00Z'));
  function exportCalendar() {
    if (!result) return;
    const blob = new Blob([renewalCalendar(result.milestones, locale, today)], {
      type: 'text/calendar;charset=utf-8',
    });
    const url = URL.createObjectURL(blob),
      a = document.createElement('a');
    a.href = url;
    a.download = `vpi-${locale}-preparation-reminders.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section
      className={styles.tool}
      data-decision-tool="renewal"
      aria-labelledby="renewal-title"
    >
      <h3 id="renewal-title">{c.title}</h3>
      <p className={styles.help}>
        {en
          ? 'Dates and selections stay in this browser. Reminders are not legal advice. Private-policy dates are required only when private insurance is selected. For a card-only review, no official authorisation window is calculated.'
          : 'Las fechas y selecciones permanecen en este navegador. Los recordatorios no son asesoramiento jurídico. La fecha contractual es obligatoria solo si seleccionas seguro privado. Un trámite solo de tarjeta no calcula una ventana oficial de autorización.'}
      </p>
      <noscript>
        <p>
          {en
            ? 'On paper: list authorisation expiry, contract expiry and the required evidence period. Prepare at 90 and 60 days; check contractual notice separately in calendar months and use official guidance for your procedure.'
            : 'En papel: anota vencimiento de autorización, contrato y periodo documental exigido. Prepara con 90 y 60 días; comprueba el aviso contractual por meses y la fuente oficial del trámite.'}
        </p>
      </noscript>
      <form
        onChangeCapture={cycle.edit}
        onSubmit={(e) => {
          e.preventDefault();
          const now = new Date();
          const dateToday = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
          setToday(dateToday);
          if (planRenewal(input, dateToday).result) cycle.complete();
          setSubmitted(true);
        }}
      >
        {(['procedure', 'coverage', 'intention', 'household'] as const).map(
          (key) => (
            <div key={key} className={styles.field}>
              <label htmlFor={`renewal-${key}`}>{c.fields[key]}</label>
              <select
                id={`renewal-${key}`}
                value={input[key]}
                aria-invalid={submitted && parsed.errors.includes(key)}
                onChange={(e) => change({ ...input, [key]: e.target.value })}
              >
                <option value="">
                  {en ? 'Choose an option' : 'Selecciona una opción'}
                </option>
                {Object.entries(c[key]).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          ),
        )}
        <div className={styles.grid}>
          {(['authorisationEnd', 'policyEnd'] as const).map((key) => (
            <DecisionField
              key={key}
              id={`renewal-${key}`}
              label={c.fields[key]}
              type="date"
              value={input[key]}
              invalid={submitted && parsed.errors.includes(key)}
              onChange={(v) => change({ ...input, [key]: v })}
            />
          ))}
        </div>
        <div className={styles.actions}>
          <button type="submit">
            {en ? 'Prepare my calendar' : 'Preparar mi calendario'}
          </button>
          <button type="button" onClick={() => { cycle.reset(); change(emptyRenewal()); }}>
            {en ? 'Reset' : 'Reiniciar'}
          </button>
        </div>
        {submitted && parsed.errors.length > 0 && (
          <p role="alert" className={styles.error}>
            {en
              ? 'Complete all selections and enter valid dates. A private policy needs its contract-period end. Supported date years: 1900–2200.'
              : 'Completa las selecciones e introduce fechas válidas. El seguro privado necesita el final de su periodo contractual. Años admitidos: 1900–2200.'}
          </p>
        )}
      </form>
      <p role="status" className={styles.help}>
        {result
          ? en
            ? 'Calendar ready. Dated milestones below.'
            : 'Calendario preparado. Hitos fechados a continuación.'
          : en
            ? 'Complete your selections and dates before generating a plan.'
            : 'Completa selecciones y fechas antes de generar el plan.'}
      </p>
      {result && (
        <>
          <div ref={target} className={styles.result} data-decision-result>
            <h4>
              {en
                ? 'Your preparation calendar'
                : 'Tu calendario de preparación'}
            </h4>
            <p className={styles.help}>
              {en ? 'Calculated on' : 'Calculado el'} {date(today)}.{' '}
              {en
                ? 'Recommended reminders and legal/contract milestones are labelled separately.'
                : 'Los recordatorios recomendados y los hitos legales/contractuales están identificados por separado.'}
            </p>
            <ul>
              {(
                ['procedure', 'coverage', 'intention', 'household'] as const
              ).map((key) => (
                <li key={key}>
                  {c.fields[key]}:{' '}
                  {c[key][input[key] as keyof (typeof c)[typeof key]]}
                </li>
              ))}
            </ul>
            {result.expired && (
              <p className={styles.emphasis}>
                {en
                  ? 'The entered expiry is in the past. Check your actual status and the competent procedure before acting; this calendar does not establish permission to stay.'
                  : 'El vencimiento indicado ya ha pasado. Comprueba situación real y procedimiento competente antes de actuar; este calendario no acredita permiso para permanecer.'}
              </p>
            )}
            {result.insuranceEndsBefore && (
              <p className={styles.emphasis}>
                {en
                  ? 'The entered insurance period ends before the authorisation. Confirm renewal or replacement cover for the intervening period; these dates alone do not prove an actual uninsured gap.'
                  : 'El periodo de seguro indicado termina antes que la autorización. Confirma su prórroga o sustitución para el tramo intermedio; estas fechas solas no prueban una interrupción real.'}
              </p>
            )}
            {result.insuranceEndsAfter && (
              <p>
                {en
                  ? 'Insurance extends beyond the entered authorisation date. Check whether it also covers the full period you must document; the later expiry alone is not enough.'
                  : 'El seguro supera la fecha de autorización indicada. Comprueba si también cubre todo el periodo que debes documentar; esa fecha posterior no basta.'}
              </p>
            )}
            <ol className={styles.timeline}>
              {result.milestones.map((m) => (
                <li key={m.key}>
                  <time dateTime={m.date}>{date(m.date)}</time>
                  <span className={styles.badge}>{c.kind[m.kind]}</span>
                  <span className={styles.badge}>{c.status[m.status]}</span>
                  <p>{c.milestone[m.key as keyof typeof c.milestone]}</p>
                </li>
              ))}
            </ol>
            {!result.hasOfficialWindow && (
              <p>
                {en
                  ? 'No official filing window has been calculated for this selection. Consult the competent source below.'
                  : 'No se ha calculado una ventana oficial para esta selección. Consulta la fuente competente indicada.'}
              </p>
            )}
            <p className={styles.help}>
              {en
                ? 'Official-window dates are civil-calendar base dates, without adjustment for non-working days or local public holidays. Confirm the competent administrative counting rules.'
                : 'Las fechas de ventana oficial son bases por calendario civil, sin ajuste de días inhábiles ni festivos locales. Confirma el cómputo administrativo competente.'}
            </p>
            <ul>
              {result.adviceKeys.map((key) => (
                <li key={key}>{c.advice[key as keyof typeof c.advice]}</li>
              ))}
            </ul>
            <p>
              <a href={result.source} target="_blank" rel="noopener noreferrer">
                {en
                  ? 'Official procedure and documents'
                  : 'Procedimiento y documentos oficiales'}{' '}
                →
              </a>
            </p>
            <p className={styles.help}>
              {en
                ? 'Contract notice: Insurance Contract Act Article22, for an applicable renewable private policy. Suggested dates are not legal deadlines. Late filing may carry penalties. Do not cancel cover solely because of this calendar.'
                : 'Aviso contractual: art.22 LCS para seguro privado prorrogable aplicable. Las fechas recomendadas no son plazos legales. Una presentación tardía puede tener consecuencias. No canceles por este calendario.'}
            </p>
          </div>
          <DecisionActions locale={locale} target={target} />
          <button type="button" onClick={exportCalendar}>
            {en
              ? 'Download preparation reminders · ICS'
              : 'Descargar recordatorios de preparación · ICS'}
          </button>
          <p className={styles.help}>
            {en
              ? 'Two generic preparation events only. No official or contractual deadlines, names or answers. Nothing is synchronised automatically.'
              : 'Solo dos eventos genéricos de preparación. Sin plazos oficiales/contractuales, nombres o respuestas. No se sincroniza nada automáticamente.'}
          </p>
          <div className={styles.actions}>
            <ReferralLink
              prefetch={false}
              className="font-bold underline"
              href={getForeignersIntakePath(locale, 'renewal-family')}
            >
              {en ? 'Review my cover for renewal' : 'Revisar mi seguro para la renovación'}
            </ReferralLink>
          </div>
        </>
      )}
    </section>
  );
}

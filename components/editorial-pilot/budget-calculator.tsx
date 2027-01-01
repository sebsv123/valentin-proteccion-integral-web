'use client';
import { useToolCycle } from './use-tool-cycle';
import { StudyInsuranceLink } from '@/components/editorial-pilot/study-insurance-link';
import { useRef, useState } from 'react';
import {
  budgetFields,
  calculateBudget,
  type BudgetInputs,
} from '@/lib/editorial-pilot/budget';
import type { PilotLocale } from '@/lib/editorial-pilot/registry';
import { printPilotResult } from '@/lib/editorial-pilot/print-result';
import styles from './pilot.module.css';
const labels = {
  es: {
    tuition: 'Matrícula · pago único',
    materials: 'Materiales y tasas · pago único',
    housing: 'Alojamiento · mensual',
    food: 'Alimentación · mensual',
    transport: 'Transporte · mensual',
    insurance: 'Seguro médico',
    travel: 'Viaje a España · pago único',
    other: 'Otros gastos iniciales',
    months: 'Duración prevista · meses',
  },
  en: {
    tuition: 'Tuition · one-time',
    materials: 'Materials and fees · one-time',
    housing: 'Housing · monthly',
    food: 'Food · monthly',
    transport: 'Transport · monthly',
    insurance: 'Health insurance',
    travel: 'Travel to Spain · one-time',
    other: 'Other initial expenses',
    months: 'Planned duration · months',
  },
};
export function BudgetCalculator({ locale }: { locale: PilotLocale }) {
  const cycle = useToolCycle('study', locale);
  const en = locale === 'en';
  const [inputs, setInputs] = useState<BudgetInputs>({});
  const [period, setPeriod] = useState('once');
  const [feedback, setFeedback] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);
  const { result, errors } = calculateBudget(inputs, period);
  const money = (cents: number) =>
    new Intl.NumberFormat(en ? 'en-GB' : 'es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(cents / 100);
  const text = result
    ? [
        en
          ? 'My education budget estimate'
          : 'Mi presupuesto educativo estimado',
        ...budgetFields.map(
          (key) =>
            `${labels[locale][key]}: ${inputs[key] || '0'} ${key === 'months' ? '' : 'EUR'}`,
        ),
        `${en ? 'Insurance payment' : 'Pago del seguro'}: ${period === 'once' ? (en ? 'whole stay' : 'toda la estancia') : en ? 'monthly' : 'mensual'}`,
        `${en ? 'One-time costs' : 'Gastos únicos'}: ${money(result.initial)}`,
        `${en ? 'Monthly costs' : 'Gastos mensuales'}: ${money(result.monthly)}`,
        `${en ? 'Estimated total' : 'Total estimado'}: ${money(result.total)}`,
      ].join('\n')
    : '';
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback(en ? 'Budget copied.' : 'Presupuesto copiado.');
    } catch {
      setFeedback(
        en
          ? 'Copy is unavailable. Select the result text to copy it manually.'
          : 'No se pudo copiar. Selecciona el resultado para copiarlo manualmente.',
      );
    }
  }
  return (
    <section className={styles.tool} aria-labelledby="budget-title" data-budget>
      <h3 id="budget-title">
        {en
          ? 'Your education budget, in euros'
          : 'Tu presupuesto educativo, en euros'}
      </h3>
      <p>
        {en
          ? 'Use your own figures. Empty cost fields count as zero; enter a positive duration to calculate. No amounts are sent or saved.'
          : 'Utiliza tus propios importes. Los costes vacíos cuentan como cero; indica una duración positiva para calcular. Los importes no se envían ni guardan.'}
      </p>
      <noscript>
        <p>
          {en
            ? 'Calculation needs JavaScript. You can use this formula on paper: one-time costs + monthly costs × months.'
            : 'El cálculo necesita JavaScript. Puedes usar esta fórmula en papel: gastos únicos + gastos mensuales × meses.'}
        </p>
      </noscript>
      <div className={styles.questions}>
        {budgetFields.map((key) => (
          <div key={key}>
            <label htmlFor={`budget-${key}`}>
              {labels[locale][key]}
              {key === 'months' ? '' : ' (EUR)'}
            </label>
            <input
              id={`budget-${key}`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={inputs[key] ?? ''}
              aria-describedby={
                errors.includes(key) && inputs[key] ? 'budget-error' : undefined
              }
              aria-invalid={Boolean(errors.includes(key) && inputs[key])}
              onChange={(e) => {
                const next = { ...inputs, [key]: e.target.value };
                cycle.live(Boolean(calculateBudget(next, period).result));
                setInputs(next);
                setFeedback('');
              }}
            />
          </div>
        ))}
        <div>
          <label htmlFor="budget-period">
            {en
              ? 'Insurance amount covers'
              : 'El importe del seguro corresponde a'}
          </label>
          <select
            id="budget-period"
            value={period}
            onChange={(e) => {
              cycle.live(Boolean(calculateBudget(inputs, e.target.value).result));
              setPeriod(e.target.value);
              setFeedback('');
            }}
          >
            <option value="once">
              {en
                ? 'The whole stay · one-time'
                : 'Toda la estancia · pago único'}
            </option>
            <option value="monthly">
              {en ? 'One month · recurring' : 'Un mes · recurrente'}
            </option>
          </select>
          <StudyInsuranceLink article="study" placement="budget" locale={locale} />
        </div>
      </div>
      <p id="budget-error" className={styles.small}>
        {en
          ? 'Use non-negative numbers with up to two decimals, without currency signs or thousands separators. Months must be greater than zero.'
          : 'Introduce números sin negativos, con hasta dos decimales, sin símbolos de moneda ni separadores de miles. Los meses deben ser mayores que cero.'}
      </p>
      <div
        ref={resultRef}
        className={styles.result}
        aria-live="polite"
        aria-atomic="true"
        data-budget-result
      >
        {result ? (
          <>
            <h4>{en ? 'Budget estimate' : 'Presupuesto estimado'}</h4>
            <dl className={styles.budgetTotals}>
              <div>
                <dt>{en ? 'One-time costs' : 'Gastos únicos'}</dt>
                <dd data-total="initial">{money(result.initial)}</dd>
              </div>
              <div>
                <dt>{en ? 'Monthly costs' : 'Gastos mensuales'}</dt>
                <dd data-total="monthly">{money(result.monthly)}</dd>
              </div>
              <div>
                <dt>
                  {en ? 'Recurring subtotal' : 'Subtotal recurrente'} ·{' '}
                  {result.months} {en ? 'months' : 'meses'}
                </dt>
                <dd data-total="recurring">{money(result.recurring)}</dd>
              </div>
              <div>
                <dt>{en ? 'Estimated total' : 'Total estimado'}</dt>
                <dd data-total="total">{money(result.total)}</dd>
              </div>
            </dl>
            <p className={styles.small}>
              {en
                ? 'One-time costs + monthly costs × months. A planning estimate, not evidence of immigration financial means. Insurance payment: '
                : 'Gastos únicos + mensuales × meses. Estimación de planificación, no acreditación de medios económicos para extranjería. Pago del seguro: '}
              {period === 'once'
                ? en
                  ? 'whole stay.'
                  : 'toda la estancia.'
                : en
                  ? 'monthly.'
                  : 'mensual.'}
            </p>
            <div className={styles.actions}>
              <button type="button" onClick={copy}>
                {en ? 'Copy budget' : 'Copiar presupuesto'}
              </button>
              <button
                type="button"
                onClick={() => printPilotResult(resultRef.current)}
              >
                {en ? 'Print budget' : 'Imprimir presupuesto'}
              </button>
            </div>
          </>
        ) : (
          <p>
            {en
              ? 'Enter a valid duration and correct any invalid values to see the estimate.'
              : 'Introduce una duración válida y corrige los valores no válidos para ver la estimación.'}
          </p>
        )}
      </div>
      <button
        className={styles.textButton}
        type="button"
        onClick={() => {
          cycle.reset();
          setInputs({});
          setPeriod('once');
          setFeedback('');
        }}
      >
        {en ? 'Reset budget' : 'Reiniciar presupuesto'}
      </button>
      <p role="status">{feedback}</p>
    </section>
  );
}

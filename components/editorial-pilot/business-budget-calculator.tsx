'use client';
import { useToolCycle } from './use-tool-cycle';
import { useRef, useState } from 'react';
import {
  calculateBusinessBudget,
  businessFields,
  type BusinessInputs,
} from '@/lib/editorial-pilot/business-budget';
import { printPilotResult } from '@/lib/editorial-pilot/print-result';
import type { PilotLocale } from '@/lib/editorial-pilot/registry';
import styles from './pilot.module.css';
const labels = {
  es: {
    employees: 'Número de empleados',
    premium: 'Prima mensual por empleado · EUR',
    companyPercent: 'Aportación empresarial al empleado · %',
    dependants: 'Familiares adicionales · total del grupo',
    dependantPremium: 'Prima mensual por familiar · EUR',
    dependantPercent: 'Aportación empresarial a familiares · %',
    months: 'Periodo presupuestado · meses',
  },
  en: {
    employees: 'Number of employees',
    premium: 'Monthly premium per employee · EUR',
    companyPercent: 'Employer share for employees · %',
    dependants: 'Additional dependants · group total',
    dependantPremium: 'Monthly premium per dependant · EUR',
    dependantPercent: 'Employer share for dependants · %',
    months: 'Budget period · months',
  },
};
export function BusinessBudgetCalculator({ locale }: { locale: PilotLocale }) {
  const cycle = useToolCycle('corporate', locale);
  const en = locale === 'en';
  const [inputs, setInputs] = useState<BusinessInputs>({});
  const [feedback, setFeedback] = useState('');
  const target = useRef<HTMLDivElement>(null);
  const { result, errors } = calculateBusinessBudget(inputs);
  const money = (cents: number) =>
    new Intl.NumberFormat(en ? 'en-GB' : 'es-ES', {
      style: 'currency',
      currency: 'EUR',
    }).format(cents / 100);
  const titles = en
    ? [
        'Employer monthly cost',
        'Annualised employer cost · 12 months',
        'Employer cost for selected period',
        'Employees’ monthly contribution · group total',
        'Average monthly employer cost per employee',
      ]
    : [
        'Coste mensual empresarial',
        'Coste empresarial anualizado · 12 meses',
        'Coste empresarial del periodo elegido',
        'Aportación mensual de empleados · total del grupo',
        'Coste medio empresarial mensual por trabajador',
      ];
  const values = result
    ? [
        result.monthly,
        result.annual,
        result.period,
        result.employeeContribution,
        result.average,
      ]
    : [];
  const text = result
    ? [
        en
          ? 'Company health insurance budget'
          : 'Presupuesto de salud de empresa',
        ...businessFields.map(
          (k) => `${labels[locale][k]}: ${inputs[k] || '0'}`,
        ),
        ...titles.map((t, i) => `${t}: ${money(values[i])}`),
        en
          ? 'Budget estimate only; no tax savings calculated.'
          : 'Estimación presupuestaria; no se calculan ahorros fiscales.',
      ].join('\n')
    : '';
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback(en ? 'Budget copied.' : 'Presupuesto copiado.');
    } catch {
      setFeedback(
        en
          ? 'Select the result to copy manually.'
          : 'Selecciona el resultado para copiarlo manualmente.',
      );
    }
  }
  return (
    <section
      className={styles.tool}
      aria-labelledby="business-budget-title"
      data-business-budget
    >
      <h3 id="business-budget-title">
        {en
          ? 'Build your company health insurance budget'
          : 'Calcula tu presupuesto de salud empresarial'}
      </h3>
      <p>
        {en
          ? 'Enter your own quote, contributions and group size. The dependant count is the total for the group, not a number per employee. Figures stay in this browser.'
          : 'Introduce tu propia oferta, aportaciones y tamaño del grupo. Los familiares son el total del colectivo, no una cantidad por empleado. Los importes permanecen en este navegador.'}
      </p>
      <noscript>
        <p>
          {en
            ? 'On paper: employees × premium × employer share + dependants × their premium × their employer share. Multiply the monthly employer total by the number of months.'
            : 'En papel: empleados × prima × parte empresarial + familiares × su prima × su parte empresarial. Multiplica el coste empresarial mensual por los meses.'}
        </p>
      </noscript>
      <div className={styles.questions}>
        {businessFields.map((key) => (
          <div key={key}>
            <label htmlFor={`business-${key}`}>{labels[locale][key]}</label>
            <input
              id={`business-${key}`}
              type="text"
              inputMode={
                ['employees', 'dependants', 'months'].includes(key)
                  ? 'numeric'
                  : 'decimal'
              }
              value={inputs[key] ?? ''}
              aria-describedby="business-budget-help"
              aria-invalid={Boolean(inputs[key] && errors.includes(key))}
              onChange={(e) => {
                const next = { ...inputs, [key]: e.target.value };
                cycle.live(Boolean(calculateBusinessBudget(next).result));
                setInputs(next);
                setFeedback('');
              }}
            />
          </div>
        ))}
      </div>
      <p className={styles.small} id="business-budget-help">
        {en
          ? 'Use non-negative amounts with up to two decimals, whole people/months and percentages from 0 to 100. Enter 0 explicitly where no employer contribution applies.'
          : 'Usa importes sin negativos con hasta dos decimales, personas/meses enteros y porcentajes entre 0 y 100. Introduce 0 cuando no exista aportación empresarial.'}
      </p>
      <div
        className={styles.result}
        ref={target}
        data-business-result
        aria-live="polite"
        aria-atomic="true"
      >
        {result ? (
          <>
            <h4>
              {en ? 'Your budget estimate' : 'Tu estimación presupuestaria'}
            </h4>
            <dl className={styles.budgetTotals}>
              {titles.map((t, i) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd
                    data-business-total={
                      [
                        'monthly',
                        'annual',
                        'period',
                        'employeeContribution',
                        'average',
                      ][i]
                    }
                  >
                    {money(values[i])}
                  </dd>
                </div>
              ))}
            </dl>
            <p>
              {en ? 'Group premium per month' : 'Prima mensual total del grupo'}
              : {money(result.totalBill)} · {result.months}{' '}
              {en ? 'months budgeted' : 'meses presupuestados'}.
            </p>
            <p className={styles.small}>
              {en
                ? 'Annualisation assumes 12 months at the same entered rate; it is not a renewal quote. Contributions are rounded by group. No tax or social-security saving is calculated.'
                : 'La anualización supone 12 meses con la misma prima introducida; no es una oferta de renovación. Las aportaciones se redondean por grupo. No se calcula ahorro fiscal ni de cotizaciones.'}
            </p>
            <div className={styles.actions}>
              <button type="button" onClick={copy}>
                {en ? 'Copy budget' : 'Copiar presupuesto'}
              </button>
              <button
                type="button"
                onClick={() => printPilotResult(target.current)}
              >
                {en ? 'Print budget' : 'Imprimir presupuesto'}
              </button>
            </div>
          </>
        ) : (
          <p>
            {en
              ? 'Complete employee numbers, premium, contribution and period to see the estimate. Add dependant details when applicable.'
              : 'Completa empleados, prima, aportación y periodo para ver el resultado. Añade los datos de familiares cuando corresponda.'}
          </p>
        )}
      </div>
      <button
        className={styles.textButton}
        type="button"
        onClick={() => {
          cycle.reset();
          setInputs({});
          setFeedback('');
        }}
      >
        {en ? 'Reset budget' : 'Reiniciar presupuesto'}
      </button>
      <p role="status">{feedback}</p>
    </section>
  );
}

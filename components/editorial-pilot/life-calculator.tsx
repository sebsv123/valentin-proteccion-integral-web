'use client';
import { useToolCycle } from './use-tool-cycle';
import { useRef, useState } from 'react';
import {
  lifeFields,
  calculateLifeProtection,
  exampleLife,
  type LifeInputs,
} from '@/lib/editorial-pilot/life-protection';
import {
  DecisionField,
  DecisionActions,
  decisionMoney,
} from './decision-fields';
import { EvidenceTable } from './editorial-blocks';
import type { PilotLocale } from '@/lib/editorial-pilot/registry';
import styles from './decision-tools.module.css';
const labels = {
  es: {
    deficit: 'Déficit mensual futuro · EUR (obligatorio)',
    years: 'Horizonte de protección · años enteros (obligatorio)',
    debts: 'Deudas que quieres cancelar · EUR',
    education: 'Necesidades educativas futuras · EUR',
    extra: 'Otros gastos extraordinarios · EUR',
    savings: 'Ahorros líquidos asignados · EUR',
    existing: 'Capital existente libre y aplicable · EUR',
    linked: 'Capital existente destinado a préstamos · EUR',
  },
  en: {
    deficit: 'Future monthly shortfall · EUR (required)',
    years: 'Protection horizon · whole years (required)',
    debts: 'Debts you intend to clear · EUR',
    education: 'Future education needs · EUR',
    extra: 'Other extraordinary costs · EUR',
    savings: 'Assigned liquid savings · EUR',
    existing: 'Applicable unrestricted existing cover · EUR',
    linked: 'Existing cover allocated to loans · EUR',
  },
};
export function LifeCalculator({ locale }: { locale: PilotLocale }) {
  const cycle = useToolCycle('life', locale);
  const en = locale === 'en',
    money = (n: number) => decisionMoney(locale, n);
  const [input, setInput] = useState<LifeInputs>({}),
    [submitted, setSubmitted] = useState(false);
  const target = useRef<HTMLDivElement>(null),
    parsed = calculateLifeProtection(input),
    result = submitted ? parsed.result : null;
  const change = (next: LifeInputs) => {
    setInput(next);
    setSubmitted(false);
  };
  return (
    <section
      className={styles.tool}
      data-decision-tool="life"
      aria-labelledby="life-title"
    >
      <h3 id="life-title">
        {en
          ? 'Estimate your family protection gap'
          : 'Estima la brecha de protección de tu familia'}
      </h3>
      <p className={styles.help}>
        {en
          ? 'Death-benefit planning in constant euros, without assumed inflation, investment returns or public benefits. Inputs remain here. Blank optional amounts count as zero. Never count the same policy twice.'
          : 'Planificación por fallecimiento a euros constantes, sin inflación, rendimientos o prestaciones públicas supuestas. Los datos permanecen aquí. Importes opcionales vacíos cuentan como cero. No cuentes dos veces la misma póliza.'}
      </p>
      <noscript>
        <p>
          {en
            ? 'On paper: monthly shortfall × 12 × years + debts + education + extraordinary costs − applicable liquid savings and cover. Minimum gap: zero. Loan-linked cover offsets only included debt.'
            : 'En papel: déficit mensual × 12 × años + deuda + educación + extraordinarios − ahorro líquido y coberturas aplicables. Brecha mínima cero. El capital vinculado solo compensa deuda incluida.'}
        </p>
      </noscript>
      <form
        onChangeCapture={cycle.edit}
        onSubmit={(e) => {
          e.preventDefault();
          if (parsed.result) cycle.complete();
          setSubmitted(true);
        }}
      >
        <fieldset>
          <legend>
            {en ? '1. Ongoing income gap' : '1. Déficit de ingresos'}
          </legend>
          <div className={styles.grid}>
            {lifeFields.slice(0, 2).map((key) => (
              <DecisionField
                key={key}
                id={`life-${key}`}
                label={labels[locale][key]}
                integer={key === 'years'}
                value={input[key] ?? ''}
                invalid={submitted && parsed.errors.includes(key)}
                onChange={(v) => change({ ...input, [key]: v })}
              />
            ))}
          </div>
        </fieldset>
        <details>
          <summary>
            {en
              ? '2. Add debts and one-off needs (optional)'
              : '2. Añadir deuda y necesidades puntuales (opcional)'}
          </summary>
          <div>
            {lifeFields.slice(2, 5).map((key) => (
              <DecisionField
                key={key}
                id={`life-${key}`}
                label={labels[locale][key]}
                value={input[key] ?? ''}
                invalid={submitted && parsed.errors.includes(key)}
                onChange={(v) => change({ ...input, [key]: v })}
              />
            ))}
            <label className={styles.check}>
              <input
                id="life-debtPaymentsRemoved"
                type="checkbox"
                checked={!!input.debtPaymentsRemoved}
                aria-invalid={
                  submitted && parsed.errors.includes('debtPaymentsRemoved')
                }
                onChange={(e) =>
                  change({ ...input, debtPaymentsRemoved: e.target.checked })
                }
              />
              {en
                ? 'If I clear the debts above, their repayments are excluded from my future monthly shortfall. Required when including debt.'
                : 'Si cancelo las deudas anteriores, sus cuotas están excluidas de mi déficit mensual futuro. Obligatorio si incluyes deuda.'}
            </label>
          </div>
        </details>
        <details>
          <summary>
            {en
              ? '3. Subtract assigned resources and existing cover (optional)'
              : '3. Restar recursos asignados y coberturas existentes (opcional)'}
          </summary>
          <div>
            {lifeFields.slice(5).map((key) => (
              <DecisionField
                key={key}
                id={`life-${key}`}
                label={labels[locale][key]}
                value={input[key] ?? ''}
                invalid={submitted && parsed.errors.includes(key)}
                onChange={(v) => change({ ...input, [key]: v })}
              />
            ))}
            <p className={styles.help}>
              {en
                ? 'Loan-linked capital reduces only the debt you included, up to that debt. Any excess is shown separately, not silently used as family income. Enter a verified unrestricted remainder only once, under unrestricted cover.'
                : 'El capital vinculado reduce solo la deuda incluida, hasta su importe. Un exceso se muestra aparte, no se usa como renta familiar. Introduce un remanente libre verificado una sola vez, como capital libre.'}
            </p>
          </div>
        </details>
        <div className={styles.actions}>
          <button type="submit">
            {en ? 'Calculate protection gap' : 'Calcular brecha de protección'}
          </button>
          <button type="button" onClick={() => { cycle.reset(); change({}); }}>
            {en ? 'Reset' : 'Reiniciar'}
          </button>
          <button type="button" onClick={() => { cycle.edit(); change(exampleLife()); }}>
            {en ? 'Load hypothetical example' : 'Cargar ejemplo hipotético'}
          </button>
        </div>
        {submitted && parsed.errors.length > 0 && (
          <p role="alert" className={styles.error}>
            {en
              ? 'Check required and marked fields, and confirm the debt-repayment adjustment. Use non-negative amounts with up to two decimals, a whole horizon from 0 to 100 years and totals no greater than €1 billion.'
              : 'Revisa campos obligatorios y marcados y confirma el ajuste de cuotas de deuda. Usa importes no negativos con hasta dos decimales, horizonte entero de 0 a 100 años y totales no superiores a 1.000 millones de euros.'}
          </p>
        )}
      </form>
      <p role="status" className={styles.help}>
        {result
          ? en
            ? 'Estimate ready. Results below.'
            : 'Estimación preparada. Resultados a continuación.'
          : en
            ? 'Enter shortfall and horizon, then calculate.'
            : 'Introduce déficit y horizonte y después calcula.'}
      </p>
      {result && (
        <>
          <div ref={target} className={styles.result} data-decision-result>
            <h4>
              {en
                ? 'Your family protection estimate'
                : 'Tu estimación de protección familiar'}
            </h4>
            <p className={styles.emphasis}>
              {en
                ? 'Estimated protection gap'
                : 'Brecha de protección estimada'}
              <strong data-life-gap>{money(result.gap)}</strong>
            </p>
            <dl className={styles.totals}>
              {[
                [
                  en
                    ? 'Income shortfall over the horizon'
                    : 'Déficit de ingresos durante el horizonte',
                  result.income,
                ],
                [en ? 'Debts to clear' : 'Deudas a cancelar', result.debts],
                [en ? 'Education' : 'Educación', result.education],
                [
                  en ? 'Extraordinary costs' : 'Gastos extraordinarios',
                  result.extra,
                ],
                [
                  en ? 'Gross economic need' : 'Necesidad económica bruta',
                  result.gross,
                ],
                [
                  en
                    ? 'Applicable resources including loan cover'
                    : 'Recursos aplicables, incluido capital al préstamo',
                  result.resources,
                ],
                [
                  en
                    ? 'Loan-linked capital applied to debt'
                    : 'Capital vinculado aplicado a deuda',
                  result.linkedApplied,
                ],
                [
                  en
                    ? 'Loan-linked excess not deducted'
                    : 'Exceso vinculado no descontado',
                  result.linkedUnused,
                ],
              ].map(([label, v]) => (
                <div key={String(label)} style={{ display: 'contents' }}>
                  <dt>{label}</dt>
                  <dd>{money(Number(v))}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.help}>
              {en
                ? 'Resources are shown before clipping the gap at zero. Loan-linked capital is already included in applicable resources, not subtracted twice.'
                : 'Los recursos se muestran antes de limitar la brecha a cero. El capital vinculado ya está incluido en los recursos aplicables, no se resta dos veces.'}
            </p>
            <EvidenceTable
              title={
                en
                  ? 'Different protection horizons · same resources'
                  : 'Distintos horizontes · mismos recursos'
              }
              headers={[
                en ? 'Years' : 'Años',
                en ? 'Gross need' : 'Necesidad bruta',
                en ? 'Gap' : 'Brecha',
              ]}
              rows={result.horizons.map((h) => [
                String(h.years),
                money(h.gross),
                money(h.gap),
              ])}
            />
            <p>
              {en
                ? 'This estimate is not a binding recommendation or a promise of acceptance or claims payment. It models death cover only; incapacity requires a separate review.'
                : 'La estimación no es una recomendación vinculante ni garantiza aceptación o pago. Modela fallecimiento; la incapacidad requiere una revisión distinta.'}
            </p>
          </div>
          <DecisionActions locale={locale} target={target} />
        </>
      )}
    </section>
  );
}

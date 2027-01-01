'use client';
import { useToolCycle } from './use-tool-cycle';
import { useRef, useState } from 'react';
import {
  acts,
  emptyCopayInputs,
  exampleCopays,
  parseCopayComparison,
  copayCost,
  copayIntersections,
  type CopayInputs,
  type CopayOffer,
} from '@/lib/editorial-pilot/copay-comparison';
import {
  DecisionField,
  DecisionActions,
  decisionMoney,
} from './decision-fields';
import { EvidenceTable } from './editorial-blocks';
import type { PilotLocale } from '@/lib/editorial-pilot/registry';
import styles from './decision-tools.module.css';
const labels = {
  es: [
    'Medicina general',
    'Especialistas',
    'Urgencias',
    'Pruebas diagnósticas',
    'Sesiones o tratamientos',
    'Otros actos cubiertos',
  ],
  en: [
    'General practice',
    'Specialists',
    'Emergency care',
    'Diagnostic tests',
    'Sessions or treatments',
    'Other covered services',
  ],
};
function CostGraph({
  offers,
  locale,
}: {
  offers: [CopayOffer, CopayOffer];
  locale: PilotLocale;
}) {
  const en = locale === 'en',
    money = (n: number) => decisionMoney(locale, n);
  const values = [0, 50, 100, 150, 200, 250, 300].flatMap((x) =>
    offers.map((o) => copayCost(o, x).total),
  );
  const max = Math.max(...values, 100),
    y = (n: number) => 240 - (n / max) * 200;
  return (
    <svg
      className={styles.graph}
      viewBox="0 0 600 300"
      role="img"
      aria-labelledby="cost-graph-title cost-graph-description"
    >
      <title id="cost-graph-title">
        {en
          ? 'Annual cost by use, holding service mix fixed'
          : 'Coste anual según uso, manteniendo la mezcla de actos'}
      </title>
      <desc id="cost-graph-description">
        {en
          ? 'Solid line A, dashed line B. 0 to 3 times the entered annual use. Exact scenario totals appear in the following table.'
          : 'Línea continua A, discontinua B. De cero a tres veces el uso anual introducido. La tabla siguiente muestra los totales de los escenarios.'}
      </desc>
      <path d="M80 30V240H570" stroke="#7590a8" fill="none" />
      {[0, 0.5, 1].map((n) => (
        <g key={n}>
          <text x="72" y={y(max * n) + 4} textAnchor="end">
            {money(Math.round(max * n))}
          </text>
          <path d={`M80 ${y(max * n)}H570`} stroke="#d7e2e8" />
        </g>
      ))}
      {[0, 1, 2, 3].map((n) => (
        <text key={n} x={80 + n * 160} y="262" textAnchor="middle">
          {n}×
        </text>
      ))}
      {offers.map((offer, i) => (
        <polyline
          key={i}
          points={Array.from(
            { length: 61 },
            (_, n) => `${80 + n * 8},${y(copayCost(offer, n * 5).total)}`,
          ).join(' ')}
          fill="none"
          stroke={i ? '#137c72' : '#0b2e6b'}
          strokeWidth="3"
          strokeDasharray={i ? '8 5' : undefined}
        />
      ))}
      <text x="85" y="20">
        A ━
      </text>
      <text x="155" y="20">
        B ┄
      </text>
      <text x="325" y="285" textAnchor="middle">
        {en
          ? 'Multiple of your annual use scenario'
          : 'Múltiplo de tu escenario anual de uso'}
      </text>
    </svg>
  );
}
export function CopayComparator({ locale }: { locale: PilotLocale }) {
  const cycle = useToolCycle('copays', locale);
  const en = locale === 'en';
  const [input, setInput] = useState<CopayInputs>(emptyCopayInputs);
  const [submitted, setSubmitted] = useState(false);
  const target = useRef<HTMLDivElement>(null);
  const parsed = parseCopayComparison(input),
    result = submitted ? parsed.result : null;
  const money = (v: number) => decisionMoney(locale, v),
    change = (next: CopayInputs) => {
      setInput(next);
      setSubmitted(false);
    };
  const offerChange = (i: number, key: string, value: string) => {
    const offers = [...input.offers] as CopayInputs['offers'];
    offers[i] = { ...offers[i], [key]: value };
    change({ ...input, offers });
  };
  const invalid = (id: string) => submitted && parsed.errors.includes(id);
  const cross = result ? copayIntersections(...result) : null;
  return (
    <section
      className={styles.tool}
      data-decision-tool="copays"
      aria-labelledby="copays-title"
    >
      <h3 id="copays-title">
        {en
          ? 'Compare two health insurance quotes'
          : 'Compara dos presupuestos de salud'}
      </h3>
      <p className={styles.help}>
        {en
          ? 'One insured person and a comparable full year. Fields begin empty. No figures or usage are transmitted. Blank optional outside costs and detailed frequencies count as zero. A blank cap means no cap; enter 0 only for a genuine zero cap.'
          : 'Una persona asegurada y un año completo comparable. Los campos empiezan vacíos. No se transmiten importes ni frecuencias. Gastos externos opcionales y frecuencias detalladas vacíos cuentan como cero. Límite vacío significa sin tope; escribe 0 solo para un tope real de cero.'}
      </p>
      <noscript>
        <p>
          {en
            ? 'On paper: annual premium + minimum of eligible charges and cap, if any + outside costs. Repeat for each person.'
            : 'En papel: prima anual + mínimo entre copagos elegibles y tope, si existe + gastos fuera del límite. Repite por persona.'}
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
        <div className={styles.field}>
          <label htmlFor="copays-mode">
            {en ? 'Comparison mode' : 'Modo de comparación'}
          </label>
          <select
            id="copays-mode"
            value={input.mode}
            onChange={(e) =>
              change({ ...input, mode: e.target.value as CopayInputs['mode'] })
            }
          >
            <option value="simple">
              {en
                ? 'Simple · estimated annual charges'
                : 'Sencillo · gasto anual estimado'}
            </option>
            <option value="detailed">
              {en
                ? 'Detailed · services and rates'
                : 'Detallado · actos e importes'}
            </option>
          </select>
        </div>
        {input.mode === 'detailed' && (
          <fieldset>
            <legend>
              {en
                ? 'Annual use · same person and acts for both quotes'
                : 'Uso anual · misma persona y actos en ambas ofertas'}
            </legend>
            <div className={styles.grid}>
              {acts.map((act, i) => (
                <DecisionField
                  key={act}
                  id={`count-${act}`}
                  label={`${labels[locale][i]} · ${en ? 'number of acts' : 'número de actos'}`}
                  value={input.counts[act] ?? ''}
                  integer
                  invalid={invalid(`count-${act}`)}
                  onChange={(v) =>
                    change({ ...input, counts: { ...input.counts, [act]: v } })
                  }
                />
              ))}
            </div>
          </fieldset>
        )}
        {input.offers.map((offer, i) => (
          <fieldset key={i}>
            <legend>
              {en ? 'Offer' : 'Oferta'} {i ? 'B' : 'A'}
            </legend>
            <div className={styles.grid}>
              <DecisionField
                id={`offer-${i}-premium`}
                label={
                  en ? 'Premium · EUR (required)' : 'Prima · EUR (obligatoria)'
                }
                value={offer.premium ?? ''}
                invalid={invalid(`offer-${i}-premium`)}
                onChange={(v) => offerChange(i, 'premium', v)}
              />
              <div className={styles.field}>
                <label htmlFor={`offer-${i}-period`}>
                  {en ? 'Premium period' : 'Periodo de la prima'}
                </label>
                <select
                  id={`offer-${i}-period`}
                  value={offer.period}
                  onChange={(e) => offerChange(i, 'period', e.target.value)}
                >
                  <option value="monthly">{en ? 'Monthly' : 'Mensual'}</option>
                  <option value="annual">{en ? 'Annual' : 'Anual'}</option>
                </select>
              </div>
            </div>
            {input.mode === 'simple' ? (
              <DecisionField
                id={`offer-${i}-eligible`}
                label={
                  en
                    ? 'Estimated annual eligible copayments · EUR (enter 0 if none)'
                    : 'Copagos anuales elegibles estimados · EUR (0 si no existen)'
                }
                value={offer.eligible ?? ''}
                invalid={invalid(`offer-${i}-eligible`)}
                onChange={(v) => offerChange(i, 'eligible', v)}
              />
            ) : (
              <details>
                <summary>
                  {en
                    ? 'Set rates and cap eligibility for these services'
                    : 'Configurar importes y cómputo de los actos'}
                </summary>
                <div>
                  {acts.map((act, j) => (
                    <div key={act}>
                      <DecisionField
                        id={`offer-${i}-${act}`}
                        label={`${labels[locale][j]} · EUR/${en ? 'act' : 'acto'}`}
                        value={offer.rates[act] ?? ''}
                        invalid={invalid(`offer-${i}-${act}`)}
                        onChange={(v) => {
                          const offers = [
                            ...input.offers,
                          ] as CopayInputs['offers'];
                          offers[i] = {
                            ...offer,
                            rates: { ...offer.rates, [act]: v },
                          };
                          change({ ...input, offers });
                        }}
                      />
                      <label className={styles.check}>
                        <input
                          type="checkbox"
                          checked={!!offer.capped[act]}
                          onChange={(e) => {
                            const offers = [
                              ...input.offers,
                            ] as CopayInputs['offers'];
                            offers[i] = {
                              ...offer,
                              capped: {
                                ...offer.capped,
                                [act]: e.target.checked,
                              },
                            };
                            change({ ...input, offers });
                          }}
                        />
                        {labels[locale][j]} ·{' '}
                        {en
                          ? 'counts towards this cap (confirm in the quote)'
                          : 'computa para este tope (confirmar en la oferta)'}
                      </label>
                    </div>
                  ))}
                </div>
              </details>
            )}
            <div className={styles.grid}>
              <DecisionField
                id={`offer-${i}-cap`}
                label={
                  en
                    ? 'Individual annual cap · EUR (optional)'
                    : 'Tope anual individual · EUR (opcional)'
                }
                value={offer.cap ?? ''}
                invalid={invalid(`offer-${i}-cap`)}
                onChange={(v) => offerChange(i, 'cap', v)}
              />
              <DecisionField
                id={`offer-${i}-outside`}
                label={
                  en
                    ? 'Additional annual costs outside the cap · EUR'
                    : 'Otros gastos anuales fuera del tope · EUR'
                }
                value={offer.outside ?? ''}
                invalid={invalid(`offer-${i}-outside`)}
                onChange={(v) => offerChange(i, 'outside', v)}
              />
            </div>
            <p className={styles.help}>
              {en
                ? 'In detailed mode, additional outside costs are added to charges from unselected categories. Do not enter the same cost twice.'
                : 'En modo detallado se suman los gastos externos adicionales a los actos no marcados. No repitas el mismo gasto en ambos sitios.'}
            </p>
          </fieldset>
        ))}
        <div className={styles.actions}>
          <button type="submit">
            {en ? 'Compare costs' : 'Comparar costes'}
          </button>
          <button type="button" onClick={() => { cycle.reset(); change(emptyCopayInputs()); }}>
            {en ? 'Reset' : 'Reiniciar'}
          </button>
          <button type="button" onClick={() => { cycle.edit(); change(exampleCopays()); }}>
            {en ? 'Load hypothetical example' : 'Cargar ejemplo hipotético'}
          </button>
        </div>
        {submitted && parsed.errors.length > 0 && (
          <p role="alert" className={styles.error}>
            {en
              ? 'Check the required and marked fields. Use non-negative EUR amounts with up to two decimals and whole service counts. Amounts or totals above €1 billion are outside this planning tool.'
              : 'Revisa los campos obligatorios y marcados. Usa importes no negativos con hasta dos decimales y actos enteros. Los importes o totales superiores a 1.000 millones de euros exceden el alcance de esta herramienta.'}
          </p>
        )}
      </form>
      <p role="status" className={styles.help}>
        {result
          ? en
            ? 'Comparison ready. Results below.'
            : 'Comparación preparada. Resultados a continuación.'
          : en
            ? 'Complete both quotes and select Compare costs.'
            : 'Completa ambas ofertas y pulsa Comparar costes.'}
      </p>
      {result && (
        <>
          <div ref={target} className={styles.result} data-decision-result>
            <h4>
              {en
                ? 'Your cost comparison · one person'
                : 'Tu comparación de costes · una persona'}
            </h4>
            {result.map((o, i) => {
              const c = copayCost(o);
              return (
                <div key={i}>
                  <h4>
                    {en ? 'Offer' : 'Oferta'} {i ? 'B' : 'A'}
                  </h4>
                  <dl className={styles.totals}>
                    {[
                      [en ? 'Annual premium' : 'Prima anual', c.premium],
                      [
                        en
                          ? 'Eligible charges before cap'
                          : 'Copagos elegibles antes del tope',
                        c.beforeCap,
                      ],
                      [
                        en
                          ? 'Effective eligible charges'
                          : 'Copagos elegibles efectivos',
                        c.effective,
                      ],
                      [en ? 'Outside the cap' : 'Fuera del límite', c.outside],
                      [
                        en
                          ? 'Comparable annual total'
                          : 'Coste anual total comparable',
                        c.total,
                      ],
                    ].map(([label, v]) => (
                      <div key={String(label)} style={{ display: 'contents' }}>
                        <dt>{label}</dt>
                        <dd>{money(Number(v))}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className={styles.help}>
                    {c.limitedMaximum === null
                      ? en
                        ? 'No maximum for eligible components entered.'
                        : 'No se ha indicado máximo para los componentes elegibles.'
                      : `${en ? 'Premium + maximum limited charges' : 'Prima + máximo de componentes limitados'}: ${money(c.limitedMaximum)}. ${en ? 'Outside costs are additional.' : 'Los gastos externos se añaden aparte.'}`}
                  </p>
                </div>
              );
            })}
            <p className={styles.emphasis}>
              {en
                ? 'Difference A − B at your expected use'
                : 'Diferencia A − B con tu uso previsto'}
              <strong data-cost-difference>
                {money(copayCost(result[0]).total - copayCost(result[1]).total)}
              </strong>
            </p>
            <p>
              {en
                ? 'Break-even under this fixed mix of services'
                : 'Equilibrio con esta mezcla constante de actos'}
              :{' '}
              {cross!.points.length
                ? cross!.points
                    .map(
                      (x) =>
                        `${new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format(x)}×`,
                    )
                    .join(' · ')
                : cross!.intervals.length
                  ? ''
                  : en
                    ? 'no crossing exists.'
                    : 'no existe cruce.'}
            </p>
            {cross!.intervals.map((range, i) => (
              <p key={i}>
                {en
                  ? 'Equal costs over a range of use'
                  : 'Costes iguales en un tramo de uso'}
                : {range.from.toFixed(3)}× —{' '}
                {range.to === null ? '∞' : range.to.toFixed(3) + '×'}.
              </p>
            ))}
            <p className={styles.help}>
              {en
                ? 'Crossings are indicative utilisation factors, not universal numbers of appointments. Both curves depend on your rates, cap eligibility and service mix; actual billing is rounded by the insurer. No product is automatically recommended.'
                : 'Los cruces son factores orientativos de utilización, no un número universal de consultas. Ambas curvas dependen de importes, cómputo y mezcla de actos; la compañía aplica su facturación y redondeos. No se recomienda automáticamente un producto.'}
            </p>
            <CostGraph offers={result} locale={locale} />
            <EvidenceTable
              title={
                en
                  ? 'Use scenarios · same mix'
                  : 'Escenarios de uso · misma mezcla'
              }
              headers={[en ? 'Use' : 'Uso', 'A', 'B']}
              rows={[50, 100, 200].map((x, i) => [
                `${[en ? 'Low' : 'Bajo', en ? 'Expected' : 'Previsto', en ? 'High' : 'Alto'][i]} · ${x}%`,
                ...result.map((o) => money(copayCost(o, x).total)),
              ])}
            />
          </div>
          <DecisionActions locale={locale} target={target} />
        </>
      )}
    </section>
  );
}

"use client";
import { trackPilotEvent } from "@/lib/editorial-pilot/analytics";
import { useRef, useState } from "react";
import { DecisionActions, decisionMoney } from "./decision-fields";
import {
  fifthFields,
  internationalFields,
  emptyFifth,
  parseFifth,
  compareMortgage,
  compareSingle,
  fifthGuidance,
  w,
  type FifthId,
  type FifthLocale,
  type Field,
  type FormValues,
} from "@/lib/editorial-pilot/fifth-models";
import styles from "./decision-tools.module.css";
import fifthStyles from "./fifth-tools.module.css";
const titles = {
  mortgage: [
    "Compara hipoteca y seguro de vida",
    "Compare your mortgage and life insurance",
  ],
  return: [
    "Organiza la cobertura de tu regreso",
    "Plan healthcare for your return",
  ],
  international: [
    "Compara dos ofertas internacionales",
    "Compare two international offers",
  ],
  job: [
    "Prepara la continuidad de tu seguro",
    "Plan continuity of your health cover",
  ],
  single: [
    "Compara desembolsos de decesos",
    "Compare funeral insurance payments",
  ],
  landlord: [
    "Revisa la protección del arrendador",
    "Review your landlord protection",
  ],
} as const;
export function FifthTool({
  id,
  locale,
}: {
  id: FifthId;
  locale: FifthLocale;
}) {
  const started = useRef(false);
  const [input, setInput] = useState<FormValues>(() => emptyFifth(id)),
    [submitted, setSubmitted] = useState(false),
    target = useRef<HTMLDivElement>(null),
    en = locale === "en";
  const parsed = parseFifth(id, input),
    mortgage = id === "mortgage" ? compareMortgage(input) : null,
    single = id === "single" ? compareSingle(input) : null;
  const errors = mortgage?.errors ?? single?.errors ?? parsed.errors;
  const valid = submitted && errors.length === 0;
  const advice =
    (id === "return" || id === "job" || id === "landlord") && valid
      ? fifthGuidance(id, input, locale)
      : null;
  const money = (c: number) => decisionMoney(locale, c);
  function field(f: Field) {
    return (
      <div className={styles.field} key={f.key}>
        <label htmlFor={`fifth-${f.key}`}>
          {w(f.label, locale)}
          {f.optional ? (en ? " (optional)" : " (opcional)") : ""}
        </label>
        {f.options ? (
          <select
            id={`fifth-${f.key}`}
            value={input[f.key]}
            aria-invalid={submitted && errors.includes(f.key)}
            onChange={(e) => change(f.key, e.target.value)}
          >
            <option value="">
              {en ? "Choose an option" : "Selecciona una opción"}
            </option>
            {f.options.map((o) => (
              <option key={o[0]} value={o[0]}>
                {o[en ? 2 : 1]}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={`fifth-${f.key}`}
            type={f.kind === "date" ? "date" : "text"}
            inputMode={
              f.kind === "text" || f.kind === "date"
                ? undefined
                : f.kind === "integer"
                  ? "numeric"
                  : "decimal"
            }
            value={input[f.key]}
            maxLength={f.kind === "text" ? 240 : undefined}
            aria-invalid={submitted && errors.includes(f.key)}
            onChange={(e) => change(f.key, e.target.value)}
          />
        )}
      </div>
    );
  }
  function change(k: string, v: string) {
    if (!started.current) {
      trackPilotEvent("tool_start", id, locale);
      started.current = true;
    }
    setInput((x) => ({ ...x, [k]: v }));
    setSubmitted(false);
  }
  return (
    <section
      className={styles.tool}
      id="fifth-tool"
      data-fifth-tool={id}
      aria-labelledby="fifth-tool-title"
    >
      <h3 id="fifth-tool-title">{w(titles[id], locale)}</h3>
      <p className={styles.help}>
        {en
          ? "Your entries stay in this browser. No registration or personal details. Results support a conversation, not an insurance or legal decision."
          : "Tus datos permanecen en este navegador. Sin registro ni datos identificativos. El resultado apoya una consulta, no decide admisión ni derechos."}
      </p>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
          if (errors.length === 0) trackPilotEvent("tool_complete", id, locale);
        }}
      >
        {id === "international" ? (
          ["a", "b"].map((offer, i) => (
            <fieldset key={offer}>
              <legend>
                {en ? "Offer" : "Oferta"} {i + 1}
              </legend>
              <div className={styles.grid}>
                {internationalFields
                  .slice(0, 5)
                  .map((f) => field({ ...f, key: `${offer}-${f.key}` }))}
              </div>
              <details>
                <summary>
                  {en
                    ? "Limits, reimbursement and assistance"
                    : "Límites, reembolso y asistencia"}
                </summary>
                <div className={styles.grid}>
                  {internationalFields
                    .slice(5)
                    .map((f) => field({ ...f, key: `${offer}-${f.key}` }))}
                </div>
              </details>
            </fieldset>
          ))
        ) : (
          <>
            <div className={styles.grid}>
              {fifthFields[id].filter((f) => !f.optional).map(field)}
            </div>
            {fifthFields[id].some((f) => f.optional) && (
              <details>
                <summary>
                  {en
                    ? "Additional costs and explicit assumptions"
                    : "Costes adicionales e hipótesis explícitas"}
                </summary>
                <div className={styles.grid}>
                  {fifthFields[id].filter((f) => f.optional).map(field)}
                </div>
              </details>
            )}
          </>
        )}
        <div className={styles.actions}>
          <button type="submit">
            {en ? "Prepare result" : "Preparar resultado"}
          </button>
          <button
            type="button"
            onClick={() => {
              setInput(emptyFifth(id));
              setSubmitted(false);
            }}
          >
            {en ? "Reset" : "Reiniciar"}
          </button>
          {(id === "mortgage" || id === "single") && (
            <button
              type="button"
              onClick={() => {
                setInput(
                  id === "mortgage"
                    ? {
                        capital: "150000",
                        months: "240",
                        rate: "3",
                        discount: "0.3",
                        currentPremium: "600",
                        alternativePremium: "250",
                        costs: "0",
                        horizon: "60",
                        growthCurrent: "0",
                        growthAlternative: "0",
                      }
                    : {
                        single: "5000",
                        periodic: "30",
                        period: "month",
                        growth: "2",
                        singleExtras: "0",
                        periodicExtras: "0",
                        capitalA: "5000",
                        capitalB: "5000",
                        years: "15",
                      },
                );
                setSubmitted(false);
              }}
            >
              {en ? "Load hypothetical example" : "Cargar ejemplo hipotético"}
            </button>
          )}
        </div>
      </form>
      {submitted && errors.length > 0 && (
        <p role="alert">
          {en
            ? "Complete or correct the marked fields. Use non-negative amounts and valid dates."
            : "Completa o corrige los campos marcados. Utiliza importes no negativos y fechas válidas."}
        </p>
      )}
      <div
        ref={target}
        role="status"
        aria-live="polite"
        className={styles.result}
      >
        {valid && (
          <>
            <h4>
              {en
                ? "Your comparison and next steps"
                : "Tu comparación y siguientes pasos"}
            </h4>
            {mortgage?.result &&
              (() => {
                const r = mortgage.result;
                return (
                  <>
                    <p>
                      {en ? "Compared months" : "Meses comparados"}: {r.horizon}
                    </p>
                    <div
                      className={fifthStyles.tableScroll}
                      tabIndex={0}
                      role="region"
                      aria-label={
                        en
                          ? "Comparison table, scroll horizontally"
                          : "Tabla comparativa, desplazamiento horizontal"
                      }
                    >
                      <table>
                        <caption>
                          {en
                            ? "Rounded monthly French amortisation; annual premiums paid at each anniversary."
                            : "Amortización francesa mensual redondeada; primas anuales pagadas en cada aniversario."}
                        </caption>
                        <thead>
                          <tr>
                            {[
                              en ? "Component" : "Concepto",
                              en ? "Current" : "Actual",
                              en ? "Discount kept" : "Conserva bonificación",
                              en ? "Discount lost" : "Pierde bonificación",
                            ].map((s) => (
                              <th key={s}>{s}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            [
                              en ? "Monthly payment" : "Cuota mensual",
                              r.current.payment,
                              ...r.scenarios.map((s) => s.loan.payment),
                            ],
                            [
                              en ? "Interest" : "Intereses",
                              r.current.interest,
                              ...r.scenarios.map((s) => s.loan.interest),
                            ],
                            [
                              en ? "Principal repaid" : "Capital amortizado",
                              r.current.principal,
                              ...r.scenarios.map((s) => s.loan.principal),
                            ],
                            [
                              en ? "Remaining balance" : "Saldo pendiente",
                              r.current.balance,
                              ...r.scenarios.map((s) => s.loan.balance),
                            ],
                            [
                              en ? "Premiums paid" : "Primas pagadas",
                              r.currentPremium.paid,
                              ...r.scenarios.map((s) => s.premiums.paid),
                            ],
                            [
                              en
                                ? "Premiums allocated to horizon"
                                : "Primas imputadas al horizonte",
                              r.currentPremium.accrued,
                              ...r.scenarios.map((s) => s.premiums.accrued),
                            ],
                            [
                              en ? "Total cash paid" : "Desembolso total",
                              r.currentCash,
                              ...r.scenarios.map((s) => s.cash),
                            ],
                            [
                              en
                                ? "Economic cost: interest + allocated premiums + other costs"
                                : "Coste económico: intereses + primas imputadas + otros costes",
                              r.currentEconomic,
                              ...r.scenarios.map((s) => s.economic),
                            ],
                            [
                              en
                                ? "Economic saving vs current"
                                : "Ahorro económico frente a actual",
                              0,
                              ...r.scenarios.map((s) => s.saving),
                            ],
                          ].map(([label, ...values]) => (
                            <tr key={String(label)}>
                              <th scope="row">{label}</th>
                              {values.map((v, i) => (
                                <td key={i}>{money(Number(v))}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {r.scenarios.map((s, i) => (
                      <p key={i}>
                        {i === 0
                          ? en
                            ? "Discount kept"
                            : "Bonificación conservada"
                          : en
                            ? "Discount lost"
                            : "Bonificación perdida"}
                        :{" "}
                        {en
                          ? "maximum first-year annual alternative premium at break-even"
                          : "prima alternativa anual inicial máxima en el umbral de equilibrio"}
                        :{" "}
                        {s.breakEvenAnnual === null
                          ? en
                            ? "No non-negative premium reaches equality under these assumptions."
                            : "No existe una prima no negativa que alcance la igualdad con estas hipótesis."
                          : money(s.breakEvenAnnual)}
                        .
                      </p>
                    ))}
                    <p>
                      {en
                        ? "Positive saving means lower economic cost under the entered assumptions. Principal repayment builds equity; it is cash outflow, not an insurance cost. Fixed rates are held constant; variable or mixed future rates are assumptions. Premium increases are hypothetical. This model does not value financed single-premium refunds or determine which discount may lawfully change."
                        : "Ahorro positivo significa menor coste económico bajo las hipótesis introducidas. Amortizar capital reduce deuda; es salida de dinero, no coste del seguro. El TIN se mantiene constante; los tipos futuros de variables o mixtas son hipótesis. La evolución de primas es hipotética. No se valoran extornos de primas únicas financiadas ni se determina qué bonificación puede modificarse legalmente."}
                    </p>
                  </>
                );
              })()}
            {single?.result &&
              (() => {
                const r = single.result,
                  max = Math.max(
                    1,
                    ...r.rows.flatMap((x) => [x.single, x.periodic]),
                  );
                return (
                  <>
                    <p>
                      {en ? "Service capital" : "Capital de servicio"}: A{" "}
                      {money(r.capitalA)} · B {money(r.capitalB)}.{" "}
                      {en
                        ? "Different capital and guarantees are not made equivalent by this calculation."
                        : "El cálculo no equipara capitales ni garantías diferentes."}
                    </p>
                    <svg
                      viewBox="0 0 640 230"
                      role="img"
                      aria-labelledby="single-chart-title"
                      style={{ width: "100%", maxWidth: 640 }}
                    >
                      <title id="single-chart-title">
                        {en
                          ? "Cumulative payments: teal single premium, blue periodic premium. Values in the table."
                          : "Desembolsos acumulados: verde prima única, azul periódica. Valores en la tabla."}
                      </title>
                      {(["single", "periodic"] as const).map((key, i) => (
                        <polyline
                          key={key}
                          fill="none"
                          stroke={i ? "#0b2e6b" : "#087e86"}
                          strokeWidth="3"
                          points={r.rows
                            .map(
                              (v, j) =>
                                `${25 + (j * 590) / Math.max(1, r.rows.length - 1)},${210 - (v[key] / max) * 190}`,
                            )
                            .join(" ")}
                        />
                      ))}
                    </svg>
                    <div
                      className={fifthStyles.tableScroll}
                      tabIndex={0}
                      role="region"
                      aria-label={
                        en
                          ? "Comparison table, scroll horizontally"
                          : "Tabla comparativa, desplazamiento horizontal"
                      }
                    >
                      <table>
                        <caption>
                          {en
                            ? "Cumulative payments; annual increases apply only to the base periodic premium. Extras stay constant."
                            : "Desembolsos acumulados; la evolución anual afecta solo a la prima periódica base. Complementos constantes."}
                        </caption>
                        <thead>
                          <tr>
                            <th>{en ? "Year" : "Año"}</th>
                            <th>
                              {en
                                ? "Single premium + extras"
                                : "Única + complementos"}
                            </th>
                            <th>
                              {en
                                ? "Periodic + extras"
                                : "Periódica + complementos"}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {r.rows.map((row) => (
                            <tr key={row.year}>
                              <th scope="row">{row.year}</th>
                              <td>{money(row.single)}</td>
                              <td>{money(row.periodic)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p>
                      {r.firstCrossing
                        ? en
                          ? `First whole-year point at which periodic payments reach or exceed the single option: year ${r.firstCrossing}.`
                          : `Primer cierre anual en el que los pagos periódicos igualan o superan la opción única: año ${r.firstCrossing}.`
                        : en
                          ? "No crossing within the selected horizon."
                          : "No hay cruce en el horizonte elegido."}{" "}
                      {en
                        ? "This is not a forecast of life expectancy or a product recommendation. The comparison assumes both contracts remain in force; check how long extras are payable."
                        : "No es una previsión de esperanza de vida ni una recomendación de producto. Se supone que ambos contratos continúan en vigor; comprueba durante cuánto tiempo se pagan los complementos."}
                    </p>
                  </>
                );
              })()}
            {id === "international" && (
              <>
                <div
                  className={fifthStyles.tableScroll}
                  tabIndex={0}
                  role="region"
                  aria-label={
                    en
                      ? "Comparison table, scroll horizontally"
                      : "Tabla comparativa, desplazamiento horizontal"
                  }
                >
                  <table>
                    <caption>
                      {en
                        ? "User-entered terms to verify against both contracts"
                        : "Condiciones introducidas que deben contrastarse con ambos contratos"}
                    </caption>
                    <thead>
                      <tr>
                        <th>{en ? "Check" : "Comprobación"}</th>
                        <th>A</th>
                        <th>B</th>
                      </tr>
                    </thead>
                    <tbody>
                      {internationalFields.map((f) => (
                        <tr key={f.key}>
                          <th scope="row">{w(f.label, locale)}</th>
                          {["a", "b"].map((offer) => (
                            <td key={offer}>
                              {f.options
                                ? f.options.find(
                                    (o) => o[0] === input[`${offer}-${f.key}`],
                                  )?.[en ? 2 : 1]
                                : f.kind === "money"
                                  ? money(
                                      Number(
                                        parsed.values[`${offer}-${f.key}`],
                                      ),
                                    )
                                  : input[`${offer}-${f.key}`]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  {en
                    ? "A reimbursement percentage does not establish a payable amount: eligible expense, deductible order, sublimits, authorisations and exclusions must also be known. No treatment reimbursement is calculated or guaranteed. Confirm residence and all destinations, including the US if relevant."
                    : "Un porcentaje no determina un reembolso: faltan gasto elegible, orden de franquicias, sublímites, autorizaciones y exclusiones. No se calcula ni garantiza el reembolso de un tratamiento. Confirma residencia y todos los destinos, incluidos Estados Unidos cuando proceda."}
                </p>
              </>
            )}
            {advice && (
              <>
                <ul>
                  {advice.summary.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <ol>
                  {advice.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                {advice.timeline.length > 0 && (
                  <>
                    <h4>
                      {en
                        ? "Suggested preparation dates"
                        : "Fechas recomendadas de preparación"}
                    </h4>
                    <p>
                      {en
                        ? "Planning reminders only: no administrative deadlines or adjustments for weekends and public holidays."
                        : "Solo recordatorios de planificación: sin plazos administrativos ni ajuste de festivos o días inhábiles."}
                    </p>
                    <ol>
                      {advice.timeline.map((t) => (
                        <li key={t.date}>
                          <time dateTime={t.date}>
                            {new Intl.DateTimeFormat(en ? "en-GB" : "es-ES", {
                              dateStyle: "long",
                              timeZone: "UTC",
                            }).format(new Date(t.date + "T00:00:00Z"))}
                          </time>
                          : {t.label}
                        </li>
                      ))}
                    </ol>
                  </>
                )}
                {advice.links.map((link) => (
                  <p key={link.url}>
                    <a href={link.url} rel="noopener noreferrer">
                      {link.label}
                    </a>
                  </p>
                ))}
              </>
            )}
          </>
        )}
      </div>
      {valid && <DecisionActions locale={locale} target={target} />}
      <noscript>
        <p>
          {en
            ? "The guide, comparison tables and downloadable checklist remain available. Interactive calculations require JavaScript."
            : "La guía, comparativas y checklist descargable siguen disponibles. Los cálculos interactivos requieren JavaScript."}
        </p>
      </noscript>
    </section>
  );
}

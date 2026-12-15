"use client";
import { useRef, useState } from "react";
import { DecisionActions, decisionMoney } from "./decision-fields";
import { trackPilotEvent } from "@/lib/editorial-pilot/analytics";
import {
  sixthFields,
  incomeFields,
  fieldsFor,
  emptySixth,
  pairText,
  sixthTitles,
  type SixthId,
  type SixthLocale,
  type SixthField,
  type SixthValues,
} from "@/lib/editorial-pilot/sixth-fields";
import {
  sixthGuidance,
  sixthErrors,
} from "@/lib/editorial-pilot/sixth-guidance";
import {
  parseIncome,
  incomeProjection,
  incomeExample,
} from "@/lib/editorial-pilot/income-gap";
import styles from "./decision-tools.module.css";
import tables from "./fifth-tools.module.css";
export function SixthTool({
  id,
  locale,
}: {
  id: SixthId;
  locale: SixthLocale;
}) {
  const en = locale === "en",
    started = useRef(false),
    target = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState<SixthValues>(() => emptySixth(id)),
    [submitted, setSubmitted] = useState(false),
    [advanced, setAdvanced] = useState(false),
    [example, setExample] = useState(false);
  const parsed = id === "income" ? parseIncome(input) : null,
    errors =
      parsed?.errors ?? sixthErrors(id as Exclude<SixthId, "income">, input),
    valid = submitted && errors.length === 0;
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Madrid",
  }).format(new Date());
  const guidance =
    valid && id !== "income" ? sixthGuidance(id, input, locale, today) : null;
  const projection =
    valid && parsed?.value ? incomeProjection(parsed.value) : null;
  const money = (c: number) => decisionMoney(locale, c),
    date = (raw: string) =>
      new Intl.DateTimeFormat(en ? "en-GB" : "es-ES", {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(new Date(raw + "T12:00:00Z"));
  function change(key: string, value: string) {
    if (!started.current) {
      trackPilotEvent("tool_start", id, locale);
      started.current = true;
    }
    setInput((x) => ({ ...x, [key]: value }));
    setSubmitted(false);
    setExample(false);
  }
  function field(f: SixthField) {
    return (
      <div className={styles.field} key={f.key}>
        <label htmlFor={"sixth-" + f.key}>
          {pairText(f.label, locale)}
          {f.optional ? (en ? " (optional)" : " (opcional)") : ""}
        </label>
        {f.options ? (
          <select
            id={"sixth-" + f.key}
            value={input[f.key]}
            aria-invalid={submitted && errors.includes(f.key)}
            aria-describedby={f.help ? "sixth-help-" + f.key : undefined}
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
            id={"sixth-" + f.key}
            type={f.kind === "date" ? "date" : "text"}
            inputMode={
              f.kind === "date"
                ? undefined
                : f.kind === "integer"
                  ? "numeric"
                  : "decimal"
            }
            value={input[f.key]}
            aria-invalid={submitted && errors.includes(f.key)}
            aria-describedby={f.help ? "sixth-help-" + f.key : undefined}
            onChange={(e) => change(f.key, e.target.value)}
          />
        )}
        {f.help && (
          <p id={"sixth-help-" + f.key} className={styles.help}>
            {pairText(f.help, locale)}
          </p>
        )}
      </div>
    );
  }
  const main = fieldsFor(id).filter((f) => !f.group),
    base = id === "business" ? main.slice(0, 4) : main,
    more =
      id === "business"
        ? main.slice(4)
        : incomeFields.filter((f) => f.group === "advanced");
  return (
    <section
      id="sixth-tool"
      data-sixth-tool={id}
      className={styles.tool}
      aria-labelledby="sixth-tool-title"
    >
      <h3 id="sixth-tool-title">{pairText(sixthTitles[id], locale)}</h3>
      <p className={styles.help}>
        {en
          ? "No registration, identifying details or medical information. Entries remain in this browser; no automatic transmission. Results support a discussion, not an acceptance or eligibility decision."
          : "Sin registro, datos identificativos o información médica. Las respuestas permanecen en este navegador y no se transmiten automáticamente. El resultado orienta una consulta, no decide admisión ni elegibilidad."}
      </p>
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
          if (errors.length) {
            setAdvanced(true);
            requestAnimationFrame(() =>
              document.getElementById("sixth-" + errors[0])?.focus(),
            );
          } else {
            trackPilotEvent("tool_complete", id, locale);
            requestAnimationFrame(() => target.current?.focus());
          }
        }}
      >
        <div className={styles.grid}>{base.map(field)}</div>
        {(id === "business" || id === "income") && (
          <details
            open={advanced}
            onToggle={(e) => setAdvanced(e.currentTarget.open)}
          >
            <summary>
              {id === "income"
                ? en
                  ? "Accrual and payment timing (required when a benefit is entered)"
                  : "Devengo y cobros (necesarios si introduces una prestación)"
                : en
                  ? "Complete premises, assets and dependency checks"
                  : "Completar comprobaciones de local, bienes y dependencias"}
            </summary>
            {id === "income" && (
              <p className={styles.help}>
                {en
                  ? "Day 1 is the first interruption day. Enter when each benefit starts accruing and its first receipt, then select a hypothetical receipt cycle. These are not official payment dates. Blank optional amounts count as zero."
                  : "El día 1 es el primer día de interrupción. Indica inicio de devengo y primer cobro de cada prestación, y una frecuencia hipotética. No son fechas oficiales de pago. Los importes opcionales en blanco cuentan como cero."}
              </p>
            )}
            <div className={styles.grid}>{more.map(field)}</div>
          </details>
        )}
        <div className={styles.actions}>
          <button type="submit">
            {en ? "Prepare result" : "Preparar resultado"}
          </button>
          <button
            type="button"
            onClick={() => {
              setInput(emptySixth(id));
              setSubmitted(false);
              setExample(false);
              setAdvanced(false);
            }}
          >
            {en ? "Reset" : "Reiniciar"}
          </button>
          {id === "income" && (
            <button
              type="button"
              onClick={() => {
                setInput({ ...incomeExample });
                setSubmitted(false);
                setAdvanced(true);
                setExample(true);
              }}
            >
              {en ? "Load hypothetical example" : "Cargar ejemplo hipotético"}
            </button>
          )}
        </div>
        {example && (
          <p role="status">
            {en
              ? "Hypothetical example loaded. These are not prices or recognised benefits."
              : "Ejemplo hipotético cargado. No son precios ni prestaciones reconocidas."}
          </p>
        )}
        {submitted && errors.length > 0 && (
          <p role="alert">
            {en
              ? "Complete or correct the marked fields, including benefit timing where applicable. Amounts must be non-negative with at most two decimal places."
              : "Completa o corrige los campos marcados, incluidos los cobros cuando procedan. Los importes deben ser no negativos y tener como máximo dos decimales."}
          </p>
        )}
      </form>
      {valid && (
        <div
          ref={target}
          tabIndex={-1}
          aria-live="polite"
          data-sixth-result
          className={styles.result}
        >
          <h4>
            {en ? "Your preparation result" : "Tu resultado de preparación"}
          </h4>
          {guidance && (
            <>
              <ul>
                {guidance.summary.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <ol>
                {guidance.steps.map((s) => (
                  <li key={s.key} data-step={s.key}>
                    <strong>{s.title}</strong>
                    <p>{s.text}</p>
                    {s.source && (
                      <a href={"#source-" + s.source}>
                        {en ? "Read the source" : "Consultar fuente"}
                      </a>
                    )}
                  </li>
                ))}
              </ol>
              {guidance.milestones.length > 0 && (
                <>
                  <p>
                    {en
                      ? "Planning reminders and base contractual references; no adjustment for holidays or non-working days. Confirm effective times and the applicable documents. No official administrative deadline is inferred."
                      : "Recordatorios de preparación y referencias contractuales base, sin ajuste de festivos o días inhábiles. Confirma horas de efecto y documentos aplicables. No se infieren plazos administrativos oficiales."}
                  </p>
                  <ol>
                    {guidance.milestones.map((m) => (
                      <li key={m.key} data-milestone={m.key}>
                        <time dateTime={m.date}>{date(m.date)}</time> —{" "}
                        {m.title}{" "}
                        <strong>
                          (
                          {m.kind === "planning"
                            ? en
                              ? "planning reminder"
                              : "recordatorio"
                            : m.kind === "contract"
                              ? en
                                ? "contractual reference"
                                : "referencia contractual"
                              : en
                                ? "reference date"
                                : "fecha de referencia"}
                          ;{" "}
                          {m.status === "past"
                            ? en
                              ? "past"
                              : "pasada"
                            : m.status === "soon"
                              ? en
                                ? "within 30 days"
                                : "en 30 días"
                              : en
                                ? "future"
                                : "futura"}
                          )
                        </strong>
                      </li>
                    ))}
                  </ol>
                </>
              )}
              {guidance.risks.length > 0 && (
                <div
                  className={tables.tableScroll}
                  role="region"
                  aria-label={
                    en
                      ? "Business risk matrix"
                      : "Matriz de riesgos empresariales"
                  }
                  tabIndex={0}
                >
                  <table>
                    <caption>
                      {en
                        ? "Needs to investigate, not certification or a policy recommendation"
                        : "Necesidades que estudiar, no certificación ni recomendación de póliza"}
                    </caption>
                    <thead>
                      <tr>
                        {(en
                          ? [
                              "Risk",
                              "Cover to explore",
                              "Requirement to check",
                              "Document",
                              "Question",
                            ]
                          : [
                              "Riesgo",
                              "Cobertura a estudiar",
                              "Obligación a comprobar",
                              "Documento",
                              "Pregunta",
                            ]
                        ).map((h) => (
                          <th key={h} scope="col">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {guidance.risks.map((r, i) => (
                        <tr key={i}>
                          <th scope="row">{r.risk}</th>
                          <td>{r.cover}</td>
                          <td>{r.obligation}</td>
                          <td>{r.document}</td>
                          <td>{r.question}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
          {projection && parsed?.value && (
            <>
              <p>
                {en
                  ? "Scenario assumes complete interruption and 30-day months. Net contribution is context, not added to expenses. Receipts follow your hypothetical schedule; accrued but unpaid benefits are shown separately."
                  : "El escenario supone interrupción completa y meses de 30 días. La aportación neta es contexto y no se suma a los gastos. Los cobros siguen tu calendario hipotético; los importes devengados pendientes se separan."}
              </p>
              <dl>
                {(
                  [
                    [
                      "normalNet",
                      en
                        ? "Normal net contribution over the period"
                        : "Aportación neta habitual del periodo",
                    ],
                    [
                      "netReduction",
                      en
                        ? "Hypothetical reduction after accrued replacement benefits"
                        : "Reducción hipotética tras prestaciones devengadas",
                    ],
                    [
                      "householdCosts",
                      en
                        ? "Accumulated household costs"
                        : "Gastos acumulados del hogar",
                    ],
                    [
                      "businessCosts",
                      en
                        ? "Continuing business costs"
                        : "Gastos del negocio que continúan",
                    ],
                    [
                      "expenses",
                      en
                        ? "Total essential expenses"
                        : "Gastos esenciales totales",
                    ],
                    [
                      "resources",
                      en
                        ? "Resources received during the period"
                        : "Recursos cobrados en el periodo",
                    ],
                    [
                      "unpaid",
                      en
                        ? "Accrued benefits not yet received"
                        : "Prestaciones devengadas pendientes de cobro",
                    ],
                    [
                      "beforeReserve",
                      en
                        ? "Final shortfall before reserves"
                        : "Déficit final antes de reservas",
                    ],
                    [
                      "afterReserve",
                      en
                        ? "Final shortfall after reserves"
                        : "Déficit final después de reservas",
                    ],
                    [
                      "peak",
                      en
                        ? "Peak cash shortfall before reserves"
                        : "Máximo déficit acumulado antes de reservas",
                    ],
                    [
                      "peakAfterReserve",
                      en
                        ? "Peak additional liquidity after reserves"
                        : "Liquidez máxima adicional tras reservas",
                    ],
                  ] as const
                ).map(([k, label]) => (
                  <div key={k}>
                    <dt>{label}</dt>
                    <dd data-income-output={k}>{money(projection[k])}</dd>
                  </div>
                ))}
              </dl>
              <p>
                {en
                  ? "Peak shortfall occurs on model day "
                  : "El máximo déficit aparece en el día del modelo "}
                {projection.peakDay}.{" "}
                {en
                  ? "This is not an automatically insurable sum."
                  : "No es un capital automáticamente contratable."}
              </p>
              <div
                className={tables.tableScroll}
                role="region"
                aria-label={
                  en ? "Duration scenarios" : "Escenarios de duración"
                }
                tabIndex={0}
              >
                <table>
                  <caption>
                    {en
                      ? "Same amounts and timing across different interruption lengths"
                      : "Mismos importes y cobros para distintas duraciones"}
                  </caption>
                  <thead>
                    <tr>
                      {(en
                        ? [
                            "Days",
                            "Expenses",
                            "Receipts",
                            "Final shortfall after reserve",
                            "Peak liquidity after reserve",
                          ]
                        : [
                            "Días",
                            "Gastos",
                            "Cobros",
                            "Déficit final tras reserva",
                            "Liquidez máxima tras reserva",
                          ]
                      ).map((h) => (
                        <th key={h} scope="col">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[...new Set([30, 60, 90, projection.days])]
                      .sort((a, b) => a - b)
                      .map((days) => {
                        const s = incomeProjection(parsed.value!, days);
                        return (
                          <tr key={days}>
                            <th scope="row">{days}</th>
                            <td>{money(s.expenses)}</td>
                            <td>{money(s.resources)}</td>
                            <td>{money(s.afterReserve)}</td>
                            <td>{money(s.peakAfterReserve)}</td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <DecisionActions locale={locale} target={target} />
        </div>
      )}
      <noscript>
        <p>
          {en
            ? "The article, comparisons, questions and downloadable checklist remain available. Enable JavaScript only to use this local planner."
            : "El artículo, las comparativas, las preguntas y la checklist siguen disponibles. Activa JavaScript solo para utilizar este orientador local."}
        </p>
      </noscript>
    </section>
  );
}

'use client';
import { useToolCycle } from './use-tool-cycle';
import { useRef, useState } from 'react';
import { DecisionActions, decisionMoney } from './decision-fields';
import { FourthContact } from './fourth-contact';
import {
  fourthQuestions,
  validSelections,
  passportGuidance,
  sportsGuidance,
  studyPlan,
  words,
  funeralFields,
  emptyFuneral,
  estimateFuneral,
  occupationBenefits,
  emptyOccupationOffer,
  compareOccupation,
  type FourthLocale,
  type FourthId,
  type SelectionInputs,
  type OccupationOffer,
  type OccupationBenefit,
  type BenefitState,
  type Words,
} from '@/lib/editorial-pilot/fourth-models';
import styles from './fourth-tools.module.css';
const toolTitles: Record<FourthId, Words> = {
  passport: [
    'Prepara tu consulta de seguro médico',
    'Prepare your health insurance enquiry',
  ],
  sports: [
    'Organiza la protección de tu práctica deportiva',
    'Plan protection for your sport',
  ],
  funeral: [
    'Prepara un presupuesto funerario por partidas',
    'Build a funeral budget by item',
  ],
  occupation: [
    'Compara dos garantías sin sumar promesas',
    'Compare two guarantees without adding promises',
  ],
  latam: [
    'Organiza tu preparación desde el país de origen',
    'Plan your preparations before leaving',
  ],
};
const emptyChoices = (id: 'passport' | 'sports' | 'latam') =>
  Object.fromEntries(
    fourthQuestions[id]
      .map((q) => [q.key, ''])
      .concat(id === 'latam' ? [['month', '']] : []),
  );
function Controls({
  locale,
  reset,
  example,
}: {
  locale: FourthLocale;
  reset: () => void;
  example?: () => void;
}) {
  const en = locale === 'en';
  return (
    <div className={styles.actions}>
      <button type="submit">
        {en ? 'Prepare my result' : 'Preparar mi resultado'}
      </button>
      <button type="button" onClick={reset}>
        {en ? 'Reset' : 'Reiniciar'}
      </button>
      {example && (
        <button type="button" onClick={example}>
          {en ? 'Load hypothetical example' : 'Cargar ejemplo hipotético'}
        </button>
      )}
    </div>
  );
}
function LocalNote({ locale }: { locale: FourthLocale }) {
  return (
    <p className={styles.intro}>
      {locale === 'en'
        ? 'Answers and calculations stay in this browser. No personal or medical details are needed. Results do not decide eligibility, acceptance or a claim.'
        : 'Las respuestas y cálculos permanecen en este navegador. No se necesitan datos personales ni médicos. El resultado no decide elegibilidad, admisión o cobertura de un siniestro.'}
    </p>
  );
}
function SelectTool({
  id,
  locale,
}: {
  id: 'passport' | 'sports' | 'latam';
  locale: FourthLocale;
}) {
  const cycle = useToolCycle(id, locale);
  const [input, setInput] = useState<SelectionInputs>(() => emptyChoices(id)),
    [submitted, setSubmitted] = useState(false),
    target = useRef<HTMLDivElement>(null),
    en = locale === 'en';
  const advice =
    id === 'passport'
      ? passportGuidance(input, locale)
      : id === 'sports'
        ? sportsGuidance(input, locale)
        : null;
  const plan = id === 'latam' ? studyPlan(input, locale) : null,
    result = submitted ? (id === 'latam' ? plan : advice) : null;
  function change(k: string, v: string) {
    setInput((current) => ({ ...current, [k]: v }));
    setSubmitted(false);
  }
  return (
    <section
      id="fourth-tool"
      className={styles.tool}
      aria-labelledby="fourth-tool-title"
      data-fourth-tool={id}
    >
      <h3 id="fourth-tool-title">{words(toolTitles[id], locale)}</h3>
      <LocalNote locale={locale} />
      <form
        onChangeCapture={cycle.edit}
        onSubmit={(e) => {
          e.preventDefault();
          if (id === 'latam' ? plan : advice) cycle.complete();
          setSubmitted(true);
        }}
        noValidate
      >
        <div className={styles.grid}>
          {fourthQuestions[id].map((q) => (
            <div className={styles.field} key={q.key}>
              <label htmlFor={`${id}-${q.key}`}>{words(q.label, locale)}</label>
              <select
                id={`${id}-${q.key}`}
                value={input[q.key]}
                onChange={(e) => change(q.key, e.target.value)}
                aria-invalid={
                  submitted &&
                  !validSelections(id, input) &&
                  !q.options.some((o) => o[0] === input[q.key])
                }
              >
                <option value="">
                  {en ? 'Choose an option' : 'Selecciona una opción'}
                </option>
                {q.options.map(([value, es, english]) => (
                  <option key={value} value={value}>
                    {en ? english : es}
                  </option>
                ))}
              </select>
            </div>
          ))}
          {id === 'latam' && (
            <div className={styles.field}>
              <label htmlFor="latam-month">
                {en ? 'Expected start month' : 'Mes previsto de inicio'}
              </label>
              <input
                id="latam-month"
                type="month"
                min="1900-01"
                max="2200-12"
                value={input.month}
                onChange={(e) => change('month', e.target.value)}
                aria-invalid={submitted && !plan}
              />
            </div>
          )}
        </div>
        <Controls
          locale={locale}
          reset={() => {
            cycle.reset();
            setInput(emptyChoices(id));
            setSubmitted(false);
          }}
        />
        {submitted && !result && (
          <p role="alert">
            {en
              ? 'Complete every selection and enter a valid start month if required.'
              : 'Completa todas las selecciones y, cuando proceda, un mes de inicio válido.'}
          </p>
        )}
      </form>
      <div aria-live="polite" role="status">
        {result
          ? en
            ? 'Your result is ready below.'
            : 'Tu resultado está preparado a continuación.'
          : ''}
      </div>
      {result && (
        <>
          <div
            className={styles.result}
            ref={target}
            data-fourth-result
            tabIndex={-1}
          >
            <h4>
              {en ? 'Your preparation notes' : 'Tus notas de preparación'}
            </h4>
            <ul>
              {fourthQuestions[id].map((q) => (
                <li key={q.key}>
                  {words(q.label, locale)}:{' '}
                  <strong>
                    {q.options.find((o) => o[0] === input[q.key])?.[en ? 2 : 1]}
                  </strong>
                </li>
              ))}
            </ul>
            {plan && (
              <>
                <p>
                  {en
                    ? 'These are suggested civil-calendar months, not administrative deadlines. A start month alone cannot establish your official filing date. Past milestones remain reference points.'
                    : 'Son meses orientativos por calendario civil, no plazos administrativos. El mes de inicio por sí solo no permite fijar una fecha oficial de presentación. Los hitos anteriores quedan como referencia.'}
                </p>
                <ol className={styles.timeline}>
                  {plan.timeline.map((m) => (
                    <li key={m.month}>
                      <time dateTime={m.month}>
                        {new Intl.DateTimeFormat(en ? 'en-GB' : 'es-ES', {
                          month: 'long',
                          year: 'numeric',
                          timeZone: 'UTC',
                        }).format(new Date(m.month + '-01T12:00:00Z'))}
                      </time>
                      <br />
                      <span className={styles.status}>
                        {en ? 'Planning reminder' : 'Recordatorio orientativo'}
                      </span>
                      <p>{m.title}</p>
                    </li>
                  ))}
                </ol>
              </>
            )}
            <ol>
              {(plan?.steps || advice || []).map((text, i) => (
                <li key={i}>{text}</li>
              ))}
            </ol>
            {plan && (
              <p>
                <a
                  href={plan.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {words(plan.source.name, locale)} ·{' '}
                  {en ? 'official requirements' : 'requisitos oficiales'} →
                </a>
                {plan.source.secondUrl && (
                  <>
                    <br />
                    <a
                      href={plan.source.secondUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {en
                        ? 'Quito · check your district'
                        : 'Quito · comprueba tu demarcación'}{' '}
                      →
                    </a>
                  </>
                )}
              </p>
            )}
            {id === 'passport' && (
              <p>
                {en
                  ? 'Public healthcare rights depend on the applicable rules and your circumstances. A private proposal does not replace checking those rights, and buying insurance does not regularise immigration status.'
                  : 'Los derechos sanitarios públicos dependen de la norma y las circunstancias. Una propuesta privada no sustituye su comprobación y contratar un seguro no regulariza la situación administrativa.'}
              </p>
            )}
            {id === 'sports' && (
              <p>
                {en
                  ? 'This is a needs checklist, not proof of cover or legal compliance. Confirm the named discipline and activity in the written offer.'
                  : 'Es una lista de necesidades, no un certificado de cobertura o cumplimiento legal. Confirma la disciplina y práctica en la oferta escrita.'}
              </p>
            )}
          </div>
          <DecisionActions locale={locale} target={target} />
          <FourthContact id={id} locale={locale} />
        </>
      )}
      <noscript>
        <p>
          {en
            ? 'The article, comparisons and checklist remain available. Interactive recommendations need JavaScript.'
            : 'El artículo, las comparativas y la checklist siguen disponibles. Las recomendaciones interactivas necesitan JavaScript.'}
        </p>
      </noscript>
    </section>
  );
}
const funeralLabels: Record<string, Words> = {
  services: ['Servicios funerarios o paquete', 'Funeral services or package'],
  burial: ['Entierro o incineración', 'Burial or cremation'],
  cemetery: ['Cementerio o crematorio', 'Cemetery or crematorium'],
  transfer: ['Traslado', 'Transfer'],
  repatriation: ['Repatriación opcional', 'Optional repatriation'],
  extras: [
    'Gestiones y servicios adicionales',
    'Administration and additional services',
  ],
};
function FuneralEstimator({ locale }: { locale: FourthLocale }) {
  const cycle = useToolCycle('funeral', locale);
  const [input, setInput] = useState(emptyFuneral),
    [submitted, setSubmitted] = useState(false),
    [example, setExample] = useState(false),
    target = useRef<HTMLDivElement>(null),
    en = locale === 'en',
    calc = estimateFuneral(input),
    result = submitted ? calc.result : null;
  function change(
    k: (typeof funeralFields)[number],
    field: 'amount' | 'includedIn',
    value: string,
  ) {
    setInput({ ...input, [k]: { ...input[k], [field]: value } });
    setSubmitted(false);
    setExample(false);
  }
  return (
    <section
      id="fourth-tool"
      className={styles.tool}
      aria-labelledby="fourth-tool-title"
      data-fourth-tool="funeral"
    >
      <h3 id="fourth-tool-title">{words(toolTitles.funeral, locale)}</h3>
      <LocalNote locale={locale} />
      <p className={styles.help}>
        {en
          ? 'Use amounts on the same VAT basis. Leave optional costs blank for zero. If an item is already included in another quoted item, identify that parent; it will not be added twice. This does not calculate an insurance premium.'
          : 'Usa importes con el mismo criterio de IVA. Los costes opcionales vacíos cuentan como cero. Si una partida ya está incluida en otra presupuestada, indica cuál; no se sumará dos veces. No calcula una prima de seguro.'}
      </p>
      <form
        onChangeCapture={cycle.edit}
        onSubmit={(e) => {
          e.preventDefault();
          if (calc.result) cycle.complete();
          setSubmitted(true);
        }}
        noValidate
      >
        {funeralFields.map((k) => (
          <fieldset key={k}>
            <legend>{words(funeralLabels[k], locale)}</legend>
            <div className={styles.grid}>
              <div className={styles.field}>
                <label htmlFor={`funeral-${k}`}>
                  {en ? 'Quoted amount · EUR' : 'Importe presupuestado · EUR'}
                </label>
                <input
                  id={`funeral-${k}`}
                  inputMode="decimal"
                  autoComplete="off"
                  value={input[k].amount}
                  onChange={(e) => change(k, 'amount', e.target.value)}
                  aria-invalid={
                    submitted && calc.errors.some((error) => error === k)
                  }
                />
              </div>
              <div className={styles.field}>
                <label htmlFor={`funeral-parent-${k}`}>
                  {en
                    ? 'Already included elsewhere?'
                    : '¿Ya está incluida en otra partida?'}
                </label>
                <select
                  id={`funeral-parent-${k}`}
                  value={input[k].includedIn}
                  onChange={(e) => change(k, 'includedIn', e.target.value)}
                >
                  <option value="">
                    {en ? 'Separate item' : 'Partida independiente'}
                  </option>
                  {funeralFields
                    .filter((f) => f !== k)
                    .map((f) => (
                      <option key={f} value={f}>
                        {words(funeralLabels[f], locale)}
                      </option>
                    ))}
                </select>
              </div>
            </div>
          </fieldset>
        ))}
        <Controls
          locale={locale}
          reset={() => {
            cycle.reset();
            setInput(emptyFuneral());
            setSubmitted(false);
            setExample(false);
          }}
          example={() => {
            cycle.edit();
            const e = emptyFuneral();
            for (const [k, v] of Object.entries({
              services: '1800',
              burial: '500',
              cemetery: '250',
              transfer: '150',
              repatriation: '0',
              extras: '100',
            }))
              e[k as (typeof funeralFields)[number]].amount = v;
            e.transfer.includedIn = 'services';
            setInput(e);
            setSubmitted(false);
            setExample(true);
          }}
        />
        {example && (
          <p role="status">
            {en
              ? 'Hypothetical example loaded, not a local tariff or insurance offer. Review it and prepare the result.'
              : 'Ejemplo hipotético cargado; no es una tarifa local ni una oferta de seguro. Revísalo y prepara el resultado.'}
          </p>
        )}
        {submitted && !result && (
          <p role="alert">
            {en
              ? 'Enter at least one amount, use non-negative numbers with up to two decimals, and remove circular inclusions. An included item needs an identified parent amount.'
              : 'Introduce al menos un importe, usa números sin negativos y hasta dos decimales, y evita inclusiones circulares. Una partida incluida necesita el importe de su partida principal.'}
          </p>
        )}
      </form>
      <div role="status" aria-live="polite">
        {result
          ? en
            ? 'Budget prepared below.'
            : 'Presupuesto preparado a continuación.'
          : ''}
      </div>
      {result && (
        <>
          <div ref={target} className={styles.result} data-fourth-result>
            <h4>
              {en ? 'Your itemised estimate' : 'Tu estimación por partidas'}
            </h4>
            <p>
              {example
                ? en
                  ? 'Hypothetical example'
                  : 'Ejemplo hipotético'
                : en
                  ? 'Based on your own figures'
                  : 'Según tus propios importes'}
            </p>
            <dl>
              {funeralFields.map((k) => (
                <div key={k}>
                  <dt>{words(funeralLabels[k], locale)}</dt>
                  <dd>
                    {decisionMoney(locale, result.amounts[k])}
                    {input[k].includedIn &&
                      ` · ${en ? 'already included in' : 'ya incluida en'} ${words(funeralLabels[input[k].includedIn], locale)}`}
                  </dd>
                </div>
              ))}
            </dl>
            <p>
              {en
                ? 'Estimated total without duplicate items'
                : 'Total estimado sin partidas duplicadas'}
            </p>
            <p className={styles.total}>
              {decisionMoney(locale, result.total)}
            </p>
            <p>
              {en
                ? 'This is an expense estimate, not guaranteed insurance benefits. Confirm taxes, inclusions, place and date with each provider.'
                : 'Es una estimación de gastos, no una prestación asegurada. Confirma impuestos, inclusiones, lugar y fecha con cada proveedor.'}
            </p>
          </div>
          <DecisionActions locale={locale} target={target} />
          {!en && (
            <p>
              La funeraria presupuesta el servicio. VPI puede ayudarte a revisar el seguro de decesos.{' '}
              <a className="font-bold underline" href="#poliza">Comprobar qué contempla mi seguro de decesos</a>
            </p>
          )}
          <FourthContact id="funeral" locale={locale} />
        </>
      )}
      <noscript>
        <p>
          {en
            ? 'On paper: add separate quoted items once, omitting costs already included in a package.'
            : 'En papel: suma una sola vez las partidas independientes y excluye las que ya estén incluidas en un paquete.'}
        </p>
      </noscript>
    </section>
  );
}
const benefitLabels: Record<OccupationBenefit, Words> = {
  defence: ['Defensa y reclamación', 'Legal defence and recovery claim'],
  accommodation: [
    'Alojamiento alternativo · mensual',
    'Alternative accommodation · monthly',
  ],
  utilities: ['Suministros · mensual', 'Utilities · monthly'],
  building: ['Daños al continente', 'Damage to the building'],
  contents: ['Daños al contenido', 'Damage to contents'],
  deductible: ['Franquicia a tu cargo', 'Your deductible'],
};
const stateLabels: Record<BenefitState, Words> = {
  included: ['Incluido', 'Included'],
  excluded: ['Excluido', 'Excluded'],
  unknown: ['Pendiente de confirmar', 'To be confirmed'],
};
function OccupationComparator({ locale }: { locale: FourthLocale }) {
  const cycle = useToolCycle('occupation', locale);
  const [type, setType] = useState(''),
    [use, setUse] = useState(''),
    [offers, setOffers] = useState<OccupationOffer[]>(() => [
      emptyOccupationOffer(),
      emptyOccupationOffer(),
    ]),
    [submitted, setSubmitted] = useState(false),
    target = useRef<HTMLDivElement>(null),
    en = locale === 'en',
    calc = compareOccupation(type, use, offers),
    result = submitted ? calc.result : null;
  const change = (
    i: number,
    key: OccupationBenefit,
    field: 'state' | 'amount' | 'months',
    value: string,
  ) => {
    setOffers(
      offers.map((offer, n) =>
        n === i
          ? {
              ...offer,
              benefits: {
                ...offer.benefits,
                [key]: { ...offer.benefits[key], [field]: value },
              },
            }
          : offer,
      ),
    );
    setSubmitted(false);
  };
  const rowText = (i: number, key: OccupationBenefit) => {
    const row = result?.offers[i].find((x) => x?.key === key);
    if (!row) return '';
    let s = words(stateLabels[row.state as BenefitState], locale);
    if (row.state === 'included') {
      s +=
        ' · ' +
        (row.amount === null
          ? en
            ? 'amount to confirm'
            : 'importe por confirmar'
          : decisionMoney(locale, row.amount));
      if (key === 'accommodation' || key === 'utilities')
        s +=
          ' · ' +
          (row.months === null
            ? en
              ? 'duration to confirm'
              : 'duración por confirmar'
            : `${row.months} ${en ? 'months' : 'meses'}`);
    }
    return s;
  };
  return (
    <section
      id="fourth-tool"
      className={styles.tool}
      aria-labelledby="fourth-tool-title"
      data-fourth-tool="occupation"
    >
      <h3 id="fourth-tool-title">{words(toolTitles.occupation, locale)}</h3>
      <LocalNote locale={locale} />
      <p className={styles.help}>
        {en
          ? 'Use two written offers for the same property and use. Unknown means unknown. No overall insured sum or winning offer is calculated.'
          : 'Usa dos ofertas escritas para la misma vivienda y uso. Lo pendiente sigue pendiente. No se calcula una indemnización total ni una oferta ganadora.'}
      </p>
      <form
        onChangeCapture={cycle.edit}
        onSubmit={(e) => {
          e.preventDefault();
          if (calc.result) cycle.complete();
          setSubmitted(true);
        }}
        noValidate
      >
        <div className={styles.grid}>
          {[
            [
              'type',
              type,
              en ? 'Property type' : 'Tipo de vivienda',
              [
                ['flat', en ? 'Flat' : 'Piso'],
                ['house', en ? 'House' : 'Casa'],
                ['other', en ? 'Other' : 'Otra'],
              ],
            ],
            [
              'use',
              use,
              en ? 'Use' : 'Uso',
              [
                ['main', en ? 'Main home' : 'Vivienda habitual'],
                ['holiday', en ? 'Holiday home' : 'Vacacional'],
                ['rental', en ? 'Rental' : 'Alquiler'],
              ],
            ],
          ].map(([key, value, label, options]) => (
            <div className={styles.field} key={String(key)}>
              <label htmlFor={'occupation-' + key}>{String(label)}</label>
              <select
                id={'occupation-' + key}
                value={String(value)}
                onChange={(e) => {
                  key === 'type'
                    ? setType(e.target.value)
                    : setUse(e.target.value);
                  setSubmitted(false);
                }}
              >
                <option value="">
                  {en ? 'Choose an option' : 'Selecciona una opción'}
                </option>
                {(options as string[][]).map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
        {offers.map((offer, i) => (
          <details key={i} open={i === 0}>
            <summary>
              {en ? 'Offer' : 'Oferta'} {i === 0 ? 'A' : 'B'}
            </summary>
            {occupationBenefits.map((key) => (
              <fieldset key={key}>
                <legend>{words(benefitLabels[key], locale)}</legend>
                <div className={styles.grid}>
                  <div className={styles.field}>
                    <label htmlFor={`occupation-${i}-${key}-state`}>
                      {en ? 'Confirmed status' : 'Estado confirmado'}
                    </label>
                    <select
                      id={`occupation-${i}-${key}-state`}
                      value={offer.benefits[key].state}
                      onChange={(e) => change(i, key, 'state', e.target.value)}
                    >
                      {Object.entries(stateLabels).map(([value, label]) => (
                        <option key={value} value={value}>
                          {words(label, locale)}
                        </option>
                      ))}
                    </select>
                  </div>
                  {offer.benefits[key].state === 'included' && (
                    <>
                      <div className={styles.field}>
                        <label htmlFor={`occupation-${i}-${key}-amount`}>
                          {en
                            ? 'Amount or limit · EUR, if known'
                            : 'Importe o límite · EUR, si lo conoces'}
                        </label>
                        <input
                          id={`occupation-${i}-${key}-amount`}
                          inputMode="decimal"
                          autoComplete="off"
                          value={offer.benefits[key].amount}
                          onChange={(e) =>
                            change(i, key, 'amount', e.target.value)
                          }
                        />
                      </div>
                      {(key === 'accommodation' || key === 'utilities') && (
                        <div className={styles.field}>
                          <label htmlFor={`occupation-${i}-${key}-months`}>
                            {en
                              ? 'Maximum months, if known'
                              : 'Meses máximos, si los conoces'}
                          </label>
                          <input
                            id={`occupation-${i}-${key}-months`}
                            inputMode="numeric"
                            value={offer.benefits[key].months}
                            onChange={(e) =>
                              change(i, key, 'months', e.target.value)
                            }
                          />
                        </div>
                      )}
                    </>
                  )}
                </div>
              </fieldset>
            ))}
            <div className={styles.grid}>
              {(['requirements', 'exclusions'] as const).map((key) => (
                <div className={styles.field} key={key}>
                  <label htmlFor={`occupation-${i}-${key}`}>
                    {key === 'requirements'
                      ? en
                        ? 'Known requirements · no personal data'
                        : 'Requisitos conocidos · sin datos personales'
                      : en
                        ? 'Known exclusions · no personal data'
                        : 'Exclusiones conocidas · sin datos personales'}
                  </label>
                  <textarea
                    id={`occupation-${i}-${key}`}
                    maxLength={1500}
                    value={offer[key]}
                    onChange={(e) => {
                      setOffers(
                        offers.map((o, n) =>
                          n === i ? { ...o, [key]: e.target.value } : o,
                        ),
                      );
                      setSubmitted(false);
                    }}
                  />
                </div>
              ))}
            </div>
          </details>
        ))}
        <Controls
          locale={locale}
          reset={() => {
            cycle.reset();
            setType('');
            setUse('');
            setOffers([emptyOccupationOffer(), emptyOccupationOffer()]);
            setSubmitted(false);
          }}
        />
        {submitted && !result && (
          <p role="alert">
            {en
              ? 'Choose property type and use. Check amounts and whole durations between 1 and 120 months.'
              : 'Selecciona tipo y uso de vivienda. Revisa importes y duraciones enteras entre 1 y 120 meses.'}
          </p>
        )}
      </form>
      <div role="status" aria-live="polite">
        {result
          ? en
            ? 'Comparison prepared below.'
            : 'Comparación preparada a continuación.'
          : ''}
      </div>
      {result && (
        <>
          <div ref={target} className={styles.result} data-fourth-result>
            <h4>
              {en ? 'Your documentary comparison' : 'Tu comparación documental'}
            </h4>
            <p>
              {en ? 'Property type / use' : 'Tipo / uso'}:{' '}
              {type === 'flat'
                ? en
                  ? 'flat'
                  : 'piso'
                : type === 'house'
                  ? en
                    ? 'house'
                    : 'casa'
                  : en
                    ? 'other'
                    : 'otro'}{' '}
              ·{' '}
              {use === 'main'
                ? en
                  ? 'main home'
                  : 'habitual'
                : use === 'holiday'
                  ? en
                    ? 'holiday home'
                    : 'vacacional'
                  : en
                    ? 'rental'
                    : 'alquiler'}
            </p>
            <div
              className={styles.tableWrap}
              tabIndex={0}
              role="region"
              aria-label={
                en ? 'Guarantee comparison' : 'Comparación de garantías'
              }
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">{en ? 'Guarantee' : 'Garantía'}</th>
                    <th scope="col">A</th>
                    <th scope="col">B</th>
                  </tr>
                </thead>
                <tbody>
                  {occupationBenefits.map((key) => (
                    <tr key={key}>
                      <th scope="row">{words(benefitLabels[key], locale)}</th>
                      <td>{rowText(0, key)}</td>
                      <td>{rowText(1, key)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {offers.map((o, i) => (
              <div key={i}>
                <h4>
                  {en ? 'Offer' : 'Oferta'} {i === 0 ? 'A' : 'B'}
                </h4>
                <p>
                  {en ? 'Requirements' : 'Requisitos'}:{' '}
                  {o.requirements.trim() ||
                    (en ? 'To confirm' : 'Por confirmar')}
                </p>
                <p>
                  {en ? 'Exclusions' : 'Exclusiones'}:{' '}
                  {o.exclusions.trim() || (en ? 'To confirm' : 'Por confirmar')}
                </p>
              </div>
            ))}
            <p>
              {use !== 'main'
                ? en
                  ? 'Check whether main-home accommodation cover is unavailable for this property’s use. Do not copy a main-home limit into a rental or holiday offer.'
                  : 'Comprueba si el alojamiento previsto para vivienda habitual no se aplica a este uso. No traslades un límite de vivienda habitual a alquiler o segunda residencia.'
                : en
                  ? 'Main-home use alone does not establish entitlement: confirm express cover, the triggering event, legal proceedings and paid evidence.'
                  : 'El uso habitual no acredita por sí solo el derecho: confirma garantía expresa, hecho activador, procedimiento y justificantes pagados.'}
            </p>
            <p>
              {en
                ? 'Confirm prior-title and tenancy exclusions. These separate limits are not added as a guaranteed payout, and no eviction outcome is promised.'
                : 'Confirma exclusiones de título previo y arrendamiento. Los límites separados no se suman como indemnización garantizada ni se promete un desalojo.'}
            </p>
          </div>
          <DecisionActions locale={locale} target={target} />
          <FourthContact id="occupation" locale={locale} />
        </>
      )}
      <noscript>
        <p>
          {en
            ? 'The article and printable checklist contain the same comparison headings.'
            : 'El artículo y la checklist imprimible contienen los mismos conceptos de comparación.'}
        </p>
      </noscript>
    </section>
  );
}
export function FourthTool({
  id,
  locale,
}: {
  id: FourthId;
  locale: FourthLocale;
}) {
  return id === 'funeral' ? (
    <FuneralEstimator locale={locale} />
  ) : id === 'occupation' ? (
    <OccupationComparator locale={locale} />
  ) : (
    <SelectTool id={id} locale={locale} />
  );
}

/** Local decision models. No tariffs, underwriting or personal-data transport. */
import { moneyInput, wholeInput, safeCents } from "./decision-money.ts";
import { civilDate, addCivilDays } from "./renewal-planner.ts";
export const fifthIds = [
  "mortgage",
  "return",
  "international",
  "job",
  "single",
  "landlord",
] as const;
export type FifthId = (typeof fifthIds)[number];
export type FifthLocale = "es" | "en";
export type Pair = readonly [string, string];
export const w = (p: Pair, l: FifthLocale) => p[l === "en" ? 1 : 0];
export type FormValues = Record<string, string>;
export type Field = {
  key: string;
  label: Pair;
  kind?: "money" | "integer" | "percent" | "date" | "text";
  optional?: boolean;
  max?: number;
  options?: readonly (readonly [string, string, string])[];
};
const f = (
  key: string,
  es: string,
  en: string,
  kind: Field["kind"] = "money",
  optional = false,
): Field => ({ key, label: [es, en], kind, optional });
const select = (
  key: string,
  es: string,
  en: string,
  options: Field["options"],
): Field => ({ key, label: [es, en], options });
const group = select("group", "Personas cubiertas", "People covered", [
  ["individual", "Individual", "Individual"],
  ["couple", "Pareja", "Couple"],
  ["family", "Familia", "Family"],
]);
export const fifthFields: Record<FifthId, Field[]> = {
  mortgage: [
    f("capital", "Capital pendiente (€)", "Outstanding balance (€)"),
    f("months", "Plazo restante (meses)", "Remaining term (months)", "integer"),
    f(
      "rate",
      "TIN anual actual (%)",
      "Current annual nominal rate (%)",
      "percent",
    ),
    f(
      "discount",
      "Bonificación a contrastar (puntos porcentuales)",
      "Discount to verify (percentage points)",
      "percent",
    ),
    f("currentPremium", "Prima anual actual (€)", "Current annual premium (€)"),
    f(
      "alternativePremium",
      "Prima anual alternativa (€)",
      "Alternative annual premium (€)",
    ),
    f(
      "costs",
      "Otros costes iniciales acreditados (€)",
      "Other evidenced initial costs (€)",
      "money",
      true,
    ),
    select("horizon", "Horizonte de comparación", "Comparison horizon", [
      ["12", "1 año", "1 year"],
      ["36", "3 años", "3 years"],
      ["60", "5 años", "5 years"],
      ["120", "10 años", "10 years"],
      ["term", "Todo el plazo restante", "Full remaining term"],
    ]),
    f(
      "growthCurrent",
      "Evolución anual hipotética actual (%)",
      "Hypothetical annual increase: current premium (%)",
      "percent",
      true,
    ),
    f(
      "growthAlternative",
      "Evolución anual hipotética alternativa (%)",
      "Hypothetical annual increase: alternative premium (%)",
      "percent",
      true,
    ),
  ],
  return: [
    select("origin", "Procedencia", "Returning from", [
      ["eu", "UE / EEE / Suiza", "EU / EEA / Switzerland"],
      [
        "agreement",
        "País con posible convenio",
        "Country with a possible agreement",
      ],
      ["other", "Otro país / sin confirmar", "Other country / unconfirmed"],
    ]),
    select("previous", "Cobertura anterior", "Previous cover", [
      ["public", "Pública o exportable", "Public or exportable"],
      ["international", "Póliza internacional", "International policy"],
      ["private", "Póliza privada nacional", "Domestic private policy"],
      ["none", "Sin cobertura confirmada", "No confirmed cover"],
    ]),
    f("date", "Fecha prevista de regreso", "Expected return date", "date"),
    group,
    select(
      "public",
      "Cobertura pública en España",
      "Public healthcare in Spain",
      [
        ["confirmed", "Reconocida", "Recognised"],
        ["pending", "Pendiente de reconocimiento", "Recognition pending"],
        ["unknown", "No comprobada", "Not checked"],
      ],
    ),
  ],
  job: [
    select("situation", "Situación laboral", "Employment situation", [
      ["move", "Cambio a otra empresa", "Moving to another employer"],
      ["end", "Finaliza mi relación laboral", "Employment ending"],
      ["leave", "Excedencia u otra pausa", "Leave or another pause"],
      ["unknown", "Todavía por confirmar", "Not yet confirmed"],
    ]),
    select("previous", "Cobertura actual", "Current cover", [
      ["company", "Colectiva de empresa", "Employer group cover"],
      ["individual", "Póliza individual", "Individual policy"],
      ["unknown", "No identificada", "Not identified"],
    ]),
    f("date", "Final previsto de cobertura", "Expected cover end date", "date"),
    select("next", "Nueva cobertura", "New cover", [
      [
        "confirmed",
        "Privada confirmada por escrito",
        "Private cover confirmed in writing",
      ],
      ["pending", "Privada pendiente", "Private cover pending"],
      [
        "public",
        "Solo cobertura pública confirmada",
        "Confirmed public cover only",
      ],
      ["none", "Ninguna confirmada", "None confirmed"],
    ]),
    group,
  ],
  single: [
    f("single", "Prima única principal (€)", "Main single premium (€)"),
    f("periodic", "Prima periódica (€)", "Periodic premium (€)"),
    select("period", "Periodicidad de la prima", "Premium frequency", [
      ["month", "Mensual", "Monthly"],
      ["year", "Anual", "Annual"],
    ]),
    f(
      "growth",
      "Evolución anual hipotética (%)",
      "Hypothetical annual premium increase (%)",
      "percent",
      true,
    ),
    f(
      "singleExtras",
      "Complementos anuales de la opción única (€)",
      "Annual extras for single-premium option (€)",
      "money",
      true,
    ),
    f(
      "periodicExtras",
      "Complementos anuales de la opción periódica (€)",
      "Annual extras for periodic option (€)",
      "money",
      true,
    ),
    f(
      "capitalA",
      "Capital de servicio opción única (€)",
      "Service capital: single-premium offer (€)",
    ),
    f(
      "capitalB",
      "Capital de servicio opción periódica (€)",
      "Service capital: periodic offer (€)",
    ),
    f(
      "years",
      "Horizonte (años, de 1 a 50)",
      "Horizon (years, 1–50)",
      "integer",
    ),
  ],
  landlord: [
    select("property", "Tipo de vivienda", "Property type", [
      ["flat", "Piso", "Flat"],
      ["house", "Casa", "House"],
      ["other", "Otra vivienda", "Other dwelling"],
    ]),
    select("rental", "Tipo de alquiler", "Rental type", [
      ["usual", "Residencia habitual del inquilino", "Tenant’s main home"],
      ["temporary", "Temporal", "Temporary"],
      ["tourist", "Turístico", "Holiday letting"],
    ]),
    select("furniture", "Mobiliario del propietario", "Landlord’s furniture", [
      ["yes", "Con mobiliario propio", "Landlord’s furniture included"],
      ["no", "Sin mobiliario propio", "No landlord’s furniture"],
    ]),
    select("vacancy", "Periodos sin ocupar", "Vacancy periods", [
      ["short", "Entre contratos breves", "Short gaps between tenancies"],
      ["long", "Periodos prolongados", "Extended periods"],
      ["unknown", "Sin determinar", "Not established"],
    ]),
    select(
      "existing",
      "Garantías existentes verificadas",
      "Verified existing cover",
      [
        ["building", "Solo comunidad", "Communal building policy only"],
        ["home", "Hogar del propietario", "Landlord’s home policy"],
        [
          "rent",
          "Hogar y protección de rentas",
          "Home and rental-income protection",
        ],
        ["unknown", "Sin confirmar", "Unconfirmed"],
      ],
    ),
    select("priority", "Prioridad", "Priority", [
      ["damage", "Daños y responsabilidad", "Damage and liability"],
      ["income", "Rentas y defensa jurídica", "Rent and legal protection"],
      ["complete", "Revisión completa", "Full review"],
    ]),
  ],
  international: [],
};
export const internationalFields: Field[] = [
  f("residence", "País de residencia", "Country of residence", "text"),
  f(
    "territory",
    "Territorio incluido / excluido",
    "Included / excluded territory",
    "text",
  ),
  f("travel", "Desplazamientos habituales", "Regular destinations", "text"),
  select("outpatient", "Ambulatorio", "Outpatient care", [
    ["included", "Incluido", "Included"],
    ["excluded", "Excluido", "Excluded"],
    ["unknown", "Pendiente", "Unconfirmed"],
  ]),
  select("hospital", "Hospitalización", "Hospital care", [
    ["included", "Incluida", "Included"],
    ["excluded", "Excluida", "Excluded"],
    ["unknown", "Pendiente", "Unconfirmed"],
  ]),
  f("capital", "Límite anual (€)", "Annual limit (€)"),
  f(
    "reimbursement",
    "Porcentaje de reembolso (%)",
    "Reimbursement percentage (%)",
    "percent",
  ),
  f("deductible", "Franquicia (€)", "Deductible (€)"),
  f(
    "sublimits",
    "Sublímites y base de reembolso",
    "Sublimits and reimbursement basis",
    "text",
  ),
  select("evacuation", "Evacuación y asistencia", "Evacuation and assistance", [
    ["included", "Incluidas según contrato", "Included under policy terms"],
    ["excluded", "Excluidas", "Excluded"],
    ["unknown", "Pendiente de confirmar", "Unconfirmed"],
  ]),
];
export function emptyFifth(id: FifthId): FormValues {
  return Object.fromEntries(
    (id === "international"
      ? [
          ...internationalFields.flatMap((f) => [
            { ...f, key: "a-" + f.key },
            { ...f, key: "b-" + f.key },
          ]),
        ]
      : fifthFields[id]
    ).map((f) => [f.key, ""]),
  );
}
function percent(raw: string | undefined, optional = false): number | null {
  if (!raw?.trim()) return optional ? 0 : null;
  if (!/^\d{1,3}(?:[.,]\d{1,4})?$/.test(raw.trim())) return null;
  const n = Number(raw.replace(",", "."));
  return n <= 100 ? n : null;
}
export function parseFifth(id: FifthId, raw: FormValues) {
  const values: Record<string, string | number> = {},
    errors: string[] = [];
  const fields =
    id === "international"
      ? internationalFields.flatMap((f) => [
          { ...f, key: "a-" + f.key },
          { ...f, key: "b-" + f.key },
        ])
      : fifthFields[id];
  for (const field of fields) {
    const r = raw[field.key] ?? "";
    let value: string | number | null;
    if (field.options) value = field.options.some((o) => o[0] === r) ? r : null;
    else if (field.kind === "date") value = civilDate(r) ? r : null;
    else if (field.kind === "text")
      value = r.trim() && r.length <= 240 ? r.trim() : null;
    else if (field.kind === "percent") value = percent(r, field.optional);
    else if (field.kind === "integer") {
      value = wholeInput(r, field.key === "months" ? 600 : 50, true);
      if (value === 0) value = null;
    } else value = moneyInput(r, !field.optional);
    if (value === null) errors.push(field.key);
    else values[field.key] = value;
  }
  return { values, errors };
}
export type MortgageSchedule = {
  payment: number;
  interest: number;
  principal: number;
  balance: number;
  cash: number;
  months: number;
};
/** French amortisation, monthly interest rounded to cents; final payment clears the remainder. */
export function mortgageSchedule(
  capital: number,
  annualRate: number,
  months: number,
  horizon = months,
): MortgageSchedule {
  if (
    !safeCents(capital) ||
    !Number.isFinite(annualRate) ||
    annualRate < 0 ||
    annualRate > 100 ||
    !Number.isInteger(months) ||
    months < 1 ||
    months > 600 ||
    !Number.isInteger(horizon) ||
    horizon < 0
  )
    throw new RangeError("Invalid mortgage inputs");
  const r = annualRate / 1200;
  const payment = Math.max(
    1,
    Math.round(
      r === 0
        ? capital / months
        : (capital * r) / -Math.expm1(-months * Math.log1p(r)),
    ),
  );
  let balance = capital,
    interest = 0,
    cash = 0,
    elapsed = 0;
  for (let m = 0; m < Math.min(months, horizon) && balance > 0; m++) {
    const charge = Math.round(balance * r);
    const due =
      m === months - 1 ? balance + charge : Math.min(payment, balance + charge);
    interest += charge;
    cash += due;
    balance -= due - charge;
    elapsed++;
  }
  return {
    payment: capital === 0 ? 0 : payment,
    interest,
    principal: capital - balance,
    balance,
    cash,
    months: elapsed,
  };
}
function premiums(annual: number, growth: number, months: number) {
  let paid = 0;
  let allocatedTwelfths = BigInt(0);
  for (let firstMonth = 0; firstMonth < months; firstMonth += 12) {
    const year = firstMonth / 12;
    const premium = Math.round(annual * Math.pow(1 + growth / 100, year));
    if (!Number.isSafeInteger(premium))
      return { paid: Infinity, accrued: Infinity };
    paid += premium;
    allocatedTwelfths +=
      BigInt(premium) * BigInt(Math.min(12, months - firstMonth));
  }
  // Round once, half up: never sum fractional cents in floating point.
  return { paid, accrued: Number((allocatedTwelfths + BigInt(6)) / BigInt(12)) };
}
/** Largest whole-cent initial annual premium whose allocated cost does not exceed the budget. */
function premiumThreshold(available: number, growth: number, months: number) {
  if (available < 0) return null;
  let low = 0,
    high = Math.min(
      100_000_000_000,
      Math.max(1, Math.ceil((available * 12) / months) + 100),
    );
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (premiums(mid, growth, months).accrued <= available) low = mid;
    else high = mid - 1;
  }
  return low;
}
export function compareMortgage(raw: FormValues) {
  const parsed = parseFifth("mortgage", raw);
  if (parsed.errors.length) return { errors: parsed.errors, result: null };
  const v = parsed.values as Record<string, number | string>,
    n = (k: string) => Number(v[k]);
  if (n("rate") + n("discount") > 100)
    return { errors: ["discount"], result: null };
  const horizon = Math.min(
    n("months"),
    v.horizon === "term" ? n("months") : n("horizon"),
  );
  const current = mortgageSchedule(
    n("capital"),
    n("rate"),
    n("months"),
    horizon,
  );
  const basePremium = premiums(
      n("currentPremium"),
      n("growthCurrent"),
      horizon,
    ),
    altPremium = premiums(
      n("alternativePremium"),
      n("growthAlternative"),
      horizon,
    );
  if (
    ![
      basePremium.paid,
      basePremium.accrued,
      altPremium.paid,
      altPremium.accrued,
    ].every(Number.isSafeInteger) ||
    Math.max(basePremium.paid, altPremium.paid) > 1e14
  )
    return { errors: ["growthCurrent", "growthAlternative"], result: null };
  const scenarios = [0, n("discount")].map((extra) => {
    const loan = mortgageSchedule(
      n("capital"),
      n("rate") + extra,
      n("months"),
      horizon,
    );
    const economic = loan.interest + altPremium.accrued + n("costs"),
      baseCost = current.interest + basePremium.accrued;
    const available = baseCost - loan.interest - n("costs");
    return {
      extra,
      loan,
      premiums: altPremium,
      economic,
      cash: loan.cash + altPremium.paid + n("costs"),
      saving: baseCost - economic,
      breakEvenAnnual: premiumThreshold(
        available,
        n("growthAlternative"),
        horizon,
      ),
    };
  });
  return {
    errors: [] as string[],
    result: {
      horizon,
      current,
      currentPremium: basePremium,
      currentEconomic: current.interest + basePremium.accrued,
      currentCash: current.cash + basePremium.paid,
      scenarios,
    },
  };
}
export function compareSingle(raw: FormValues) {
  const p = parseFifth("single", raw);
  if (p.errors.length) return { errors: p.errors, result: null };
  const n = (k: string) => Number(p.values[k]);
  const annual = n("periodic") * (p.values.period === "month" ? 12 : 1);
  let cumulative = 0;
  const rows = Array.from({ length: n("years") }, (_, i) => {
    cumulative +=
      Math.round(annual * Math.pow(1 + n("growth") / 100, i)) +
      n("periodicExtras");
    return {
      year: i + 1,
      single: n("single") + n("singleExtras") * (i + 1),
      periodic: cumulative,
    };
  });
  if (rows.some((r) => !Number.isSafeInteger(r.periodic) || r.periodic > 1e14))
    return { errors: ["growth"], result: null };
  return {
    errors: [] as string[],
    result: {
      rows,
      capitalA: n("capitalA"),
      capitalB: n("capitalB"),
      firstCrossing: rows.find((r) => r.periodic >= r.single)?.year ?? null,
    },
  };
}
export type Advice = {
  summary: string[];
  steps: string[];
  timeline: { date: string; label: string }[];
  links: { label: string; url: string }[];
};
export function fifthGuidance(
  id: "return" | "job" | "landlord",
  raw: FormValues,
  locale: FifthLocale,
): Advice | null {
  if (parseFifth(id, raw).errors.length) return null;
  const en = locale === "en",
    say = (es: string, enText: string) => (en ? enText : es);
  const summary = fifthFields[id].map(
    (f) =>
      `${w(f.label, locale)}: ${f.options ? w([f.options.find((o) => o[0] === raw[f.key])![1], f.options.find((o) => o[0] === raw[f.key])![2]], locale) : raw[f.key]}`,
  );
  const steps: string[] = [],
    timeline: Advice["timeline"] = [],
    links: Advice["links"] = [];
  if (id === "return") {
    steps.push(
      raw.public === "confirmed"
        ? say(
            "Guarda el reconocimiento del derecho y tramita la tarjeta con tu servicio autonómico de salud. Comprueba el alta de cada familiar.",
            "Keep your entitlement decision and arrange the regional health card. Check each dependant’s registration.",
          )
        : say(
            "Solicita al INSS la comprobación de la vía aplicable y la documentación necesaria. No confundas empadronamiento con reconocimiento ya resuelto.",
            "Ask INSS to check the applicable route and evidence. Registration with the municipality is not a completed healthcare entitlement decision.",
          ),
    );
    steps.push(
      raw.origin === "eu"
        ? say(
            "Pregunta al organismo competente si puede emitir un S1. La tarjeta sanitaria europea se refiere a estancias temporales, no sustituye la organización del regreso permanente.",
            "Ask the competent institution whether it can issue an S1. An EHIC covers temporary stays; it does not replace arrangements for a permanent return.",
          )
        : raw.origin === "agreement"
          ? say(
              "Comprueba si el convenio del país de procedencia incluye asistencia sanitaria para tu caso; la existencia de un convenio no basta.",
              "Check whether the agreement with your previous country covers healthcare in your circumstances; an agreement alone is not enough.",
            )
          : say(
              "Prepara baja consular, empadronamiento y documentos de cobertura previa para que se determine tu vía de acceso.",
              "Prepare consular deregistration, local registration and previous insurance records so the applicable route can be identified.",
            ),
    );
    steps.push(
      raw.previous === "international"
        ? say(
            "Pide por escrito si tu póliza internacional continúa al trasladar la residencia a España, con qué red y hasta qué fecha.",
            "Ask whether your international policy continues when you become resident in Spain, with which network and until which date.",
          )
        : raw.previous === "none"
          ? say(
              "Identifica desde qué día tendrás asistencia y cómo cubrirás la transición; no des por activa una propuesta privada sin aceptación y fecha de efecto.",
              "Identify the first day of available healthcare and how the transition will be covered; a private quote is not active cover without acceptance and a start date.",
            )
          : say(
              "Solicita certificado de antigüedad y fechas de cobertura. Pregunta por separado sobre carencias y exclusiones; ninguna se elimina automáticamente.",
              "Request a certificate of insurance history and cover dates. Ask separately about waiting periods and exclusions; neither is waived automatically.",
            ),
    );
    for (const [days, label] of [
      [
        -60,
        say(
          "Revisar vías públicas y póliza anterior",
          "Review public routes and previous policy",
        ),
      ],
      [
        -30,
        say("Obtener confirmaciones escritas", "Obtain written confirmations"),
      ],
      [
        0,
        say(
          "Regreso: comprobar acceso y continuidad",
          "Return: check access and continuity",
        ),
      ],
    ] as [number, string][])
      timeline.push({ date: addCivilDays(raw.date, days)!, label });
    links.push({
      label: say("INSS: asistencia sanitaria", "INSS: healthcare entitlement"),
      url: "https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/10938/30476/177505",
    });
  } else if (id === "job") {
    steps.push(
      raw.previous === "company"
        ? say(
            "Pide a RRHH el último día y hora de cobertura, certificado de antigüedad y situación de familiares. La baja laboral y la baja de póliza no tienen por qué coincidir.",
            "Ask HR for the final cover date and time, insurance-history certificate and dependant status. Employment and policy end dates need not coincide.",
          )
        : raw.previous === "individual"
          ? say(
              "Revisa quién es tomador y pagador. Un cambio de empleo no extingue por sí solo tu póliza individual.",
              "Check the policyholder and payer. Changing jobs does not by itself end an individual policy.",
            )
          : say(
              "Identifica aseguradora, producto y tomador antes de decidir una cancelación o continuidad.",
              "Identify insurer, product and policyholder before deciding about cancellation or continuation.",
            ),
    );
    steps.push(
      raw.next === "confirmed"
        ? say(
            "Contrasta el inicio de la nueva póliza con el final de la anterior, incluidos familiares y autorizaciones pendientes.",
            "Compare the new policy’s start with the previous policy’s end, including dependants and outstanding authorisations.",
          )
        : raw.next === "public"
          ? say(
              "Comprueba el reconocimiento público y la tarjeta sanitaria. Decide si deseas asistencia privada adicional; ambas vías son distintas.",
              "Check recognised public entitlement and your health card. Decide whether you want additional private care; these are separate routes.",
            )
          : say(
              "Existe riesgo de intervalo sin asistencia privada confirmada. Solicita aceptación y fecha de efecto antes de dar por resuelta la transición.",
              "There is a risk of a gap without confirmed private care. Obtain acceptance and an effective date before treating the transition as resolved.",
            ),
    );
    steps.push(
      say(
        "Pregunta por opción individual, plazo para solicitarla, cuestionario, carencias y exclusiones. Una oferta comercial de continuidad no es un derecho universal de conversión.",
        "Ask about an individual option, application deadline, health questionnaire, waiting periods and exclusions. A commercial continuation offer is not a universal conversion right.",
      ),
    );
    steps.push(
      raw.situation === "leave"
        ? say(
            "Confirma si durante la excedencia se conserva la inclusión y quién paga; no apliques automáticamente las reglas de una baja definitiva.",
            "Confirm whether membership continues during leave and who pays; do not assume the rules for permanent departure apply.",
          )
        : say(
            "Conserva las comunicaciones de RRHH y aseguradoras con fechas y condiciones por escrito.",
            "Keep written HR and insurer communications with dates and conditions.",
          ),
    );
    for (const [days, label] of [
      [
        -30,
        say(
          "Solicitar documentos y opciones a RRHH",
          "Request HR documents and options",
        ),
      ],
      [
        -7,
        say(
          "Confirmar aceptación y fecha de nueva cobertura",
          "Confirm acceptance and new cover date",
        ),
      ],
      [
        0,
        say(
          "Comprobar fin de cobertura, sin cancelar precipitadamente",
          "Check cover ending; do not cancel prematurely",
        ),
      ],
    ] as [number, string][])
      timeline.push({ date: addCivilDays(raw.date, days)!, label });
  } else {
    steps.push(
      raw.rental === "tourist"
        ? say(
            "Declara el uso turístico y verifica expresamente su admisión. Una póliza para alquiler residencial no acredita cobertura de actividad turística.",
            "Declare holiday letting and verify express acceptance. A residential letting policy does not establish cover for tourist activity.",
          )
        : raw.rental === "temporary"
          ? say(
              "Confirma si la modalidad admite contratos temporales y sus condiciones; no la equipares al alquiler de vivienda habitual.",
              "Confirm acceptance and terms for temporary lets; do not treat them as equivalent to a tenant’s main home.",
            )
          : say(
              "Declara el alquiler como vivienda habitual del inquilino y revisa contrato, uso y responsabilidades del propietario.",
              "Declare use as the tenant’s main home and review the lease, use and landlord’s responsibilities.",
            ),
    );
    steps.push(
      raw.furniture === "yes"
        ? say(
            "Inventaría muebles y electrodomésticos del propietario, con valor y prueba de estado. Separa los bienes del inquilino.",
            "Inventory the landlord’s furniture and appliances with values and condition evidence. Separate the tenant’s belongings.",
          )
        : say(
            "Calcula el continente por reconstrucción y los elementos fijos. No añadas automáticamente el contenido del inquilino.",
            "Use rebuilding value for the building and fixed fittings. Do not automatically add the tenant’s contents.",
          ),
    );
    steps.push(
      raw.vacancy === "long"
        ? say(
            "Pide el límite de desocupación y medidas exigidas para agua, robo y otras garantías durante periodos largos.",
            "Ask about vacancy limits and required precautions for water, theft and other cover during long empty periods.",
          )
        : say(
            "Comprueba cómo se declaran los intervalos entre contratos y qué vigilancia o medidas exige la póliza.",
            "Check how gaps between lets are declared and which precautions the policy requires.",
          ),
    );
    steps.push(
      raw.existing === "building"
        ? say(
            "Solicita certificado y condicionado de la comunidad; no presupongas que cubre tu responsabilidad como arrendador o tus rentas.",
            "Obtain the communal policy certificate and terms; do not assume landlord liability or your rent is covered.",
          )
        : say(
            "Superpón la póliza de comunidad, la tuya y las obligaciones del inquilino: identifica capitales, franquicias y huecos.",
            "Map communal cover, your policy and tenant responsibilities: identify insured sums, deductibles and gaps.",
          ),
    );
    steps.push(
      raw.priority === "damage"
        ? say(
            "Revisa daños por agua, incendio, eléctricos y responsabilidad del arrendador, además de exclusiones por desgaste y mantenimiento.",
            "Review water, fire, electrical damage and landlord liability, alongside wear-and-tear and maintenance exclusions.",
          )
        : say(
            "Separa impago de rentas, pérdida de alquiler por siniestro y ocupación: exige cláusula, duración, franquicia y requisitos para cada garantía.",
            "Separate unpaid rent, rental loss after insured damage and occupation: request the clause, duration, excess and conditions for each.",
          ),
    );
    links.push({
      label: say("ASISA Hogar Caseros", "ASISA landlord cover"),
      url: "https://www.asisa.es/seguros-de-hogar/caseros",
    });
  }
  if (raw.group && raw.group !== "individual")
    steps.push(
      say(
        "Comprueba persona por persona altas, bajas, fecha de efecto y condiciones: la respuesta para el titular no se extiende automáticamente a sus familiares.",
        "Check enrolment, ending dates, start dates and terms for each person: the policyholder’s position does not automatically extend to dependants.",
      ),
    );
  return {
    summary,
    steps,
    timeline: timeline.sort((a, b) => a.date.localeCompare(b.date)),
    links,
  };
}

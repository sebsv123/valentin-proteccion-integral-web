export const sixthIds = [
  "switch",
  "underwriting",
  "nomad",
  "income",
  "parents",
  "business",
] as const;
export type SixthId = (typeof sixthIds)[number];
export type SixthLocale = "es" | "en";
export type Pair = readonly [string, string];
export type Choice = readonly [string, string, string];
export type SixthField = {
  key: string;
  label: Pair;
  options?: readonly Choice[];
  kind?: "date" | "money" | "integer";
  optional?: boolean;
  group?: "advanced";
  help?: Pair;
};
export type SixthValues = Record<string, string>;
const yesNo = [
  ["yes", "Sí", "Yes"],
  ["no", "No", "No"],
] as const;
export const sixthTitles: Record<SixthId, Pair> = {
  switch: [
    "Planifica tu cambio de seguro médico",
    "Plan your health insurance switch",
  ],
  underwriting: [
    "Prepara la documentación de contratación",
    "Prepare your insurance application documents",
  ],
  nomad: [
    "Organiza tu cobertura como teletrabajador",
    "Plan healthcare for international remote work",
  ],
  income: [
    "Calcula tu déficit durante una interrupción",
    "Estimate your interruption cash shortfall",
  ],
  parents: [
    "Prepara la cobertura de tus padres",
    "Plan your parents’ healthcare cover",
  ],
  business: [
    "Prepara el mapa de riesgos de tu empresa",
    "Prepare your small-business risk map",
  ],
};
export const sixthFields: Record<Exclude<SixthId, "income">, SixthField[]> = {
  switch: [
    {
      key: "end",
      label: ["Vencimiento contractual actual", "Current policy period ends"],
      kind: "date",
    },
    {
      key: "acceptance",
      label: ["Aceptación de la nueva póliza", "New policy acceptance"],
      options: [
        ["pending", "Pendiente de respuesta", "Decision pending"],
        [
          "conditional",
          "Respuesta con condiciones pendientes",
          "Conditions still to resolve",
        ],
        [
          "confirmed",
          "Aceptación y condiciones confirmadas",
          "Acceptance and terms confirmed",
        ],
        ["declined", "Solicitud no aceptada", "Application declined"],
      ],
    },
    {
      key: "certificate",
      label: [
        "Certificado de aseguramiento disponible",
        "Previous cover certificate available",
      ],
      options: yesNo,
    },
    {
      key: "waiver",
      label: [
        "Confirmación escrita de carencias",
        "Written waiting-period position",
      ],
      options: [
        ["pending", "Pendiente de confirmar", "Not confirmed"],
        [
          "yes",
          "Exenciones concretas confirmadas",
          "Specific waivers confirmed",
        ],
        ["no", "No se eliminan carencias", "Waiting periods are not waived"],
      ],
    },
    {
      key: "family",
      label: [
        "Continuidad de las personas aseguradas",
        "Continuity for insured people",
      ],
      options: [
        ["self", "Solo para mí", "Just me"],
        [
          "confirmed",
          "Familia: comprobada por persona",
          "Family: checked for every person",
        ],
        [
          "pending",
          "Familia: faltan comprobaciones",
          "Family: some checks outstanding",
        ],
      ],
    },
    {
      key: "start",
      label: ["Inicio previsto del nuevo seguro", "Proposed replacement start"],
      kind: "date",
      optional: true,
      help: [
        "Si no lo conoces, el resultado lo marcará como pendiente.",
        "If unknown, the result records it as outstanding.",
      ],
    },
  ],
  underwriting: [
    {
      key: "previous",
      label: ["Seguro anterior disponible", "Previous insurance available"],
      options: yesNo,
    },
    {
      key: "questionnaire",
      label: ["Estado del cuestionario", "Questionnaire status"],
      options: [
        ["pending", "Pendiente", "Pending"],
        [
          "complete",
          "Completado por el canal indicado",
          "Completed through the required channel",
        ],
        [
          "notrequired",
          "La modalidad no lo solicita",
          "Not required for the product",
        ],
      ],
    },
    {
      key: "documents",
      label: ["Documentación adicional", "Additional documents"],
      options: [
        ["none", "No solicitada", "Not requested"],
        ["requested", "Solicitada y pendiente", "Requested and outstanding"],
        [
          "sent",
          "Entregada por el canal indicado",
          "Submitted through the required channel",
        ],
      ],
    },
    {
      key: "written",
      label: ["Respuesta escrita disponible", "Written response available"],
      options: yesNo,
    },
    {
      key: "terms",
      label: [
        "Condiciones particulares comprobadas",
        "Individual policy terms checked",
      ],
      options: [
        ["pending", "Pendientes", "Outstanding"],
        ["confirmed", "Comprobadas", "Checked"],
      ],
    },
    {
      key: "purpose",
      label: ["Finalidad del seguro", "Purpose of insurance"],
      options: [
        [
          "ordinary",
          "Asistencia médica ordinaria",
          "Ordinary private healthcare",
        ],
        [
          "administrative",
          "También documentación administrativa",
          "Also administrative evidence",
        ],
      ],
    },
  ],
  nomad: [
    {
      key: "stage",
      label: ["Momento de preparación", "Current stage"],
      options: [
        ["planning", "Estoy organizando el traslado", "Planning the move"],
        [
          "application",
          "Estoy preparando la solicitud",
          "Preparing an application",
        ],
        ["resident", "Ya vivo en España", "Already living in Spain"],
      ],
    },
    {
      key: "activity",
      label: ["Tipo de actividad", "Work arrangement"],
      options: [
        ["employee", "Relación laboral", "Employee"],
        [
          "selfemployed",
          "Actividad profesional por cuenta propia",
          "Independent professional",
        ],
        ["unknown", "Pendiente de aclarar", "Not yet established"],
      ],
    },
    {
      key: "cover",
      label: ["Cobertura sanitaria", "Healthcare cover"],
      options: [
        ["public", "Pública confirmada", "Public entitlement confirmed"],
        [
          "exported",
          "Exportable con documento por comprobar",
          "Exported entitlement: document to check",
        ],
        ["private", "Póliza privada disponible", "Private policy available"],
        ["unknown", "Pendiente de confirmar", "Not confirmed"],
      ],
    },
    {
      key: "family",
      label: ["Grupo familiar", "Household"],
      options: [
        ["self", "Solo yo", "Just me"],
        ["couple", "Mi pareja y yo", "Partner and me"],
        ["family", "Familia", "Family"],
      ],
    },
    {
      key: "travel",
      label: ["Desplazamientos habituales", "Usual travel pattern"],
      options: [
        ["none", "Principalmente España", "Mainly Spain"],
        ["short", "Viajes cortos al extranjero", "Short trips abroad"],
        [
          "extended",
          "Estancias prolongadas en varios países",
          "Extended stays in several countries",
        ],
      ],
    },
    {
      key: "target",
      label: ["Fecha orientativa de preparación", "Indicative target date"],
      kind: "date",
      optional: true,
    },
  ],
  parents: [
    {
      key: "stage",
      label: ["Situación de llegada", "Arrival stage"],
      options: [
        ["before", "Llegada prevista", "Preparing arrival"],
        ["here", "Ya están en España", "Already in Spain"],
      ],
    },
    {
      key: "route",
      label: ["Vía administrativa identificada", "Known administrative route"],
      options: [
        ["unknown", "Pendiente de identificar", "Not established"],
        [
          "general",
          "Reagrupación: residente extranjero",
          "General family reunification",
        ],
        [
          "spanish",
          "Familiar de persona española",
          "Family of a Spanish national",
        ],
        ["eu", "Familiar de ciudadano UE", "Family of an EU citizen"],
        ["other", "No lucrativa u otra vía", "Non-lucrative or another route"],
      ],
    },
    {
      key: "age",
      label: ["Tramo orientativo de edad", "Broad age band"],
      options: [
        ["under65", "Menos de 65", "Under 65"],
        ["65to69", "65–69", "65–69"],
        ["70to84", "70–84", "70–84"],
        ["85plus", "85 o más", "85 or over"],
      ],
    },
    {
      key: "cover",
      label: ["Cobertura actual", "Current cover"],
      options: [
        ["public", "Pública reconocida", "Recognised public cover"],
        [
          "exported",
          "Posible derecho exportable",
          "Possible exported entitlement",
        ],
        ["private", "Privada", "Private"],
        ["none", "Sin cobertura identificada", "No identified cover"],
        ["unknown", "Pendiente de aclarar", "Not established"],
      ],
    },
    {
      key: "scope",
      label: ["Asistencia que buscáis", "Assistance you want"],
      options: [
        [
          "outpatient",
          "Consultas y pruebas: ambulatoria",
          "Consultations and tests: outpatient",
        ],
        ["hospital", "También hospitalización", "Including hospital treatment"],
        ["unknown", "Necesitamos comparar alcances", "Need to compare scopes"],
      ],
    },
    {
      key: "people",
      label: ["Número de familiares", "Number of relatives"],
      options: [
        ["one", "Uno", "One"],
        ["two", "Dos", "Two"],
        ["more", "Tres o más", "Three or more"],
      ],
    },
  ],
  business: [
    {
      key: "sector",
      label: ["Sector orientativo", "Broad sector"],
      options: [
        ["professional", "Servicios profesionales", "Professional services"],
        ["retail", "Comercio", "Retail"],
        ["hospitality", "Hostelería", "Hospitality"],
        [
          "construction",
          "Construcción e instalaciones",
          "Construction and installation",
        ],
        ["other", "Otra actividad", "Another activity"],
      ],
    },
    {
      key: "activity",
      label: ["Actividad principal", "Main activity"],
      options: [
        ["services", "Servicios", "Services"],
        ["products", "Productos", "Products"],
        ["both", "Servicios y productos", "Services and products"],
      ],
    },
    {
      key: "staff",
      label: ["Personas empleadas", "Employees"],
      options: yesNo,
    },
    {
      key: "premises",
      label: ["Local o lugar de trabajo", "Workplace"],
      options: [
        ["owned", "Local propio", "Owned premises"],
        ["rented", "Local alquilado", "Rented premises"],
        [
          "remote",
          "Actividad remota sin local propio de negocio",
          "Remote without separate business premises",
        ],
      ],
    },
    {
      key: "public",
      label: ["Atención presencial a clientes", "In-person customer access"],
      options: yesNo,
    },
    {
      key: "assets",
      label: ["Equipos y existencias", "Equipment and stock"],
      options: [
        [
          "none",
          "Sin bienes relevantes identificados",
          "No significant assets identified",
        ],
        ["equipment", "Equipos", "Equipment"],
        ["stock", "Existencias", "Stock"],
        ["both", "Equipos y existencias", "Equipment and stock"],
      ],
    },
    {
      key: "vehicles",
      label: ["Vehículos o transporte", "Vehicles or transport"],
      options: [
        ["none", "Sin uso identificado", "No identified use"],
        [
          "own",
          "Vehículos propios o de actividad",
          "Own or business-use vehicles",
        ],
        ["third", "Transporte por terceros", "Third-party transport"],
      ],
    },
    {
      key: "professional",
      label: [
        "Prestación de servicios profesionales",
        "Professional services supplied",
      ],
      options: yesNo,
    },
    {
      key: "technology",
      label: ["Dependencia tecnológica", "Technology dependence"],
      options: [
        ["low", "Limitada", "Limited"],
        ["high", "Esencial para operar", "Essential to operations"],
      ],
    },
  ],
};
export const incomeFields: SixthField[] = [
  {
    key: "net",
    kind: "money",
    label: [
      "Aportación neta mensual habitual de la actividad (€)",
      "Normal monthly net business contribution (€)",
    ],
    help: [
      "Después de costes profesionales ordinarios, antes de gastos del hogar; no facturación ni base reguladora.",
      "After ordinary business costs, before household spending; not turnover or the benefit calculation base.",
    ],
  },
  {
    key: "personal",
    kind: "money",
    label: [
      "Gastos mensuales esenciales del hogar (€)",
      "Essential monthly household costs (€)",
    ],
  },
  {
    key: "business",
    kind: "money",
    label: [
      "Gastos mensuales del negocio que continúan (€)",
      "Monthly business costs continuing during interruption (€)",
    ],
    help: [
      "Se incluyen una sola vez en la necesidad de caja, no se vuelven a restar de la aportación neta.",
      "Counted once in cash needs, not deducted again from net contribution.",
    ],
  },
  {
    key: "other",
    kind: "money",
    optional: true,
    label: [
      "Otros ingresos mensuales que permanecen (€)",
      "Other monthly income that continues (€)",
    ],
  },
  {
    key: "public",
    kind: "money",
    optional: true,
    label: [
      "Prestación pública mensual estimada por ti (€)",
      "Your estimated monthly public benefit (€)",
    ],
    help: [
      "En blanco: el escenario no cuenta con esa prestación. No se calcula automáticamente.",
      "Blank excludes this benefit from the scenario. It is not calculated automatically.",
    ],
  },
  {
    key: "private",
    kind: "money",
    optional: true,
    label: [
      "Indemnización privada mensual hipotética (€)",
      "Hypothetical monthly private benefit (€)",
    ],
  },
  {
    key: "duration",
    kind: "integer",
    label: ["Duración de la interrupción", "Interruption duration"],
  },
  {
    key: "unit",
    label: ["Unidad de duración", "Duration unit"],
    options: [
      ["days", "Días", "Days"],
      ["months", "Meses de 30 días (convención)", "30-day months (convention)"],
    ],
  },
  {
    key: "reserve",
    kind: "money",
    label: [
      "Reserva líquida destinada a este escenario (€)",
      "Liquid reserve earmarked for this scenario (€)",
    ],
  },
  ...(["public", "private"] as const).flatMap((key): SixthField[] => [
    {
      key: key + "Start",
      kind: "integer",
      optional: true,
      group: "advanced",
      label: [
        (key === "public" ? "Prestación pública" : "Indemnización privada") +
          ": primer día que se devenga",
        (key === "public" ? "Public benefit" : "Private benefit") +
          ": first accrual day",
      ],
    },
    {
      key: key + "Pay",
      kind: "integer",
      optional: true,
      group: "advanced",
      label: [
        (key === "public" ? "Prestación pública" : "Indemnización privada") +
          ": primer día de cobro",
        (key === "public" ? "Public benefit" : "Private benefit") +
          ": first receipt day",
      ],
    },
    {
      key: key + "Cycle",
      optional: true,
      group: "advanced",
      label: [
        (key === "public" ? "Prestación pública" : "Indemnización privada") +
          ": frecuencia hipotética de cobro",
        (key === "public" ? "Public benefit" : "Private benefit") +
          ": hypothetical receipt frequency",
      ],
      options: [
        ["1", "Diaria", "Daily"],
        ["30", "Cada 30 días", "Every 30 days"],
      ],
    },
  ]),
];
export const fieldsFor = (id: SixthId) =>
  id === "income" ? incomeFields : sixthFields[id];
export const emptySixth = (id: SixthId): SixthValues =>
  Object.fromEntries(fieldsFor(id).map((f) => [f.key, ""]));
export const pairText = (p: Pair, locale: SixthLocale) =>
  p[locale === "en" ? 1 : 0];

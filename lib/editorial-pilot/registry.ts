export type PilotLocale = 'es' | 'en';
export type PilotId =
  | 'switch'
  | 'underwriting'
  | 'nomad'
  | 'income'
  | 'parents'
  | 'business'

  | 'mortgage'
  | 'return'
  | 'international'
  | 'job'
  | 'single'
  | 'landlord'
  | 'insurance'
  | 'study'
  | 'senior'
  | 'property'
  | 'corporate'
  | 'copays'
  | 'life'
  | 'renewal'
  | 'passport'
  | 'sports'
  | 'funeral'
  | 'occupation'
  | 'latam';
export const pilotReviewed = '2026-12-04';
export const pilotRegistry = {
  switch: { es: 'cambiar-seguro-medico-sin-perder-antiguedad', en: 'switch-health-insurance-spain-waiting-periods' },
  underwriting: { es: 'seguro-medico-enfermedades-preexistentes', en: 'health-insurance-spain-pre-existing-conditions' },
  nomad: { es: 'seguro-medico-nomadas-digitales-espana', en: 'digital-nomad-health-insurance-spain-guide' },
  income: { es: 'proteger-ingresos-autonomo-incapacidad-temporal', en: 'income-protection-self-employed-spain' },
  parents: { es: 'seguro-medico-traer-padres-espana', en: 'health-insurance-bringing-parents-spain' },
  business: { es: 'que-seguros-necesita-pequena-empresa', en: 'insurance-small-business-needs-spain' },

  mortgage: {
    es: "cambiar-seguro-vida-banco-hipoteca",
    en: "switch-mortgage-life-insurance-bank-spain",
  },
  return: {
    es: "volver-a-espana-cobertura-medica",
    en: "moving-back-to-spain-healthcare-cover",
  },
  international: {
    es: "seguro-medico-internacional-expatriados-familias",
    en: "international-health-insurance-expats-families",
  },
  job: {
    es: "seguro-medico-cambiar-empresa",
    en: "health-insurance-changing-jobs-spain",
  },
  single: {
    es: "seguro-decesos-prima-unica",
    en: "single-premium-funeral-insurance-spain",
  },
  landlord: {
    es: "seguro-vivienda-alquilada-propietarios",
    en: "landlord-insurance-rental-property-spain",
  },


  passport: {
    es: 'seguro-medico-con-pasaporte-sin-nie',
    en: 'health-insurance-spain-passport-without-nie',
  },
  sports: {
    es: 'seguro-accidentes-deportistas-clubes',
    en: 'sports-accident-insurance-athletes-clubs-spain',
  },
  funeral: {
    es: 'cuanto-cuesta-funeral-espana',
    en: 'funeral-costs-spain-planning-guide',
  },
  occupation: {
    es: 'seguro-hogar-ocupacion-ilegal',
    en: 'home-insurance-illegal-occupation-spain',
  },
  latam: {
    es: 'estudiar-espana-desde-latinoamerica',
    en: 'studying-spain-from-latin-america',
  },
  copays: {
    es: 'seguro-medico-con-o-sin-copagos',
    en: 'health-insurance-with-or-without-copayments-spain',
  },
  life: {
    es: 'calcular-capital-seguro-vida',
    en: 'calculate-life-insurance-cover-spain',
  },
  renewal: {
    es: 'renovar-residencia-espana-seguro-medico',
    en: 'renewing-spanish-residency-health-insurance',
  },
  senior: {
    es: 'seguro-medico-extranjeros-mayores-70-espana',
    en: 'health-insurance-expats-over-70-spain',
  },
  property: {
    es: 'comprar-vivienda-espana-extranjero-proteger-propiedad',
    en: 'buying-property-spain-foreigner-protect-home',
  },
  corporate: {
    es: 'seguro-medico-empresas-internacionales-empleados-espana',
    en: 'health-insurance-international-companies-employees-spain',
  },
  insurance: {
    es: 'seguro-medico-antes-de-mudarse-a-espana',
    en: 'health-insurance-before-moving-to-spain',
  },
  study: {
    es: 'que-estudiar-en-espana-extranjeros',
    en: 'what-to-study-in-spain-international-students',
  },
} as const;
export function pilotPath(id: PilotId, locale: PilotLocale) {
  return `${locale === 'en' ? '/en' : ''}/blog/${pilotRegistry[id][locale]}`;
}
export function pilotLanguageTarget(pathname: string, locale: PilotLocale) {
  if (!/^\/(?:en\/)?blog\/[^/]+$/.test(pathname)) return undefined;
  const slug = pathname.split('/').filter(Boolean).at(-1);
  const id = (Object.keys(pilotRegistry) as PilotId[]).find((id) =>
    Object.values(pilotRegistry[id]).some((value) => value === slug),
  );
  return id ? pilotPath(id, locale === 'es' ? 'en' : 'es') : undefined;
}
export const pilotAsset = (name: string) => `/editorial-pilot/assets/${name}`;

export const pilotReviewedFor = (id: PilotId) =>
  ['switch', 'underwriting', 'nomad', 'income', 'parents', 'business'].includes(id) ? '2026-12-14' :
  ['mortgage', 'return', 'international', 'job', 'single', 'landlord'].includes(id) ? '2026-12-10' :
  ['passport', 'sports', 'funeral', 'occupation', 'latam'].includes(id)
    ? '2026-12-09'
    : ['senior', 'property', 'corporate', 'copays', 'life', 'renewal'].includes(
          id,
        )
      ? '2026-12-08'
      : pilotReviewed;

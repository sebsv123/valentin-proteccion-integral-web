import closure from "./legacy-editorial-closure-sources.json";
import type { PilotId } from "./editorial-pilot/registry";
/** Intent-led links to existing published resources, not category-wide backlink insertion. */
export const legacyResourceTargets: Record<string, PilotId[]> = {
  "blog-health-value-2026": ["copays", "insurance"],
  "blog-insurance-reviews": ["copays"],
  "blog-add-people-health-policy": ["insurance", "senior"],
  "blog-newborn-health-cover": ["insurance"],
  "blog-policy-cover-details": ["renewal"],
  "blog-health-travel-assistance": ["international", "return"],
  "blog-term-life-insurance": ["life"],
  "blog-life-insurance-types": ["life", "mortgage"],
  "blog-insurance-agent-benefits": [],
  "blog-private-health-madrid": ["copays"],
  "blog-best-health-madrid-2026": ["copays", "senior"],
  "blog-health-guide-spain-2026": ["copays", "insurance"],
  "blog-family-life-insurance": ["life", "mortgage"],
  "blog-pet-insurance-worth-it": [],
  "blog-mortgage-life-insurance": ["mortgage", "life"],
  "blog-dog-liability-madrid-law": [],
  "blog-advisor-vs-comparison-site": [],
  "blog-insurance-boadilla": ["life", "property"],
  "blog-mandatory-dog-insurance-madrid": [],
  "blog-health-insurance-cost-madrid": ["copays"],
  "blog-family-dental-madrid": [],
  "blog-self-employed-health-madrid": ["copays", "job"],
  "blog-mortgage-life-boadilla": ["mortgage", "life"],
  "blog-employer-accident-insurance-madrid": [],
  "blog-retirement-savings-madrid": [],
  "blog-self-employed-health-tax": ["copays", "corporate"],
  "blog-family-funeral-madrid": ["funeral", "single"],
  "blog-dental-vs-health-madrid": ["copays"],
  "blog-sunscreen-guide": [],
  "blog-mortgage-disability-gap-2026": ["mortgage", "life"],
  "blog-family-protection-18000-2026": ["life", "funeral"],
  "blog-european-pet-passport-2026": [],
  "blog-fbi-background-check-spain": ["insurance", "renewal"],
  "blog-moving-usa-spain-documents-insurance": ["insurance", "property"],
};
// Sports accident insurance and employer collective-agreement cover are distinct.
// Do not suggest the sports selector for statutory employer obligations.
export const legacyCuratedRelated: Record<string, string[]> = {
  "blog-pet-insurance-worth-it": [
    "blog-mandatory-dog-insurance-madrid",
    "blog-dog-liability-madrid-law",
  ],
  "blog-mandatory-dog-insurance-madrid": [
    "blog-dog-liability-madrid-law",
    "blog-pet-insurance-worth-it",
  ],
  "blog-dog-liability-madrid-law": [
    "blog-mandatory-dog-insurance-madrid",
    "blog-pet-insurance-worth-it",
  ],
  "blog-family-dental-madrid": [
    "blog-dental-vs-health-madrid",
    "blog-policy-cover-details",
  ],
  "blog-retirement-savings-madrid": [
    "blog-life-insurance-types",
    "blog-policy-cover-details",
  ],
  "blog-sunscreen-guide": [
    "blog-health-travel-assistance",
    "blog-policy-cover-details",
  ],
  "blog-insurance-agent-benefits": [
    "blog-policy-cover-details",
    "blog-insurance-reviews",
  ],
  "blog-advisor-vs-comparison-site": [
    "blog-insurance-reviews",
    "blog-policy-cover-details",
  ],
};
const initialReviewedLegacyIds = [
  "blog-health-value-2026",
  "blog-insurance-reviews",
  "blog-newborn-health-cover",
  "blog-family-life-insurance",
  "blog-mandatory-dog-insurance-madrid",
  "blog-dog-liability-madrid-law",
  "blog-self-employed-health-madrid",
  "blog-family-funeral-madrid",
  "blog-retirement-savings-madrid",
  "blog-term-life-insurance",
  "blog-life-insurance-types",
  "blog-add-people-health-policy",
  "blog-mortgage-life-boadilla",
] as const;
export const reviewedLegacyIds = [
  ...initialReviewedLegacyIds,
  ...Object.keys(closure),
] as const;
export const legacyReviewDateFor = (id: string) =>
  closure[id as keyof typeof closure]?.reviewedAt ?? "2026-12-11";
export const legacyReviewDate = "2026-12-11";
export const legacySources = (id: string) => {
  const completed = closure[id as keyof typeof closure];
  if (completed) return completed.sources;
  if (!(reviewedLegacyIds as readonly string[]).includes(id)) return [];
  const base = [
    {
      title: "Ley de Contrato de Seguro · Insurance Contract Act",
      href: "https://www.boe.es/buscar/act.php?id=BOE-A-1980-22501",
    },
  ];
  if (id.includes("dog-"))
    return [
      {
        title:
          "Ayuntamiento de Madrid: ordenanza, artículo 6 · Municipal ordinance",
        href: "https://www.madrid.es/UnidadesDescentralizadas/Salud/Animales/EspInformativos/ServiciosVeterinarios/ficheros/omrtpanimales.pdf",
      },
      {
        title:
          "Comunidad de Madrid: preguntas sobre seguros · Regional consumer guidance",
        href: "https://www.comunidad.madrid/consumo/preguntas-frecuentes-seguros",
      },
    ];
  if (id === "blog-newborn-health-cover")
    return [
      ...base,
      {
        title: "ASISA: embarazo y recién nacido · Pregnancy and newborn FAQ",
        href: "https://www.asisa.es/preguntas-frecuentes/seguros-asisa/asisa-salud/coberturas/tengo-una-poliza-privada-de-salud-y-estoy-embarazada",
      },
    ];
  if (
    id === "blog-self-employed-health-madrid" ||
    id === "blog-retirement-savings-madrid"
  )
    return [
      ...base,
      {
        title: "Ley del IRPF · Personal Income Tax Act",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764",
      },
    ];
  if (id.includes("mortgage") || id === "blog-life-insurance-types")
    return [
      ...base,
      {
        title: "Ley 5/2019, artículo 17 · Mortgage credit law",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814#a17",
      },
    ];
  return base;
};

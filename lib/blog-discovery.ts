import type { BlogPost } from "./blog";
export const editorialTopics = {
  health: ["Salud", "Health"],
  life: ["Vida y familia", "Life and family"],
  mortgage: ["Hipoteca", "Mortgage"],
  home: ["Hogar", "Home"],
  business: ["Empresas y autónomos", "Business and self-employed"],
  foreigners: ["Extranjería y movilidad", "Moving to Spain"],
  education: ["Estudios", "Education"],
  accidents: ["Accidentes", "Accidents"],
  funeral: ["Decesos", "Funeral planning"],
  pets: ["Mascotas", "Pets"],
  documents: ["Contratos y trámites", "Policies and paperwork"],
  wellbeing: ["Prevención", "Prevention"],
  local: ["Madrid y Boadilla", "Madrid and Boadilla"],
} as const;
export type EditorialTopic = keyof typeof editorialTopics;
const groups: [EditorialTopic, string[]][] = [
  [
    "health",
    [
      "health-value-2026",
      "add-people-health-policy",
      "newborn-health-cover",
      "private-health-madrid",
      "best-health-madrid-2026",
      "health-guide-spain-2026",
      "health-insurance-cost-madrid",
      "self-employed-health-madrid",
      "self-employed-health-tax",
      "family-dental-madrid",
      "dental-vs-health-madrid",
      "health-travel-assistance",
      "pilot-insurance",
      "pilot-senior",
      "pilot-corporate",
      "pilot-copays",
      "pilot-renewal",
      "pilot-passport",
      "pilot-return",
      "pilot-international",
      "pilot-job",
      "pilot-switch", "pilot-underwriting", "pilot-nomad", "pilot-parents",
    ],
  ],
  [
    "life",
    [
      "term-life-insurance",
      "life-insurance-types",
      "family-life-insurance",
      "mortgage-life-insurance",
      "mortgage-life-boadilla",
      "mortgage-disability-gap-2026",
      "family-protection-18000-2026",
      "retirement-savings-madrid",
      "pilot-life",
      "pilot-mortgage",
    ],
  ],
  [
    "mortgage",
    [
      "mortgage-life-insurance",
      "mortgage-life-boadilla",
      "mortgage-disability-gap-2026",
      "pilot-mortgage",
    ],
  ],
  ["home", ["pilot-property", "pilot-occupation", "pilot-landlord"]],
  [
    "business",
    [
      "pilot-income", "pilot-business",
      "self-employed-health-madrid",
      "self-employed-health-tax",
      "employer-accident-insurance-madrid",
      "pilot-corporate",
      "pilot-job",
    ],
  ],
  [
    "foreigners",
    [
      "pilot-nomad", "pilot-parents",
      "fbi-background-check-spain",
      "moving-usa-spain-documents-insurance",
      "pilot-insurance",
      "pilot-senior",
      "pilot-renewal",
      "pilot-passport",
      "pilot-study",
      "pilot-latam",
      "pilot-return",
      "pilot-international",
      "pilot-property",
    ],
  ],
  ["education", ["pilot-study", "pilot-latam"]],
  [
    "accidents",
    [
      "pilot-business",
      "employer-accident-insurance-madrid",
      "pilot-sports",
      "mortgage-disability-gap-2026",
    ],
  ],
  [
    "funeral",
    [
      "family-funeral-madrid",
      "family-protection-18000-2026",
      "pilot-funeral",
      "pilot-single",
    ],
  ],
  [
    "pets",
    [
      "pet-insurance-worth-it",
      "dog-liability-madrid-law",
      "mandatory-dog-insurance-madrid",
      "european-pet-passport-2026",
    ],
  ],
  [
    "documents",
    [
      "pilot-switch", "pilot-underwriting", "pilot-nomad", "pilot-parents",
      "insurance-reviews",
      "policy-cover-details",
      "insurance-agent-benefits",
      "advisor-vs-comparison-site",
      "fbi-background-check-spain",
      "moving-usa-spain-documents-insurance",
      "european-pet-passport-2026",
      "pilot-renewal",
    ],
  ],
  ["wellbeing", ["sunscreen-guide"]],
  [
    "local",
    [
      "insurance-boadilla",
      "private-health-madrid",
      "best-health-madrid-2026",
      "health-insurance-cost-madrid",
      "self-employed-health-madrid",
      "self-employed-health-tax",
      "family-dental-madrid",
      "mortgage-life-boadilla",
      "employer-accident-insurance-madrid",
      "retirement-savings-madrid",
      "mandatory-dog-insurance-madrid",
      "dog-liability-madrid-law",
      "family-funeral-madrid",
      "dental-vs-health-madrid",
    ],
  ],
];
export const topicsForArticle = (id: string): EditorialTopic[] =>
  groups
    .filter(([, ids]) => ids.includes(id.replace(/^blog-/, "")))
    .map(([topic]) => topic);
export const normalizeEditorialSearch = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .trim();

export type BlogIndexPost = Pick<
  BlogPost,
  | "slug"
  | "title"
  | "excerpt"
  | "image"
  | "imageAlt"
  | "date"
  | "dateModified"
  | "readTime"
  | "category"
> & {
  id: string;
  pexelsImage: string;
  topics: EditorialTopic[];
  organizationalAuthor: boolean;
};

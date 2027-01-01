import { englishProducts, englishSubpages } from './product-english';
import type { Product, ProductSubpage } from './products';

export type ProductLocale = 'es' | 'en';
export const productPathnames = {
  '/seguros/accidentes': '/en/insurance/accident-insurance',
  '/seguros/accidentes/pyme-autonomos': '/en/insurance/accident-insurance/business-self-employed',
  '/seguros/decesos': '/en/insurance/funeral-insurance',
  '/seguros/decesos/familias': '/en/insurance/funeral-insurance/families',
  '/seguros/dental': '/en/insurance/dental-insurance',
  '/seguros/dental/familias': '/en/insurance/dental-insurance/families',
  '/seguros/mascotas': '/en/insurance/pet-insurance',
  '/seguros/mascotas/responsabilidad-civil': '/en/insurance/pet-insurance/civil-liability',
  '/seguros/salud/completa': '/en/insurance/health-insurance/comprehensive',
  '/seguros/salud/familias': '/en/insurance/health-insurance/families',
  '/seguros/salud/reembolso': '/en/insurance/health-insurance/reimbursement',
  '/seguros/salud/senior': '/en/insurance/health-insurance/senior',
  '/seguros/viaje': '/en/insurance/travel-insurance',
  '/seguros/viaje/estudios': '/en/insurance/travel-insurance/students',
} as const;

export type ProductPathname = keyof typeof productPathnames;
const productLocaleAvailability: Record<string, { es: boolean; en: boolean }> = {
  'accidentes': { es: false, en: true },
  'accidentes/pyme-autonomos': { es: false, en: true },
};

export const unavailableLocalePathnames = {
  es: ['/seguros/accidentes-decesos'],
  en: ['/insurance/accident-insurance', '/insurance/accident-insurance/business-self-employed', '/seguros/accidentes', '/seguros/accidentes/pyme-autonomos'],
} as const;

export function getProductAlternateLanguages(key: string, esUrl: string, enUrl: string) {
  const availability = productLocaleAvailability[key] ?? { es: true, en: true };
  const languages: Record<string, string> = {};
  if (availability.es) languages.es = esUrl;
  if (availability.en) languages.en = enUrl;
  if (availability.es && availability.en) languages['x-default'] = esUrl;
  return languages;
}

const mainPaths: Record<string, string> = { accidentes: '/en/insurance/accident-insurance', decesos: '/en/insurance/funeral-insurance', dental: '/en/insurance/dental-insurance', mascotas: '/en/insurance/pet-insurance', viaje: '/en/insurance/travel-insurance', salud: '/en/insurance/health' };

export function getLocalizedProduct(product: Product, locale: ProductLocale): Product {
  if (locale === 'es') return product;
  const copy = englishProducts[product.slug];
  if (!copy) throw new Error(`Missing English product: ${product.slug}`);
  return { ...product, ...copy, incentive: copy.incentive };
}

export function getLocalizedSubpage(subpage: ProductSubpage, locale: ProductLocale): ProductSubpage {
  if (locale === 'es') return subpage;
  const key = `${subpage.parent}-${subpage.slug}`;
  const copy = englishSubpages[key];
  if (!copy) throw new Error(`Missing English subpage: ${key}`);
  return { ...subpage, ...copy };
}

export function localizedProductPath(slug: string, locale: ProductLocale) { return locale === 'en' ? mainPaths[slug] ?? `/en/insurance/${slug}` : slug === "accidentes" ? "/seguros/accidentes-decesos" : `/seguros/${slug}`; }
export function localizedSubpagePath(parent: string, subslug: string, locale: ProductLocale) { const es = `/seguros/${parent}/${subslug}`; if (parent === 'salud' && subslug === 'extranjeros') return locale === 'en' ? '/en/insurance/health/foreigners' : '/seguros/salud-extranjeros'; return locale === 'en' ? productPathnames[es as ProductPathname] ?? `/en/insurance/${parent}/${subslug}` : es; }
export function resolveProductSlug(value: string) { if (value === 'health' || value === 'health-insurance') return 'salud'; const found = Object.entries(mainPaths).find(([, path]) => path.endsWith(`/${value}`)); return found?.[0] ?? value; }
export function resolveSubpage(parentValue: string, subValue: string) { const parent = resolveProductSlug(parentValue); const found = Object.entries(productPathnames).find(([, path]) => path.endsWith(`/${subValue}`) && path.includes(`/insurance/${valueSegment(parent)}/`)); return found ? found[0].split('/').slice(-1)[0] : subValue; }
function valueSegment(parent: string) { return parent === 'salud' ? 'health-insurance' : parent === 'accidentes' ? 'accident-insurance' : parent === 'decesos' ? 'funeral-insurance' : parent === 'dental' ? 'dental-insurance' : parent === 'mascotas' ? 'pet-insurance' : parent === 'viaje' ? 'travel-insurance' : parent; }

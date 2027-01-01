import { blueprintWhatsAppMessage, referralPartnerName, type BlueprintPartner } from './blueprint-referral.ts';

// The form's public codes are stable across languages. Never interpolate query text.
export const contactProducts = {
  general: { es: 'Consulta general', en: 'General enquiry' },
  salud: { es: 'Seguro de salud', en: 'Health insurance' },
  vida: { es: 'Seguro de vida', en: 'Life insurance' },
  negocio: { es: 'Seguro de negocio o pyme', en: 'Business insurance' },
  'proteccion-juridica': { es: 'Seguro de protección jurídica', en: 'Legal expenses insurance' },
  electrodomesticos: { es: 'Seguro de electrodomésticos', en: 'Home appliance insurance' },
  mascotas: { es: 'Seguro de mascotas', en: 'Pet insurance' },
  accidentes: { es: 'Seguro de accidentes', en: 'Accident insurance' },
  dental: { es: 'Seguro dental', en: 'Dental insurance' },
  decesos: { es: 'Seguro de decesos', en: 'Funeral insurance' },
  'accidentes-decesos': { es: 'Accidentes y decesos', en: 'Accident and funeral insurance' },
  viaje: { es: 'Seguro de viaje', en: 'Travel insurance' },
};

export type ContactProduct = keyof typeof contactProducts;

export function isContactProduct(value: unknown): value is ContactProduct {
  return typeof value === 'string' && Object.hasOwn(contactProducts, value);
}

export function contactProduct(value: unknown): ContactProduct {
  return isContactProduct(value) ? value : 'general';
}

// Match only product routes. Articles, profiles and multi-product indexes stay neutral.
const roots: Record<string, ContactProduct> = {
  '/seguros/salud': 'salud',
  '/seguros/salud-extranjeros': 'salud',
  '/seguros/mascotas': 'mascotas',
  '/seguros/dental': 'dental',
  '/seguros/accidentes': 'accidentes',
  '/seguros/accidentes-decesos': 'accidentes-decesos',
  '/seguros/decesos': 'decesos',
  '/seguros/viaje': 'viaje',
  '/en/insurance/health': 'salud',
  '/en/insurance/health-insurance': 'salud',
  '/en/insurance/pet-insurance': 'mascotas',
  '/en/insurance/dental-insurance': 'dental',
  '/en/insurance/accident-insurance': 'accidentes',
  // next-intl renders this internal path on the server before hydration.
  '/en/seguros/accidentes': 'accidentes',
  '/en/insurance/funeral-insurance': 'decesos',
  '/en/insurance/travel-insurance': 'viaje',
};

export function productFromPath(pathname: string): ContactProduct | undefined {
  const root = pathname.split('/').slice(0, pathname.startsWith('/en/') ? 4 : 3).join('/');
  return roots[root];
}

export function contactHref(locale: 'es' | 'en', product: ContactProduct) {
  const en = locale === 'en';
  const base = en ? '/en/contact' : '/contacto';
  return product === 'general' ? base : `${base}?${en ? 'product' : 'producto'}=${product}`;
}

export function productEnquiry(locale: 'es' | 'en', product: ContactProduct, partner?: BlueprintPartner) {
  const en = locale === 'en';
  if (product === 'general' && partner === 'gottalovespain') return blueprintWhatsAppMessage(locale, partner);
  const subject = product === 'general' ? (en ? 'insurance' : 'seguros') : contactProducts[product][locale].toLowerCase();
  if (en) {
    const intro = partner ? `Hello, ${referralPartnerName(partner)} referred me to VPI.` : 'Hello.';
    return `${intro} I would like some guidance on ${subject}.`;
  }
  const intro = partner ? `Hola, vengo de ${referralPartnerName(partner)}.` : 'Hola.';
  return `${intro} Me gustaría recibir información sobre ${subject}.`;
}

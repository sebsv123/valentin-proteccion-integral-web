import { getBlueprintPartner, referralPartnerName } from './blueprint-referral.ts';
import { siteConfig } from './site-config.ts';
export const corporateEmail = siteConfig.contact.email;
export type EmailLocale = 'es' | 'en';
export type EmailContext =
  'general' | 'insurance' | 'education' | 'business' | 'home';
const subjects = {
  es: {
    general: 'Consulta general',
    insurance: 'Consulta sobre seguros',
    education: 'Orientación sobre formación en España',
    business: 'Consulta para empresas',
    home: 'Consulta sobre seguro de hogar',
  },
  en: {
    general: 'General enquiry',
    insurance: 'Insurance enquiry',
    education: 'Study options in Spain',
    business: 'Business insurance enquiry',
    home: 'Home insurance enquiry',
  },
};
/** Only a public page family and an allowlisted collaborator code. Never personal data or answers. */
export function emailContextForPath(path: string): EmailContext {
  if (/(?:empresas|business)/.test(path)) return 'business';
  if (/(?:hogar|property|home-insurance|insurance\/home)/.test(path))
    return 'home';
  if (/(?:que-estudiar|what-to-study|formacion|education)/.test(path))
    return 'education';
  if (/(?:seguros|insurance|extranjeros|foreigners|visados)/.test(path))
    return 'insurance';
  return 'general';
}
export function buildEmailHref(
  locale: EmailLocale,
  context: EmailContext = 'general',
  partner?: string,
) {
  const query = new URLSearchParams({
    subject: `VPI · ${subjects[locale][context]}`,
  });
  if (getBlueprintPartner(partner))
    query.set(
      'body',
      locale === 'es'
        ? `Procedencia de la consulta: ${referralPartnerName(getBlueprintPartner(partner))}.`
        : `Enquiry source: ${referralPartnerName(getBlueprintPartner(partner))}.`,
    );
  return `mailto:${corporateEmail}?${query.toString().replace(/\+/g, '%20')}`;
}

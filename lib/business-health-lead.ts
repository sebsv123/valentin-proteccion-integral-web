import { isReasonablePhone } from './contact-phone.ts';
import { z } from 'zod';

export type BusinessHealthLocale = 'es' | 'en';
export const businessNotesLimit = 1000;
const deliveryLimit = 1500;

function fields(locale: BusinessHealthLocale) {
  const en = locale === 'en';
  const select = en ? 'Select an option.' : 'Selecciona una opción.';
  const profile = en ? 'Select your profile.' : 'Selecciona tu perfil.';
  return z.object({
    profile: z.enum(['autonomo', 'empresa'], { message: profile }),
    fullName: z.string().trim().min(2, en ? 'Enter your full name.' : 'Indica tu nombre y apellidos.')
      .max(160, en ? 'Use at most 160 characters.' : 'Utiliza como máximo 160 caracteres.'),
    company: z.string().trim().optional(),
    email: z.string().trim().email(en ? 'Enter a valid email address.' : 'Añade un email válido.')
      .max(180, en ? 'Use at most 180 characters.' : 'Utiliza como máximo 180 caracteres.'),
    phone: z.string().trim().refine(isReasonablePhone, en
      ? 'Enter a valid phone number. Include the country code for international numbers.'
      : 'Añade un teléfono válido. Incluye el prefijo del país si es internacional.'),
    province: z.string().trim().min(2, en ? 'Enter the province.' : 'Indica la provincia.'),
    teamSize: z.string().min(1, select),
    coverage: z.string().min(1, select),
    startDate: z.string().optional(),
    financing: z.string().optional(),
    message: z.string().max(businessNotesLimit, en
      ? 'Shorten your notes to 1,000 characters or fewer.'
      : 'Reduce las observaciones a un máximo de 1.000 caracteres.').optional(),
    consent: z.boolean().refine(Boolean, en
      ? 'Please give your consent so we can respond.'
      : 'Necesitamos tu consentimiento para responderte.'),
    website: z.string().max(0).optional(),
  });
}

export type BusinessHealthValues = z.infer<ReturnType<typeof fields>>;

function compose(values: BusinessHealthValues, locale: BusinessHealthLocale) {
  const en = locale === 'en';
  const profileLabel = values.profile === 'autonomo' ? (en ? 'self-employed' : 'autónomo') : (en ? 'business' : 'empresa');
  return [
    `Origen: /${en ? 'en/business/health-insurance' : 'empresas/salud'}`,
    `Perfil: ${profileLabel}`,
    values.company ? `Empresa: ${values.company}` : '',
    `Email: ${values.email}`,
    `Provincia: ${values.province}`,
    `Personas: ${values.teamSize}`,
    `Cobertura: ${values.coverage}`,
    values.startDate ? `Implantación: ${values.startDate}` : '',
    values.financing ? `Financiación: ${values.financing}` : '',
    values.message ? `Observaciones: ${values.message}` : '',
  ].filter(Boolean).join('\n');
}

export function businessHealthSchemaFor(locale: BusinessHealthLocale) {
  const en = locale === 'en';
  return fields(locale).superRefine((values, context) => {
    if (values.profile === 'empresa' && (!values.company || values.company.length < 2)) {
      context.addIssue({ code: 'custom', path: ['company'], message: en
        ? 'Enter the business name.' : 'Indica el nombre de la empresa.' });
    }
    // Validate the actual message sent to the API, including its labels and separators.
    const extra = compose(values, locale).trim().length - deliveryLimit;
    if (extra <= 0 || (values.message?.length ?? 0) > businessNotesLimit) return;
    if (values.message && values.message.length >= extra) {
      context.addIssue({ code: 'custom', path: ['message'], message: en
        ? `The combined request exceeds 1,500 characters. Shorten your notes by at least ${extra}.`
        : `La solicitud completa supera los 1.500 caracteres. Reduce las observaciones en al menos ${extra}.` });
    } else {
      context.addIssue({ code: 'custom', path: [(values.company?.length ?? 0) > values.province.length ? 'company' : 'province'],
        message: en ? 'The combined request exceeds 1,500 characters. Shorten this field.'
          : 'La solicitud completa supera los 1.500 caracteres. Acorta este campo.' });
    }
  });
}

export const businessHealthSchema = businessHealthSchemaFor('es');
export const businessHealthSchemaEn = businessHealthSchemaFor('en');

export function buildBusinessHealthLeadPayload(values: BusinessHealthValues, locale: BusinessHealthLocale, page: { url: string; referrer: string }) {
  return {
    source: 'business-health-form',
    name: values.fullName,
    phone: values.phone,
    email: values.email,
    interest: 'salud-empresas-autonomos',
    message: compose(values, locale),
    consent: values.consent,
    website: values.website || '',
    pageUrl: page.url,
    referrer: page.referrer,
  };
}

export function isBusinessHealthLeadSuccess(httpOk: boolean, data: unknown): boolean {
  return httpOk && typeof data === 'object' && data !== null && 'success' in data && data.success === true;
}

export function businessDeliveryError(locale: BusinessHealthLocale, status?: number) {
  if (status === 400 || status === 413) return locale === 'en'
    ? 'We could not accept these details. Check the fields and message length before trying again.'
    : 'No hemos podido aceptar estos datos. Revisa los campos y la extensión del mensaje antes de volver a intentarlo.';
  return locale === 'en'
    ? 'We could not confirm receipt. Your details are still in the form. Please try again later.'
    : 'No hemos podido confirmar la recepción. Tus datos siguen en el formulario. Puedes volver a intentarlo más tarde.';
}

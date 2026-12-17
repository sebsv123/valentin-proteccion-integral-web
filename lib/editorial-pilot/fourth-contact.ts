import { referralPartnerName, getBlueprintPartner } from '../../lib/blueprint-referral.ts';
import type { FourthId, FourthLocale, Words } from './fourth-models.ts';
import { words } from './fourth-models.ts';
/** Voluntary contact is deliberately generic: never interpolate answers, documents or amounts. */
const messages: Record<FourthId, Words> = {
  passport: [
    'Hola, me gustaría consultar opciones de seguro médico con VPI.',
    'Hello, I would like to discuss health insurance options with VPI.',
  ],
  sports: [
    'Hola, me gustaría consultar un seguro de accidentes deportivos individual o colectivo con VPI.',
    'Hello, I would like to discuss individual or group sports accident insurance with VPI.',
  ],
  funeral: [
    'Hola, me gustaría revisar opciones de protección de decesos con VPI.',
    'Hello, I would like to review funeral insurance options with VPI.',
  ],
  occupation: [
    'Hola, me gustaría consultar opciones de seguro de hogar con VPI.',
    'Hello, I would like to discuss home insurance options with VPI.',
  ],
  latam: [
    'Hola, me gustaría recibir orientación sobre formación en España y seguro médico con VPI.',
    'Hello, I would like guidance on studying in Spain and health insurance with VPI.',
  ],
};
export const fourthContactMessage = (
  id: FourthId,
  locale: FourthLocale,
  partner?: string,
) =>
  words(messages[id], locale) +
  (getBlueprintPartner(partner) ? ` ${referralPartnerName(getBlueprintPartner(partner))}.` : '');

import type { VisaKnowledgePageKey } from './visa-health-knowledge';

// Public topic only. Do not infer the sender's circumstances from the page.
export const visaEnquiries = {
  hub: {
    es: 'Hola, me gustaría consultar qué seguro médico puede servir para un trámite de visado en España.',
    en: 'Hello, could you advise me on health insurance for a Spanish visa application?',
  },
  student: {
    es: 'Hola, me gustaría recibir información y un presupuesto de seguro médico para el visado de estudios en España.',
    en: 'Hello, could you advise me on health insurance for a Spanish student visa and provide a quote?',
  },
  nonLucrative: {
    es: 'Hola, me gustaría consultar las opciones de seguro médico para la residencia no lucrativa en España.',
    en: 'Hello, could you explain the health insurance options for a Spanish non-lucrative residence visa?',
  },
  digitalNomad: {
    es: 'Hola, me gustaría revisar las opciones de seguro médico para la residencia por teletrabajo internacional en España.',
    en: 'Hello, could you advise me on health insurance for Spain’s digital nomad visa?',
  },
  tracker: {
    es: 'Hola, me gustaría saber cómo comprobar si el certificado del seguro médico cumple los requisitos del consulado.',
    en: 'Hello, how can I check whether a health insurance certificate meets the consulate’s requirements?',
  },
} satisfies Record<VisaKnowledgePageKey, Record<'es' | 'en', string>>;

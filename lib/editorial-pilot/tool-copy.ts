import { batchToolCopy } from './batch-copy.ts';
export const toolCopy = {
  es: {
    ...batchToolCopy.es,
    insurance: {
      title: 'Prepara tu seguro médico en España',
      intro:
        'Tres respuestas para preparar tu próxima conversación. No evaluamos admisión al seguro ni elegibilidad migratoria.',
      questions: [
        {
          key: 'reason',
          label: 'Motivo de estancia',
          options: [
            ['studies', 'Estudios'],
            ['residence', 'Primera solicitud de residencia'],
            ['renewal', 'Renovación'],
            ['retirement', 'Jubilación'],
          ],
        },
        {
          key: 'stage',
          label: 'Momento del proceso',
          options: [
            ['planning', 'Todavía estoy organizando mi traslado'],
            ['application', 'Ya estoy preparando el trámite'],
            ['here', 'Ya estoy en España'],
          ],
        },
        {
          key: 'people',
          label: 'Personas que necesitan cobertura',
          options: [
            ['self', 'Solo para mí'],
            ['couple', 'Mi pareja y yo'],
            ['family', 'Mi familia'],
          ],
        },
      ],
    },
    study: {
      title: '¿Qué te gustaría estudiar en España?',
      intro:
        'Explora opciones y preguntas que hacer al centro. La coincidencia de área no acredita admisión ni validez para un visado.',
      questions: [
        {
          key: 'area',
          label: 'Área de interés',
          options: [
            ['beauty', 'Estética e imagen personal'],
            ['technical', 'Electricidad, climatización e industria'],
            ['business', 'Empresa, marketing y comercio'],
            ['hospitality', 'Hostelería y restauración'],
            ['health', 'Cuidados de la salud'],
            ['undecided', 'Todavía no lo tengo decidido'],
          ],
        },
        {
          key: 'location',
          label: 'Ubicación actual',
          options: [
            ['outside', 'Fuera de España'],
            ['inside', 'En España'],
          ],
        },
        {
          key: 'choice',
          label: 'Situación formativa',
          options: [
            ['searching', 'Todavía estoy buscando formación'],
            ['chosen', 'Ya he elegido una formación'],
          ],
        },
      ],
    },
    choose: 'Selecciona una opción',
    result: 'Tus próximos pasos',
    selected: 'Tu punto de partida',
    empty: 'Completa las tres selecciones para ver tus próximos pasos.',
    reset: 'Reiniciar respuestas',
    copy: 'Copiar recomendaciones',
    copied: 'Recomendaciones copiadas.',
    copyFailed:
      'No se pudo copiar. Selecciona el texto del resultado para copiarlo manualmente.',
    print: 'Imprimir recomendaciones',
    contactInsurance: 'Consultar mi seguro con VPI',
    contactStudy: 'Consultar opciones de formación',
    insuranceLink: 'Ver seguros para extranjeros',
    studentsLink: 'Ir al recorrido de seguros para estudiantes',
    partnerTitle: 'Centros cuyo catálogo coincide con el área',
    noMatch:
      'No mostramos un centro sin encaje acreditado. Concreta el área y consulta los registros educativos oficiales; VPI puede orientarte sobre qué preguntas preparar.',
    caveat:
      'Orientación práctica, no decisión de elegibilidad, suscripción, admisión académica ni asesoramiento jurídico. La autoridad, el centro y la aseguradora valoran sus respectivos requisitos.',
    official: 'Visitar la web oficial',
    collaboration: 'Colaborador de VPI · sin envío automático de datos',
    noJs: 'El interactivo necesita JavaScript. Puedes leer la guía y utilizar la checklist y el PDF sin activarlo.',
  },
  en: {
    ...batchToolCopy.en,
    insurance: {
      title: 'Prepare Your Health Insurance in Spain',
      intro:
        'Three answers to prepare your next conversation. This does not assess insurance acceptance or immigration eligibility.',
      questions: [
        {
          key: 'reason',
          label: 'Reason for your stay',
          options: [
            ['studies', 'Studies'],
            ['residence', 'First residence application'],
            ['renewal', 'Renewal'],
            ['retirement', 'Retirement'],
          ],
        },
        {
          key: 'stage',
          label: 'Where you are in the process',
          options: [
            ['planning', 'I am still planning my move'],
            ['application', 'I am preparing my application'],
            ['here', 'I am already in Spain'],
          ],
        },
        {
          key: 'people',
          label: 'Who needs cover',
          options: [
            ['self', 'Just me'],
            ['couple', 'My partner and me'],
            ['family', 'My family'],
          ],
        },
      ],
    },
    study: {
      title: 'What Would You Like to Study in Spain?',
      intro:
        'Explore options and questions for a training provider. A subject match does not establish admission or suitability for a visa.',
      questions: [
        {
          key: 'area',
          label: 'Your area of interest',
          options: [
            ['beauty', 'Beauty and personal care'],
            ['technical', 'Electrical work, air conditioning and industry'],
            ['business', 'Business, marketing and commerce'],
            ['hospitality', 'Hospitality and catering'],
            ['health', 'Healthcare-related training'],
            ['undecided', 'I have not decided yet'],
          ],
        },
        {
          key: 'location',
          label: 'Where you are now',
          options: [
            ['outside', 'Outside Spain'],
            ['inside', 'In Spain'],
          ],
        },
        {
          key: 'choice',
          label: 'Your study plans',
          options: [
            ['searching', 'I am still looking for a course'],
            ['chosen', 'I have chosen a course'],
          ],
        },
      ],
    },
    choose: 'Choose an option',
    result: 'Your next steps',
    selected: 'Your starting point',
    empty: 'Complete all three selections to see your next steps.',
    reset: 'Reset answers',
    copy: 'Copy recommendations',
    copied: 'Recommendations copied.',
    copyFailed:
      'Copying was unavailable. Select the result text to copy it manually.',
    print: 'Print recommendations',
    contactInsurance: 'Discuss my insurance with VPI',
    contactStudy: 'Ask about training options',
    insuranceLink: 'Explore health insurance for foreigners',
    studentsLink: 'Continue to student health insurance',
    partnerTitle: 'Centres with a matching subject in their catalogue',
    noMatch:
      'We do not recommend a centre without a verified subject match. Narrow down your interest and consult official education registers; VPI can help you prepare questions.',
    caveat:
      'Practical guidance, not an assessment of immigration eligibility, insurance underwriting or academic admission, and not legal advice. The authority, training provider and insurer assess their own requirements.',
    official: 'Visit the official website',
    collaboration: 'VPI collaborator · no automatic data sharing',
    noJs: 'The interactive tool needs JavaScript. The guide, checklist and PDF remain available without it.',
  },
} as const;

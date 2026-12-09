/** Fourth-cohort local models. No storage, network, identifiers or eligibility decisions. */
import { moneyInput, safeCents, wholeInput } from './decision-money.ts';
import { civilDate, addCivilMonths } from './renewal-planner.ts';
export type FourthLocale = 'es' | 'en';
export type FourthId =
  | 'passport'
  | 'sports'
  | 'funeral'
  | 'occupation'
  | 'latam';
export type Words = readonly [string, string];
export const words = (text: Words, locale: FourthLocale) =>
  text[locale === 'en' ? 1 : 0];
export type ChoiceQuestion = {
  key: string;
  label: Words;
  options: readonly (readonly [string, string, string])[];
};
export const fourthQuestions: Record<
  'passport' | 'sports' | 'latam',
  ChoiceQuestion[]
> = {
  passport: [
    {
      key: 'document',
      label: ['Documentación disponible', 'Documents available'],
      options: [
        ['passport', 'Pasaporte', 'Passport'],
        [
          'nie',
          'NIE o TIE y documento de identidad',
          'NIE or TIE and identity document',
        ],
        [
          'protection',
          'Documentación de protección internacional',
          'International protection documents',
        ],
        ['other', 'Otra documentación o dudas', 'Other documents or unsure'],
      ],
    },
    {
      key: 'purpose',
      label: ['¿Para qué buscas el seguro?', 'What do you need insurance for?'],
      options: [
        ['care', 'Asistencia médica privada', 'Private medical care'],
        [
          'future',
          'Asistencia ahora y posible residencia futura',
          'Care now and a possible future residence application',
        ],
        [
          'procedure',
          'Un trámite concreto',
          'A specific administrative application',
        ],
      ],
    },
    {
      key: 'household',
      label: ['Personas que buscan cobertura', 'People seeking cover'],
      options: [
        ['individual', 'Solo para mí', 'Just me'],
        ['couple', 'Mi pareja y yo', 'My partner and me'],
        ['family', 'Mi familia', 'My family'],
      ],
    },
    {
      key: 'cover',
      label: ['Cobertura que quieres explorar', 'Cover you want to explore'],
      options: [
        [
          'ambulatory',
          'Consultas y pruebas, sin hospitalización',
          'Appointments and tests, without hospital care',
        ],
        ['copay', 'Completa con copagos', 'Full medical cover with copayments'],
        [
          'nocopay',
          'Completa sin copagos',
          'Full medical cover without copayments',
        ],
        [
          'undecided',
          'Necesito comparar las diferencias',
          'I need to compare the differences',
        ],
      ],
    },
  ],
  sports: [
    {
      key: 'role',
      label: ['Tu papel', 'Your role'],
      options: [
        ['athlete', 'Deportista individual', 'Individual athlete'],
        ['club', 'Responsable de club o escuela', 'Club or school organiser'],
      ],
    },
    {
      key: 'discipline',
      label: ['Disciplina', 'Discipline'],
      options: [
        ['karate', 'Karate', 'Karate'],
        ['taekwondo', 'Taekwondo', 'Taekwondo'],
        ['aikido', 'Aikido', 'Aikido'],
        ['judo', 'Judo', 'Judo'],
        ['other', 'Otra disciplina', 'Another discipline'],
      ],
    },
    {
      key: 'practice',
      label: ['Tipo de práctica', 'Type of activity'],
      options: [
        ['recreation', 'Recreativa', 'Recreational'],
        ['training', 'Entrenamiento', 'Training'],
        ['competition', 'Competición', 'Competition'],
      ],
    },
    {
      key: 'licence',
      label: ['Licencia federativa', 'Federation licence'],
      options: [
        ['yes', 'Sí', 'Yes'],
        ['no', 'No', 'No'],
        ['unknown', 'Pendiente de comprobar', 'To be checked'],
      ],
    },
    {
      key: 'current',
      label: ['Cobertura existente', 'Existing cover'],
      options: [
        ['none', 'Ninguna confirmada', 'None confirmed'],
        ['health', 'Seguro médico ordinario', 'Ordinary health insurance'],
        ['federation', 'Seguro federativo', 'Federation insurance'],
        ['both', 'Médico y federativo', 'Health and federation insurance'],
      ],
    },
    {
      key: 'territory',
      label: ['Dónde se practica', 'Where activities take place'],
      options: [
        ['spain', 'España', 'Spain'],
        [
          'europe',
          'España y otros países europeos',
          'Spain and other European countries',
        ],
        ['world', 'También fuera de Europa', 'Also outside Europe'],
      ],
    },
  ],
  latam: [
    {
      key: 'country',
      label: [
        'País donde tramitarías la solicitud',
        'Country where you would apply',
      ],
      options: [
        ['pe', 'Perú', 'Peru'],
        ['co', 'Colombia', 'Colombia'],
        ['mx', 'México', 'Mexico'],
        ['ec', 'Ecuador', 'Ecuador'],
        ['ar', 'Argentina', 'Argentina'],
        ['cl', 'Chile', 'Chile'],
        [
          'other',
          'Otro país o demarcación por confirmar',
          'Other country or consular district to confirm',
        ],
      ],
    },
    {
      key: 'programme',
      label: ['Formación', 'Programme'],
      options: [
        [
          'searching',
          'Todavía estoy valorando opciones',
          'Still exploring options',
        ],
        ['chosen', 'He elegido una formación', 'I have chosen a programme'],
      ],
    },
    {
      key: 'stage',
      label: ['Fase de preparación', 'Preparation stage'],
      options: [
        ['planning', 'Estoy organizando el proyecto', 'Planning the move'],
        ['documents', 'Estoy reuniendo documentos', 'Collecting documents'],
        [
          'submitted',
          'Ya he presentado la solicitud',
          'Application already submitted',
        ],
        ['arrival', 'Estoy preparando la llegada', 'Preparing to arrive'],
      ],
    },
    {
      key: 'insurance',
      label: ['Seguro médico', 'Health insurance'],
      options: [
        ['needed', 'Necesito estudiar opciones', 'I need to explore options'],
        [
          'existing',
          'Ya tengo una cobertura que revisar',
          'I already have cover to review',
        ],
      ],
    },
  ],
};
export type SelectionInputs = Record<string, string>;
export function validSelections(
  id: 'passport' | 'sports' | 'latam',
  input: SelectionInputs,
) {
  return fourthQuestions[id].every((q) =>
    q.options.some((o) => o[0] === input[q.key]),
  );
}
const passportAdvice: Record<string, Words> = {
  passport: [
    'Prepara un pasaporte vigente y comprueba que nombre y fecha de nacimiento coincidan en la propuesta. VPI debe confirmar su aceptación para tomador y asegurado en el producto concreto.',
    'Prepare a valid passport and check that names and date of birth match the proposal. VPI must confirm acceptance for both policyholder and insured person under the specific product.',
  ],
  nie: [
    'El NIE es un número; la TIE documenta una situación administrativa. Confirma qué documento identificativo necesita la aseguradora y cómo actualizarlo sin interrumpir la póliza.',
    'A NIE is a number; a TIE records an administrative status. Confirm the insurer’s identity-document requirements and how to update them without interrupting the policy.',
  ],
  protection: [
    'No introduzcas aquí motivos ni documentos de tu expediente. Consulta también el acceso sanitario público previsto para solicitantes de protección internacional; el seguro privado puede complementar esa asistencia.',
    'Do not enter reasons or documents from your case here. Also check the public healthcare rights provided for international protection applicants; private insurance may complement that care.',
  ],
  other: [
    'Pide primero una confirmación de los documentos identificativos admitidos. No envíes documentos o datos médicos por canales abiertos ni des por hecho que cualquier justificante sirve para contratar.',
    'First request confirmation of accepted identification. Do not send documents or medical details through open channels, or assume every receipt is accepted for an insurance application.',
  ],
  care: [
    'Solicita una propuesta de salud ordinaria para asistencia privada. No hace falta convertir tu consulta en una solicitud de seguro para visado; confirma domicilio, medio de pago y periodicidad del producto.',
    'Request an ordinary health insurance proposal for private care. Your enquiry need not become a visa-insurance application; confirm the product’s address, payment and instalment requirements.',
  ],
  future: [
    'Separa las necesidades de asistencia actuales de un posible trámite futuro. Una póliza ordinaria no se convierte automáticamente en justificante migratorio: antes del trámite habrá que revisar requisitos, certificado y continuidad.',
    'Separate present care needs from a possible future application. An ordinary policy does not automatically become immigration evidence: requirements, certificate and continuity will need a separate review.',
  ],
  procedure: [
    'Identifica el procedimiento y su lista oficial antes de elegir. Confirma cobertura, copagos, carencias, fechas y certificado exigidos; no se asigna Health Residents por el mero hecho de no tener NIE.',
    'Identify the application route and official checklist before choosing. Confirm required cover, copayments, waiting periods, dates and certificate; having no NIE does not automatically select Health Residents.',
  ],
  individual: [
    'Comprueba quién será tomador y quién asegurado, cuándo empezará la cobertura y qué aceptación escrita recibirás antes del primer uso.',
    'Check who will be policyholder and insured person, the start date and what written acceptance you will receive before using the cover.',
  ],
  couple: [
    'Solicita las condiciones y documentos de cada miembro de la pareja. Edades, aceptación, fechas y coberturas pueden ser diferentes, aunque se solicite una propuesta conjunta.',
    'Request conditions and document requirements for each partner. Age limits, acceptance, dates and cover may differ even within a joint proposal.',
  ],
  family: [
    'Prepara una lista privada de miembros y fechas; confirma identificación de menores y tomador adulto. Cada persona necesita aceptación y cobertura propias; no comuniques aquí nombres ni información médica.',
    'Prepare a private list of members and dates; confirm documents for minors and an adult policyholder. Each person needs their own acceptance and cover; do not enter names or medical information here.',
  ],
  ambulatory: [
    'Explora asistencia ambulatoria y pide el detalle de consultas, pruebas y límites. No incluye por definición asistencia hospitalaria completa; una indemnización por ingreso no equivale a pagar el hospital.',
    'Explore outpatient cover and request appointment, test and limit details. This is not full hospital insurance; a cash payment for admission is not payment of hospital bills.',
  ],
  copay: [
    'Explora asistencia completa con copagos y confirma hospitalización. Compara prima anual, importe por acto, carencias y exclusiones; un tope de copagos solo se aplica a la modalidad y servicios que lo establezcan.',
    'Explore full medical insurance with copayments and confirm hospital care. Compare annual premium, charges per service, waiting periods and exclusions; a cap applies only to the product and services that define it.',
  ],
  nocopay: [
    'Explora asistencia completa sin copagos, comprobando hospitalización y red. Sin copagos no significa sin exclusiones, sin cuestionario o sin carencias, ni aceptación automática para un trámite.',
    'Explore full cover without copayments, checking hospital care and network. No copayments does not mean no exclusions, questionnaire or waiting periods, or automatic acceptance for an application.',
  ],
  undecided: [
    'Pide dos propuestas con cobertura comparable: una ambulatoria y otra con hospitalización, o completa con/sin copagos. Decide por lo que necesitas cubrir antes de comparar únicamente la cuota.',
    'Request two proposals with comparable scope: outpatient versus hospital cover, or full cover with versus without copayments. Establish what you need protected before comparing the premium alone.',
  ],
};
export function passportGuidance(input: SelectionInputs, locale: FourthLocale) {
  if (!validSelections('passport', input)) return null;
  return ['document', 'purpose', 'household', 'cover'].map((k) =>
    words(passportAdvice[input[k]], locale),
  );
}
export function sportsGuidance(input: SelectionInputs, locale: FourthLocale) {
  if (!validSelections('sports', input)) return null;
  const en = locale === 'en';
  return [
    input.role === 'club'
      ? en
        ? 'List the club, insured participants and age groups, instructors and venues. Request a collective proposal and check how additions, trial classes and visiting athletes are handled.'
        : 'Define club, participantes y grupos de edad, profesores y sedes. Pide propuesta colectiva y comprueba altas, clases de prueba y deportistas invitados.'
      : en
        ? 'Check whether your named sport and level are accepted for an individual proposal, or whether the relevant federation or club arrangement is the appropriate route.'
        : 'Comprueba si se admite tu deporte y nivel en una propuesta individual o si procede la póliza del club o federación.',
    en
      ? `${input.discipline === 'other' ? 'Specify the exact discipline' : input.discipline.toUpperCase()}: describe contact, sparring, throws and equipment. Acceptance of a sport does not establish cover for every form of combat.`
      : `${input.discipline === 'other' ? 'Identifica la disciplina exacta' : input.discipline.toUpperCase()}: describe contacto, combate de práctica, proyecciones y material. Admitir un deporte no acredita todas sus modalidades de combate.`,
    input.practice === 'competition'
      ? en
        ? 'Identify whether the event is official and national, regional or international. Verify the applicable federation insurance duty, competition endorsement and organiser’s liability separately.'
        : 'Identifica si la competición es oficial y de ámbito estatal, autonómico o internacional. Revisa por separado obligación federativa, inclusión de competición y RC del organizador.'
      : input.practice === 'training'
        ? en
          ? 'Require written inclusion of training and sparring, with the relevant federation or club conditions. Training cover is not established by having competition cover alone.'
          : 'Pide inclusión escrita de entrenamientos y combate de práctica, según condiciones del club o federación. No presupongas que cualquier entrenamiento queda cubierto por tener licencia.'
        : en
          ? 'Check recreational classes and trial sessions explicitly. National federation competition rules do not automatically define every recreational club’s obligations.'
          : 'Comprueba clases recreativas y sesiones de prueba expresamente. La norma estatal de competición federada no determina por sí sola todas las obligaciones de una escuela recreativa.',
    input.licence === 'yes'
      ? en
        ? 'Obtain the federation policy certificate, sport, period, territory and claims protocol; the licence alone is not a full list of cover.'
        : 'Obtén certificado de póliza federativa, deporte, periodo, territorio y protocolo; la licencia sola no enumera toda la cobertura.'
      : en
        ? 'Confirm the licence or affiliation requirement with the federation and competent regional rules before organising or entering a competition.'
        : 'Confirma licencia o afiliación exigible con la federación y normativa autonómica antes de organizar o participar en competición.',
    input.current === 'health' || input.current === 'both'
      ? en
        ? 'Read the ordinary health policy’s sporting exclusions. Sports accident treatment and rehabilitation are different from routine health care; compare separately with any federation cover.'
        : 'Lee las exclusiones deportivas del seguro de salud. La asistencia por accidente deportivo y su rehabilitación no equivalen a asistencia ordinaria; contrasta por separado la póliza federativa existente.'
      : en
        ? 'Request accident medical care, accidental death/disability benefits and civil liability as separate rows. A federation policy or an indemnity alone does not establish that all three are included.'
        : 'Pide asistencia por accidente, fallecimiento/invalidez accidental y responsabilidad civil como filas separadas. Una póliza federativa o indemnizatoria sola no acredita las tres.',
    input.territory === 'spain'
      ? en
        ? 'Keep the accident telephone, authorised centres and prior-authorisation process available. Confirm what happens in a vital emergency and retain reports and invoices.'
        : 'Ten disponibles teléfono de accidentes, centros autorizados y autorizaciones. Confirma urgencia vital y conserva informes y facturas.'
      : en
        ? 'Request written territorial scope for each country, overseas medical limits, transport and authorisation before travel. European or worldwide participation does not extend the policy automatically.'
        : 'Pide por escrito territorio por país, límites médicos fuera de España, traslado y autorizaciones antes del viaje. Participar en Europa o fuera no amplía automáticamente la póliza.',
  ];
}
export const consularSources: Record<
  string,
  { name: Words; url: string; secondUrl?: string; note: Words }
> = {
  pe: {
    name: ['Perú · Lima', 'Peru · Lima'],
    url: 'https://www.exteriores.gob.es/Consulados/lima/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Per%C3%BA&scd=174&scs=Visados+Nacionales+-+Visado+de+estudios',
    note: [
      'Comprueba formulario vigente, documentación de admisión, cita y demarcación. No uses instrucciones extraordinarias de temporadas anteriores.',
      'Check the current form, admission documents, appointment and district. Do not reuse exceptional arrangements from earlier seasons.',
    ],
  },
  co: {
    name: ['Colombia · Bogotá', 'Colombia · Bogotá'],
    url: 'https://www.exteriores.gob.es/Consulados/bogota/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Colombia&scd=31&scs=Visados+Nacionales+-+Visado+de+estudios',
    note: [
      'Revisa documentos de financiación y las fases consulado/Oficina de Extranjería. La cita no garantiza un plazo de resolución ni autoriza comprar un viaje no reembolsable.',
      'Review funding evidence and the consular/immigration-office stages. An appointment neither guarantees a decision date nor justifies non-refundable travel.',
    ],
  },
  mx: {
    name: [
      'México · oficina indicada en la ficha',
      'Mexico · office identified in the specification',
    ],
    url: 'https://www.exteriores.gob.es/Embajadas/mexico/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=M%C3%A9xico&scd=195&scs=Visados+Nacionales+-+Visado+de+estudios',
    note: [
      'Comprueba la prueba de residencia en demarcación y la oficina correspondiente; no todos los solicitantes residentes en México presentan en la misma oficina.',
      'Check evidence of residence in the district and the competent office; not every applicant living in Mexico applies to the same office.',
    ],
  },
  ec: {
    name: ['Ecuador · Guayaquil o Quito', 'Ecuador · Guayaquil or Quito'],
    url: 'https://www.exteriores.gob.es/Consulados/guayaquil/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Ecuador&scd=149&scs=Visados+Nacionales+-+Visado+de+estudios',
    secondUrl:
      'https://www.exteriores.gob.es/Consulados/quito/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Ecuador&scd=234&scs=Visados+Nacionales+-+Visado+de+estudios',
    note: [
      'El primer enlace corresponde a Guayaquil; Quito tiene demarcación y canal propios. Verifica cuál te corresponde por residencia antes de reservar cita.',
      'The first link is for Guayaquil; Quito has its own district and application channel. Check residence-based competence before booking.',
    ],
  },
  ar: {
    name: ['Argentina · Buenos Aires', 'Argentina · Buenos Aires'],
    url: 'https://www.exteriores.gob.es/Consulados/buenosaires/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Argentina&scd=40&scs=Visados+Nacionales+-+Visado+de+estudios',
    note: [
      'Confirma demarcación, apostillas y prueba de financiación. Revisa qué fase depende de la autoridad en España, además de la gestión consular.',
      'Confirm district, apostilles and funding evidence. Check which stage depends on the authority in Spain as well as the consulate.',
    ],
  },
  cl: {
    name: ['Chile · Santiago', 'Chile · Santiago'],
    url: 'https://www.exteriores.gob.es/Consulados/santiagodechile/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Chile&scd=260&scs=Visados+Nacionales+-+Visado+de+estudios',
    note: [
      'Comprueba financiación, apostillas y traducción cuando el documento no esté en español. La apostilla no sustituye la admisión ni el reconocimiento educativo.',
      'Check funding, apostilles and translation where a document is not in Spanish. An apostille is not academic admission or recognition.',
    ],
  },
  other: {
    name: ['Localiza tu oficina competente', 'Find your competent office'],
    url: 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx',
    note: [
      'La residencia y la demarcación determinan la oficina competente; el país o nacionalidad por sí solos no bastan.',
      'Residence and consular district determine the competent office; country or nationality alone is insufficient.',
    ],
  },
};
export function studyPlan(input: SelectionInputs, locale: FourthLocale) {
  if (
    !validSelections('latam', input) ||
    !/^\d{4}-(0[1-9]|1[0-2])$/.test(input.month || '') ||
    !civilDate(input.month + '-01')
  )
    return null;
  const en = locale === 'en',
    start = input.month + '-01';
  const timeline = [
    [
      -6,
      en
        ? 'Define the programme and recognition needed'
        : 'Define formación y reconocimiento necesario',
    ],
    [
      -4,
      en
        ? 'Prepare academic documents and authentication'
        : 'Prepara documentos académicos y autenticación',
    ],
    [
      -3,
      en
        ? 'Confirm admission, budget and conditional accommodation'
        : 'Confirma admisión, presupuesto y alojamiento condicionado',
    ],
    [
      -2,
      en
        ? 'Check the official filing window with the consulate'
        : 'Comprueba la ventana oficial con el consulado',
    ],
    [
      -1,
      en
        ? 'Review decision, insurance dates and travel conditions'
        : 'Revisa resolución, fechas del seguro y condiciones del viaje',
    ],
    [
      0,
      en
        ? 'Keep admission and arrival instructions ready'
        : 'Prepara matrícula e instrucciones de llegada',
    ],
  ].map(([offset, title]) => ({
    month: addCivilMonths(start, Number(offset)).slice(0, 7),
    title: String(title),
    kind: 'planning' as const,
  }));
  const steps = [
    words(consularSources[input.country].note, locale),
    input.programme === 'chosen'
      ? en
        ? 'Ask the centre for the exact qualification, recognition, teaching hours, place, dates and documents issued on enrolment. A chosen course is not automatically suitable for a study authorisation.'
        : 'Pide al centro titulación exacta, reconocimiento, horas, lugar, fechas y documentos de matrícula. Haber elegido un curso no acredita su idoneidad para una autorización de estudios.'
      : en
        ? 'Use the study-choices guide to compare programmes and published partner examples before paying. No 2027 intake is confirmed here.'
        : 'Usa la guía de qué estudiar para comparar programas y ejemplos publicados de colaboradores antes de pagar. Aquí no se confirma convocatoria 2027.',
    input.insurance === 'needed'
      ? en
        ? 'Identify the actual study route and insured period before requesting health cover. Compare the authority’s requirements and the written offer.'
        : 'Identifica vía de estudios y periodo antes de pedir seguro. Contrasta requisitos de la autoridad y oferta escrita.'
      : en
        ? 'Check the existing certificate, insured people, period and accepted benefits against your route; an existing policy is not automatically suitable.'
        : 'Contrasta certificado existente, personas, periodo y prestaciones con tu vía; una póliza previa no es automáticamente idónea.',
    (
      {
        planning: [
          'Ordena admisión y presupuesto; evita pagos no recuperables antes de conocer condiciones.',
          'Organise admission and funding; avoid non-refundable payments before checking terms.',
        ],
        documents: [
          'Comprueba caducidad, apostilla/legalización y traducción de cada documento, sin aplicar una lista consular a otro país.',
          'Check freshness, apostille/legalisation and translation document by document; do not reuse another country’s checklist.',
        ],
        submitted: [
          'Conserva resguardo y atiende requerimientos de la autoridad. Los hitos previos siguen como referencia, no como una invitación a presentar otra solicitud.',
          'Keep the receipt and respond to official requests. Earlier milestones remain reference points, not an instruction to submit a second application.',
        ],
        arrival: [
          'Verifica resolución y documentación de entrada, domicilio, matrícula e instrucciones de TIE si corresponde a tu autorización.',
          'Check the decision and entry documents, address, enrolment and TIE instructions if applicable to your authorisation.',
        ],
      } as Record<string, Words>
    )[input.stage],
  ].map((x) => (typeof x === 'string' ? x : words(x, locale)));
  return { timeline, steps, source: consularSources[input.country] };
}
export const funeralFields = [
  'services',
  'burial',
  'cemetery',
  'transfer',
  'repatriation',
  'extras',
] as const;
export type FuneralField = (typeof funeralFields)[number];
export type FuneralLine = { amount: string; includedIn: string };
export type FuneralInputs = Record<FuneralField, FuneralLine>;
export const emptyFuneral = (): FuneralInputs =>
  Object.fromEntries(
    funeralFields.map((k) => [k, { amount: '', includedIn: '' }]),
  ) as FuneralInputs;
export function estimateFuneral(input: FuneralInputs) {
  const errors: string[] = [],
    amounts = {} as Record<FuneralField, number>;
  let entered = false;
  for (const k of funeralFields) {
    const line = input[k];
    if (
      !line ||
      typeof line.amount !== 'string' ||
      typeof line.includedIn !== 'string'
    ) {
      errors.push(k);
      continue;
    }
    entered ||= Boolean(line.amount.trim());
    const value = moneyInput(line.amount);
    if (value === null) errors.push(k);
    else amounts[k] = value;
    if (line.includedIn && !funeralFields.some((f) => f === line.includedIn))
      errors.push(k);
    let parent = k as string;
    const seen = new Set<string>();
    while (parent) {
      if (seen.has(parent)) {
        errors.push(k);
        break;
      }
      seen.add(parent);
      const row = input[parent as FuneralField];
      if (!row) break;
      parent = row.includedIn;
      if (parent && !input[parent as FuneralField]?.amount.trim())
        errors.push(k);
    }
  }
  if (!entered) errors.push('empty');
  if (errors.length) return { result: null, errors: [...new Set(errors)] };
  const included = funeralFields.filter((k) => input[k].includedIn),
    total = funeralFields
      .filter((k) => !input[k].includedIn)
      .reduce((sum, k) => sum + amounts[k], 0);
  return safeCents(total)
    ? { result: { total, amounts, included }, errors: [] }
    : { result: null, errors: ['total'] };
}
export const occupationBenefits = [
  'defence',
  'accommodation',
  'utilities',
  'building',
  'contents',
  'deductible',
] as const;
export type OccupationBenefit = (typeof occupationBenefits)[number];
export type BenefitState = 'included' | 'excluded' | 'unknown';
export type OccupationRow = {
  state: BenefitState;
  amount: string;
  months: string;
};
export type OccupationOffer = {
  benefits: Record<OccupationBenefit, OccupationRow>;
  requirements: string;
  exclusions: string;
};
export const emptyOccupationOffer = (): OccupationOffer => ({
  benefits: Object.fromEntries(
    occupationBenefits.map((k) => [
      k,
      { state: 'unknown', amount: '', months: '' },
    ]),
  ) as OccupationOffer['benefits'],
  requirements: '',
  exclusions: '',
});
export function compareOccupation(
  type: string,
  use: string,
  offers: OccupationOffer[],
) {
  const errors: string[] = [];
  if (!['flat', 'house', 'other'].includes(type)) errors.push('type');
  if (!['main', 'holiday', 'rental'].includes(use)) errors.push('use');
  if (offers.length !== 2) return { result: null, errors: ['offers'] };
  const parsed = offers.map((offer, i) => {
    if (
      typeof offer.requirements !== 'string' ||
      typeof offer.exclusions !== 'string' ||
      offer.requirements.length > 1500 ||
      offer.exclusions.length > 1500
    )
      errors.push('notes-' + i);
    return occupationBenefits.map((key) => {
      const b = offer.benefits[key];
      if (!b || !['included', 'excluded', 'unknown'].includes(b.state)) {
        errors.push(key + '-' + i);
        return null;
      }
      if (b.state !== 'included')
        return { key, state: b.state, amount: null, months: null };
      const amount = b.amount.trim() ? moneyInput(b.amount) : null,
        monthly = key === 'accommodation' || key === 'utilities',
        months = monthly && b.months.trim() ? wholeInput(b.months, 120) : null;
      if (b.amount.trim() && amount === null) errors.push(key + '-' + i);
      if (monthly && b.months.trim() && (months === null || months === 0))
        errors.push(key + '-months-' + i);
      return { key, state: b.state, amount, months };
    });
  });
  return errors.length
    ? { result: null, errors }
    : { result: { type, use, offers: parsed }, errors: [] };
}

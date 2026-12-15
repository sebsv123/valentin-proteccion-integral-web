import { recommendBatch } from './batch-recommendations.ts';
import { programmesForArea } from './programmes.ts';
import { toolCopy } from './tool-copy.ts';
import {
  partnersForArea,
  type StudyArea,
  type EducationPartner,
} from './partners.ts';
import type { PilotId, PilotLocale } from './registry.ts';
export type PilotAnswers = Record<string, string>;
const nextSteps = {
  es: {
    studies:
      'Pide al centro las fechas y duración del programa. Contrasta el periodo de cobertura y el certificado con las instrucciones de la autoridad que tramitará tu solicitud. Prepara una tabla con inicio y final de clase, prácticas, llegada y periodo de seguro solicitado; no los des por idénticos.',
    residence:
      'Identifica la vía de residencia y la oficina competente. Pregunta qué opciones se pueden contratar desde el extranjero y cuándo entrarían en vigor, sin dar por supuesta la aceptación. Solicita oferta, condiciones y un modelo de certificado para contrastarlo con las instrucciones de tu oficina antes de pagar.',
    renewal:
      'Anota el vencimiento de tu póliza y autorización. Comprueba continuidad, próxima renovación y qué certificado actualizado necesitas; no canceles antes de confirmar la alternativa. Guarda el último recibo, certificado vigente y confirmación de próxima renovación; agenda la revisión antes del vencimiento.',
    retirement:
      'No existe un trámite único por estar jubilado. Identifica tu vía de residencia y consulta edades de contratación, admisión y condiciones de cada producto sin compartir datos médicos por este orientador. Compara primero cualquier derecho de asistencia pública o exportable; si necesitas póliza privada, solicita aceptación individual antes de fijar el traslado.',
    planning:
      'Prepara un calendario con llegada, cita y fechas de cobertura. Añade margen para obtener y revisar documentos antes de asumir compromisos de pago. Tu siguiente tarea es reunir una oferta escrita y las instrucciones del trámite en una misma carpeta, marcando qué fechas son provisionales.',
    application:
      'Coteja los nombres del expediente, la vigencia requerida y el documento de seguro solicitado. Si una fecha cambia, pregunta por escrito cómo se actualiza la documentación. Revisa hoy pasaporte, nombre, personas cubiertas, inicio, final y menciones exigidas en el certificado; pide corregir cualquier discrepancia antes de presentar.',
    here: 'Comprueba tu situación administrativa con la autoridad o un profesional competente y revisa cómo evitar interrupciones asistenciales. Estar en España no determina por sí solo el procedimiento disponible. Localiza urgencias y centros del cuadro concreto de tu póliza cerca de tu domicilio; pregunta por las autorizaciones para atención programada.',
    self: 'Revisa tus propios datos identificativos, domicilio previsto y acceso a la asistencia en la zona donde vivirás. Guarda póliza, certificado y teléfono de asistencia también fuera del correo electrónico.',
    couple:
      'Haz una fila para cada miembro de la pareja: procedimiento, identidad y fechas. No presupongas que una misma póliza o certificado cubre ambos expedientes. Si llegáis en meses distintos, pide por escrito las fechas de efecto y el coste de cada incorporación.',
    family:
      'Prepara una relación por miembro de la familia con fechas y documentación. Comprueba admisión y condiciones por persona y qué justificante requiere cada expediente. Incluye pediatría y accesibilidad de centros en la comparación, y confirma cómo se incorporaría un familiar que viaje después.',
    beauty:
      'Compara técnicas, horas prácticas y titulación en estética. Pregunta qué actividades habilita realmente el programa y qué acreditación se entrega.',
    technical:
      'Distingue aprender un oficio de obtener una habilitación industrial. Pide requisitos de acceso, prácticas, evaluación y condiciones para cualquier carné profesional.',
    business:
      'Define si buscas marketing, gestión o logística. Compara contenidos aplicados y resultados de aprendizaje, no solo el nombre comercial del curso.',
    hospitality:
      'Compara cocina, servicio y gestión. Confirma dónde y cuándo se hacen las prácticas y cuáles son las condiciones del centro receptor.',
    health:
      'Distingue formación auxiliar de una profesión sanitaria regulada. Pide por escrito el alcance del título y los requisitos de reconocimiento o ejercicio.',
    undecided:
      'Elige dos actividades que te gustaría realizar a diario y compara programas que enseñen esas competencias. No pagues una reserva solo para mantener abiertas tus opciones.',
    outside:
      'Antes de viajar, identifica el procedimiento aplicable y la documentación del centro. Revisa las condiciones de devolución si cambian tus planes o no obtienes autorización.',
    inside:
      'Tu presencia en España no confirma que puedas tramitar aquí una estancia. Contrasta tu situación y tipo de estudios con la autoridad competente antes de matricularte.',
    searching:
      'Pide una ficha comparable: naturaleza del título, autorización cuando proceda, modalidad, fechas, coste total y cancelación. Las ofertas consultadas en 2026 no confirman plazas de 2027.',
    chosen:
      'Solicita admisión, matrícula y calendario por escrito. Cuando tu procedimiento requiera seguro, revisa cobertura, vigencia y certificado con VPI y la oficina competente antes de contratar.',
  },
  en: {
    studies:
      'Ask the provider for programme dates and duration. Check the coverage period and insurance certificate against the instructions of the authority handling your application. Make a table of teaching dates, placements, arrival and requested insurance dates; do not assume they coincide.',
    residence:
      'Identify your residence route and responsible office. Ask which insurance options can be arranged from abroad and when cover would start; do not assume acceptance. Request a written offer, terms and sample certificate to compare with your office’s instructions before paying.',
    renewal:
      'Record your policy and permission expiry dates. Check continuity, the next renewal and any updated certificate you need; confirm replacement cover before cancelling. Save your latest payment receipt, current certificate and renewal confirmation; schedule a review before expiry.',
    retirement:
      'Retirement does not identify a single immigration procedure. Establish your residence route and ask about each product’s entry ages, acceptance and terms, without entering medical details in this tool. First compare any public or exportable healthcare entitlement; if private cover is needed, obtain individual acceptance before fixing the move.',
    planning:
      'Build a timeline for arrival, appointments and cover. Leave time to obtain and check documents before making payment commitments. Next, put a written offer and the application instructions in one folder, marking which dates are provisional.',
    application:
      'Compare the names in your application, the required validity and the insurance document requested. If dates change, ask in writing how the paperwork will be updated. Check passport details, names, covered people, start, end and required certificate statements now; request corrections before submission.',
    here: 'Check your administrative position with the authority or a qualified adviser and review continuity of healthcare. Being in Spain does not, by itself, determine which application route is available. Locate emergency care and facilities in your specific policy network near home; ask about authorisations for planned treatment.',
    self: 'Check your identification details, intended address and access to healthcare in the area where you plan to live. Keep your policy, certificate and assistance number somewhere accessible outside your email.',
    couple:
      'Create a separate line for each partner: procedure, identification and dates. Do not assume one policy or certificate meets both applications’ requirements. If you arrive in different months, request each person’s effective date and joining cost in writing.',
    family:
      'Record dates and documentation for each family member. Check acceptance and terms individually and establish what evidence each application needs. Compare paediatric and local provider access, and confirm how a family member arriving later would join.',
    beauty:
      'Compare techniques, practical hours and the qualification awarded. Ask which activities the programme actually prepares or authorises you to carry out.',
    technical:
      'Separate learning a trade from obtaining an industrial licence. Ask about entry requirements, practical work, assessment and the conditions for any professional authorisation.',
    business:
      'Decide whether you want marketing, management or logistics. Compare applied content and learning outcomes rather than the course’s marketing name.',
    hospitality:
      'Compare kitchen skills, service and management. Confirm when and where practical placements take place and the host organisation’s conditions.',
    health:
      'Distinguish support training from a regulated healthcare profession. Obtain the scope of the qualification and any recognition or professional registration requirements in writing.',
    undecided:
      'Choose two activities you would enjoy doing each day and compare courses teaching those skills. Do not pay a reservation fee simply to keep your options open.',
    outside:
      'Before travelling, establish the applicable procedure and the documents the provider supplies. Check refund terms if plans change or permission is refused.',
    inside:
      'Being in Spain does not confirm that you can apply for study permission here. Check your circumstances and type of studies with the responsible authority before enrolling.',
    searching:
      'Request comparable information: qualification type, authorisation where applicable, delivery format, dates, total cost and cancellation. A catalogue reviewed in 2026 does not confirm places for 2027.',
    chosen:
      'Get admission, enrolment and dates in writing. Where your procedure requires health insurance, check cover, validity and certification with VPI and the responsible office before buying.',
  },
} as const;
export function recommend(
  id: PilotId,
  locale: PilotLocale,
  answers: PilotAnswers,
  partners?: readonly EducationPartner[],
) {
  if (
    id === 'switch' || id === 'underwriting' || id === 'nomad' || id === 'income' || id === 'parents' || id === 'business' ||
    id === 'mortgage' || id === 'return' || id === 'international' || id === 'job' || id === 'single' || id === 'landlord' ||
    id === 'passport' ||
    id === 'sports' ||
    id === 'funeral' ||
    id === 'occupation' ||
    id === 'latam' ||
    id === 'corporate' ||
    id === 'copays' ||
    id === 'life' ||
    id === 'renewal'
  )
    return null;
  if (id === 'senior' || id === 'property') {
    const r = recommendBatch(id, locale, answers);
    return r
      ? { ...r, copyText: r.copyText + '\n\n' + toolCopy[locale].caveat }
      : null;
  }
  const copy = toolCopy[locale][id];
  const selected: string[] = [];
  for (const question of copy.questions) {
    const option = question.options.find(
      ([key]) => key === answers[question.key],
    );
    if (!option) return null;
    selected.push(`${question.label}: ${option[1]}`);
  }
  const keys = copy.questions.map(
    (question) => answers[question.key],
  ) as (keyof typeof nextSteps.es)[];
  const steps = keys.map((key) => nextSteps[locale][key]);
  const origin =
    locale === 'es'
      ? id === 'insurance'
        ? 'Origen editorial: guía de seguro médico antes de mudarse a España de VPI'
        : 'Origen editorial: guía de formación en España 2027 de VPI'
      : id === 'insurance'
        ? 'Editorial source: VPI health insurance before moving to Spain guide'
        : 'Editorial source: VPI study choices in Spain 2027';
  const searching = id === 'study' && answers.choice === 'searching';
  const message =
    locale === 'es'
      ? `Hola, he utilizado ${id === 'insurance' ? 'vuestro orientador de seguro médico' : 'vuestro explorador de formación'}. ${selected.join('. ')}. ${searching ? 'Me gustaría conocer las opciones de vuestros colaboradores educativos.' : 'Me gustaría recibir orientación sobre mi seguro médico.'} ${origin}.`
      : `Hello, I used your ${id === 'insurance' ? 'health insurance planning tool' : 'study explorer'}. ${selected.join('. ')}. ${searching ? 'I would like to learn about options from your education collaborators.' : 'I would like guidance on my health insurance.'} ${origin}.`;
  const matchedPartners = searching
    ? partnersForArea(answers.area as StudyArea, partners)
    : [];
  const programmes = searching
    ? programmesForArea(answers.area as StudyArea).filter((p) =>
        matchedPartners.some((partner) => partner.id === p.partner),
      )
    : [];
  return {
    selected,
    programmes,
    steps,
    message,
    searching,
    partners: matchedPartners,
    copyText: [
      ...selected,
      '',
      ...steps.map((step, index) => `${index + 1}. ${step}`),
      '',
      ...programmes.flatMap((p) => [
        p.name,
        p.skills[locale],
        p.question[locale],
        p.url,
      ]),
      toolCopy[locale].caveat,
    ].join('\n'),
  };
}

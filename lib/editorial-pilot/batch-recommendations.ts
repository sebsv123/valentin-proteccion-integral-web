import { batchToolCopy } from './batch-copy.ts';
import type { PilotLocale } from './registry.ts';
import type { EducationPartner } from './partners.ts';
import type { EducationProgramme } from './programmes.ts';
const steps = {
  es: {
    'age:70':
      'Pide la edad máxima de entrada de la modalidad concreta y cómo se calcula a la fecha de efecto. Una edad admitida en publicidad no confirma tu aceptación.',
    'age:75':
      'Separa las opciones ambulatorias de las que incluyen hospitalización. Solicita edad de entrada, copagos y admisión de cada producto sin dar por equivalentes sus coberturas.',
    'age:80':
      'Solicita opciones por escrito con tu edad a la fecha de efecto; revisa límites de entrada y permanencia por separado. No presupongas que una renovación existente permite una nueva alta a esa edad.',
    'residenceNow:outside':
      'Comprueba primero derechos exportables y documentos que se pueden preparar antes de viajar. Si solicitas seguro privado, confirma contratación desde tu país, fecha de efecto y canal seguro.',
    'residenceNow:inside':
      'Verifica el reconocimiento de cualquier derecho público con INSS/servicio autonómico y localiza asistencia cercana. Estar empadronado no describe por sí solo todos tus derechos o requisitos.',
    'reason:move':
      'Identifica el procedimiento y su exigencia de cobertura. Un producto senior o ambulatorio no acredita automáticamente el seguro requerido para residencia.',
    'reason:access':
      'Compara acceso a consultas, pruebas, urgencias y hospitalización por separado. Localiza el cuadro concreto del producto y revisa autorizaciones antes de programar atención.',
    'reason:renew':
      'Agenda la revisión antes del vencimiento. Pide confirmación de continuidad, prima y certificado; no confundas renovación del seguro con renovación administrativa.',
    'cover:none':
      'No cuentes con cobertura hasta tener confirmado el derecho público o la aceptación y fecha de efecto privadas. Prepara un calendario de cualquier intervalo que debas resolver.',
    'cover:public':
      'Solicita prueba del derecho, alcance y trámite de registro cuando proceda. Una cobertura pública/exportable se comprueba antes de sumar o sustituir un seguro privado.',
    'cover:private':
      'Reúne póliza, recibo y condiciones de renovación. Compara la alternativa con lo que ya tienes, especialmente límites, exclusiones y acceso asistencial.',
    'change:first':
      'Solicita documentación precontractual y evaluación individual cuando corresponda. Los datos médicos, si se requieren, solo por el canal seguro de la aseguradora.',
    'change:switch':
      'No canceles la cobertura actual sin confirmar aceptación, efecto y condiciones de la alternativa; podrían cambiar carencias, exclusiones y profesionales disponibles.',
    'type:flat':
      'Pide el seguro de la comunidad y distingue elementos comunes de tu vivienda privativa. Comprueba qué capitales y responsabilidades quedan a tu cargo.',
    'type:house':
      'Incluye anexos e instalaciones que debas declarar: garaje, piscina, jardín o placas solares según contrato. Calcula reconstrucción, no el precio del suelo.',
    'use:main':
      'Prepara inventario de muebles y equipos y revisa responsabilidad familiar, agua e incendio. Declara el uso real y quién reside en la vivienda.',
    'use:holiday':
      'Declara segunda residencia y periodos sin presencia. Revisa llaves, cierre de agua, vigilancia y condiciones de asistencia cuando estás fuera.',
    'use:rent':
      'Declara alquiler y modalidad de uso. Separa bienes del propietario y del inquilino; pide alcance de RC, daños y cualquier cobertura jurídica o de impago contratada.',
    'occupancy:regular':
      'Comprueba cómo comunicar ausencias excepcionales y cambios de uso. Mantén contactos y acceso a la vivienda para una asistencia cuando no estés.',
    'occupancy:seasonal':
      'Anota las temporadas de ocupación y el intervalo máximo sin visitas. Contrástalo con la definición de desocupación del contrato.',
    'occupancy:empty':
      'Solicita por escrito las condiciones para vivienda desocupada y qué garantías se limitan. No des por cubierto un periodo largo solo por mantener la prima al día.',
    'priority:water':
      'Distingue daño, búsqueda de la avería y reparación de su causa. Pregunta por filtraciones, mantenimiento y daños a vecinos, sin equiparar todos los escapes.',
    'priority:theft':
      'Revisa definiciones de robo/hurto, protecciones declaradas, objetos especiales y límites. Confirma la documentación necesaria para acreditar bienes y siniestro.',
    'priority:liability':
      'Comprueba qué responsabilidad se asegura, límites y exclusiones; diferencia propietario, ocupante, arrendador y comunidad.',
    'priority:assistance':
      'Guarda teléfonos, servicios y límites de asistencia y designa un contacto local autorizado. Confirma llaves, acceso y trabajos incluidos antes de necesitar ayuda.',
    'mortgage:yes':
      'Compara las exigencias del préstamo y la oferta del banco. En los supuestos del art17 Ley5/2019, revisa una póliza alternativa con prestaciones equivalentes; no confundas daño con seguro de vida.',
    'mortgage:no':
      'La ausencia de hipoteca no elimina la exposición a daños y responsabilidad. Decide capitales y garantías por el uso y el patrimonio que quieres proteger.',
  },
  en: {
    'age:70':
      'Ask for the specific product’s entry age and how age is calculated at the effective date. An advertised age limit does not confirm individual acceptance.',
    'age:75':
      'Separate outpatient options from cover including hospital care. Request entry ages, copayments and acceptance terms for each product rather than treating benefits as equivalent.',
    'age:80':
      'Request written options using your age at the effective date, and distinguish entry from continued membership. An existing renewal does not establish that a new applicant can join at the same age.',
    'residenceNow:outside':
      'First check exportable healthcare rights and documents you can prepare before travelling. For private cover, confirm purchase from your country, effective date and secure channel.',
    'residenceNow:inside':
      'Verify any public entitlement with INSS/the regional health service and locate nearby care. Address registration alone does not establish every entitlement or requirement.',
    'reason:move':
      'Identify the procedure and its coverage requirement. A senior or outpatient product does not automatically establish suitable evidence for residence.',
    'reason:access':
      'Compare consultations, tests, emergencies and hospital care separately. Check the product-specific provider network and authorisations before arranging treatment.',
    'reason:renew':
      'Schedule a review before expiry. Obtain continuity, premium and certificate information; insurance renewal and immigration renewal are separate processes.',
    'cover:none':
      'Do not rely on cover until public entitlement or private acceptance and effective dates are confirmed. Map any gap that still needs arranging.',
    'cover:public':
      'Obtain evidence of entitlement, scope and registration requirements where relevant. Check public/exportable cover before adding or replacing private insurance.',
    'cover:private':
      'Gather your policy, payment receipt and renewal conditions. Compare the replacement against existing limits, exclusions and provider access.',
    'change:first':
      'Request precontractual documents and individual assessment where required. Provide any medical information only through the insurer’s secure channel.',
    'change:switch':
      'Confirm acceptance, effective dates and terms before cancelling current cover; waiting periods, exclusions and available clinicians may change.',
    'type:flat':
      'Obtain the building community’s policy and distinguish shared elements from your own property. Establish the insured values and liabilities you remain responsible for.',
    'type:house':
      'Declare relevant outbuildings and installations, such as a garage, pool, garden or solar panels, under the contract. Use rebuilding cost rather than land value.',
    'use:main':
      'Inventory furniture and equipment and review household liability, water damage and fire. Declare actual use and who lives at the property.',
    'use:holiday':
      'Declare a second home and periods away. Review keyholding, water shut-off, supervision and assistance when you are abroad.',
    'use:rent':
      'Declare letting and the type of tenancy. Separate landlord and tenant belongings; request liability, damage and any specifically insured legal or rent-default benefits.',
    'occupancy:regular':
      'Check how to report exceptional absences and changes of use. Keep a contact and access arrangements for assistance when you are away.',
    'occupancy:seasonal':
      'Record occupied seasons and the longest interval without visits. Compare this with the contract’s definition of unoccupancy.',
    'occupancy:empty':
      'Request written unoccupied-property terms and affected benefits. Paying the premium alone does not establish cover for a long absence.',
    'priority:water':
      'Distinguish resulting damage, locating a leak and repairing its cause. Ask about seepage, maintenance and neighbours’ damage rather than treating every escape alike.',
    'priority:theft':
      'Review theft definitions, declared security, valuables and limits. Confirm evidence needed for belongings and a claim.',
    'priority:liability':
      'Establish which liability is insured, limits and exclusions; distinguish owner, occupier, landlord and building community responsibilities.',
    'priority:assistance':
      'Save assistance contacts, services and limits and nominate an authorised local contact. Confirm key access and included work before help is needed.',
    'mortgage:yes':
      'Compare lender requirements and its insurance offer. Where article 17 of Law 5/2019 applies, review alternatives with equivalent benefits; distinguish property damage insurance from life insurance.',
    'mortgage:no':
      'Having no mortgage does not remove damage or liability exposure. Choose insured values and benefits based on use and the assets you want to protect.',
  },
};
export function recommendBatch(
  id: 'senior' | 'property',
  locale: PilotLocale,
  answers: Record<string, string>,
) {
  const config = batchToolCopy[locale][id];
  const selected: string[] = [];
  const next: string[] = [];
  for (const q of config.questions) {
    const o = q.options.find(([v]) => v === answers[q.key]);
    if (!o) return null;
    selected.push(`${q.label}: ${o[1]}`);
    const text = steps[locale][`${q.key}:${o[0]}` as keyof typeof steps.es];
    if (!text) return null;
    next.push(text);
  }
  if (id === 'senior' && answers.reason === 'renew' && answers.cover === 'none')
    next[2] =
      locale === 'es'
        ? 'Reconstruye las fechas de tu última cobertura y la que necesitas. Pide confirmar la continuidad sin dar por supuesto que ya exista una póliza vigente.'
        : 'Reconstruct the dates of your last cover and what you now need. Request confirmation of continuity rather than assuming a policy is already active.';
  if (
    id === 'senior' &&
    answers.change === 'switch' &&
    answers.cover === 'none'
  )
    next[4] =
      locale === 'es'
        ? 'Si la póliza anterior ya terminó, pide valorar una nueva contratación y sus fechas, no una continuidad automática. Identifica el intervalo sin cobertura y las condiciones de admisión.'
        : 'If the previous policy has ended, request assessment of a new policy and its dates rather than automatic continuation. Identify the uncovered interval and admission terms.';
  const origin =
    locale === 'es'
      ? `Origen editorial: guía VPI de ${id === 'senior' ? 'salud para extranjeros mayores de 70' : 'protección de vivienda en España'}`
      : `Editorial source: VPI ${id === 'senior' ? 'health insurance after 70' : 'protecting your property in Spain'} guide`;
  const message =
    locale === 'es'
      ? `Hola, he utilizado vuestro orientador. ${selected.join('. ')}. Me gustaría recibir asesoramiento. ${origin}.`
      : `Hello, I used your planning tool. ${selected.join('. ')}. I would like personalised guidance. ${origin}.`;
  return {
    selected,
    steps: next,
    message,
    searching: false,
    partners: [] as EducationPartner[],
    programmes: [] as EducationProgramme[],
    copyText: [
      ...selected,
      '',
      ...next.map((s, i) => `${i + 1}. ${s}`),
      origin,
    ].join('\n'),
  };
}

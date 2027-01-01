export type VisaType = 'student' | 'nonLucrative' | 'digitalNomad';
export type EvidenceStatus = 'stated' | 'not_stated_in_source' | 'unknown' | 'conditional';
type Locale = 'es' | 'en';
type Copy = Record<Locale, string>;
type Finding = Copy & { status: EvidenceStatus };

export const visaTypeLabels = {
  es: { student: 'Estudios de larga duración', nonLucrative: 'Residencia no lucrativa', digitalNomad: 'Teletrabajo internacional' },
  en: { student: 'Long-term study', nonLucrative: 'Non-lucrative residence', digitalNomad: 'International remote work' },
} as const;

export const trackerFieldLabels = {
  es: {
    insuranceRequirement: 'Seguro exigido',
    insurerAuthorisation: 'Aseguradora',
    copayment: 'Copagos',
    waitingPeriod: 'Carencias',
    reimbursement: 'Reembolso de gastos médicos',
    deductible: 'Franquicia o deducible',
    limits: 'Límites de cobertura',
    repatriation: 'Repatriación',
    coverageStartEnd: 'Periodo de cobertura',
    paymentProof: 'Justificante de pago del seguro',
    certificate: 'Certificado y documentos',
  },
  en: {
    insuranceRequirement: 'Insurance requirement',
    insurerAuthorisation: 'Insurer',
    copayment: 'Copayments',
    waitingPeriod: 'Waiting periods',
    reimbursement: 'Medical expense reimbursement',
    deductible: 'Deductible or excess',
    limits: 'Coverage limits',
    repatriation: 'Repatriation',
    coverageStartEnd: 'Coverage period',
    paymentProof: 'Proof of insurance payment',
    certificate: 'Certificate and supporting documents',
  },
} as const;

type Field = keyof typeof trackerFieldLabels.es;
type Findings = Record<Field, Finding>;
type Office = { name: Copy; url: string };

const sources = {
  us: {
    name: { es: 'Estados Unidos', en: 'United States' },
    code: 'US',
    student: {
      name: { es: 'Chicago', en: 'Chicago' },
      url: 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx?scca=Visados&scco=Estados+Unidos&scd=48&scs=Visados+Nacionales+-+Visado+de+estudios',
    },
    nonLucrative: {
      name: { es: 'Houston', en: 'Houston' },
      url: 'https://www.exteriores.gob.es/Consulados/houston/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Estados+Unidos&scd=155&scs=Visados+Nacionales+-+Visado+de+residencia+no+lucrativa',
    },
    digitalNomad: {
      name: { es: 'Nueva York', en: 'New York' },
      url: 'https://www.exteriores.gob.es/Consulados/nuevayork/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Estados+Unidos&scd=215&scs=Visados+Nacionales+-+Visado+de+residencia+para+teletrabajo+%28n%C3%B3mada+digital%29',
    },
  },
  mexico: {
    name: { es: 'México', en: 'Mexico' },
    code: 'MX',
    student: {
      name: { es: 'Ciudad de México', en: 'Mexico City' },
      url: 'https://www.exteriores.gob.es/Consulados/mexico/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=M%C3%A9xico&scd=195&scs=Visados+Nacionales+-+Visado+de+estudios',
    },
    nonLucrative: {
      name: { es: 'Ciudad de México', en: 'Mexico City' },
      url: 'https://www.exteriores.gob.es/Consulados/mexico/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=M%C3%A9xico&scd=195&scs=Visados+Nacionales+-+Visado+de+residencia+no+lucrativa',
    },
    digitalNomad: {
      name: { es: 'Ciudad de México', en: 'Mexico City' },
      url: 'https://www.exteriores.gob.es/Consulados/mexico/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=M%C3%A9xico&scd=195&scs=Visados+Nacionales+-+Visado+de+residencia+para+teletrabajo+%28n%C3%B3mada+digital%29',
    },
  },
  colombia: {
    name: { es: 'Colombia', en: 'Colombia' },
    code: 'CO',
    student: {
      name: { es: 'Bogotá', en: 'Bogotá' },
      url: 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Servicios-consulares.aspx?scca=Visados&scco=Colombia&scd=31&scs=Visados+Nacionales+-+Visado+de+estudios',
    },
    nonLucrative: {
      name: { es: 'Bogotá', en: 'Bogotá' },
      url: 'https://www.exteriores.gob.es/Consulados/bogota/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Colombia&scd=31&scs=Visados+Nacionales+-+Visado+de+residencia+no+lucrativa',
    },
    digitalNomad: {
      name: { es: 'Bogotá', en: 'Bogotá' },
      url: 'https://www.exteriores.gob.es/Consulados/bogota/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Colombia&scd=31&scs=Visado+de+residencia+para+teletrabajo+%28n%C3%B3mada+digital%29',
    },
  },
  peru: {
    name: { es: 'Perú', en: 'Peru' },
    code: 'PE',
    student: {
      name: { es: 'Lima', en: 'Lima' },
      url: 'https://www.exteriores.gob.es/Consulados/lima/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Per%C3%BA&scd=174&scs=Visados+Nacionales+-+Visado+de+estudios',
    },
    nonLucrative: {
      name: { es: 'Lima', en: 'Lima' },
      url: 'https://exteriores.gob.es/Consulados/lima/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Per%C3%BA&scd=174&scs=Visados+Nacionales+-+Visado+de+residencia+no+lucrativa',
    },
    digitalNomad: {
      name: { es: 'Lima', en: 'Lima' },
      url: 'https://www.exteriores.gob.es/Consulados/lima/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Per%C3%BA&scd=174&scs=Visado+de+residencia+para+teletrabajo+%28n%C3%B3mada+digital%29',
    },
  },
  canada: {
    name: { es: 'Canadá', en: 'Canada' },
    code: 'CA',
    student: {
      name: { es: 'Ottawa', en: 'Ottawa' },
      url: 'https://www.exteriores.gob.es/Embajadas/ottawa/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Canad%C3%A1&scd=219&scs=Visados+Nacionales+-+Visado+de+estudios',
    },
    nonLucrative: {
      name: { es: 'Ottawa', en: 'Ottawa' },
      url: 'https://www.exteriores.gob.es/Embajadas/ottawa/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Canad%C3%A1&scd=219&scs=Visados+Nacionales+-+Visado+de+residencia+no+lucrativa',
    },
    digitalNomad: {
      name: { es: 'Ottawa', en: 'Ottawa' },
      url: 'https://www.exteriores.gob.es/Embajadas/ottawa/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Canad%C3%A1&scd=219&scs=Visados+Nacionales+-+Visado+de+residencia+para+teletrabajo+%28n%C3%B3mada+digital%29',
    },
  },
  argentina: {
    name: { es: 'Argentina', en: 'Argentina' },
    code: 'AR',
    student: {
      name: { es: 'Buenos Aires', en: 'Buenos Aires' },
      url: 'https://www.exteriores.gob.es/Consulados/buenosaires/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Argentina&scd=40&scs=Visados+Nacionales+-+Visado+de+estudios',
    },
    nonLucrative: {
      name: { es: 'Buenos Aires', en: 'Buenos Aires' },
      url: 'https://www.exteriores.gob.es/Consulados/buenosaires/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Argentina&scd=40&scs=Visados+Nacionales+-+Visado+de+residencia+no+lucrativa',
    },
    digitalNomad: {
      name: { es: 'Buenos Aires', en: 'Buenos Aires' },
      url: 'https://www.exteriores.gob.es/Consulados/buenosaires/es/ServiciosConsulares/Paginas/index.aspx?scca=Visados&scco=Argentina&scd=40&scs=Visado+de+residencia+para+teletrabajo+%28n%C3%B3mada+digital%29',
    },
  },
} satisfies Record<string, { name: Copy; code: string } & Record<VisaType, Office>>;

type Country = keyof typeof sources;

const stated = (es: string, en: string): Finding => ({ status: 'stated', es, en });
const conditional = (es: string, en: string): Finding => ({ status: 'conditional', es, en });

// Use pending for inaccessible or inconclusive evidence. Silence is scoped to
// the insurance section of a fully reviewed consular checklist.
export const pending: Finding = {
  status: 'unknown',
  es: 'Pendiente de confirmación en la fuente oficial.',
  en: 'Awaiting confirmation from the official source.',
};
const silent: Finding = {
  status: 'not_stated_in_source',
  es: 'La lista consular consultada no especifica este requisito para el seguro.',
  en: 'The consular checklist reviewed does not specify this insurance requirement.',
};
const noCopay = stated('Sin copagos.', 'No copayments.');
const immediate = stated('Sin periodos de carencia.', 'No waiting periods.');
const noExcess = stated('Sin franquicia.', 'No deductible.');
const unlimited = stated('Sin límite de cobertura.', 'No coverage limit.');
const noReimbursement = stated(
  'No se admiten seguros basados en el reembolso de gastos médicos.',
  'Policies based on reimbursement of medical bills are not accepted.',
);
const certificate = stated(
  'Original y copia del certificado de seguro de enfermedad.',
  'Original health insurance certificate and a copy.',
);
const studyDates = conditional(
  'Comprueba la fecha de entrada y los días adicionales antes y después del curso. La oficina distingue estancias inferiores y superiores a seis meses. Si el cómputo da exactamente seis meses, confirma las fechas con el consulado.',
  'Check your arrival date and the extra days before and after the course. The office distinguishes stays shorter and longer than six months. For exactly six months, confirm the dates with the consulate.',
);
const fullCosts = stated(
  'Cobertura íntegra de gastos médicos hospitalarios y extrahospitalarios.',
  'Full cover for inpatient and outpatient medical expenses.',
);

function commonFindings(visa: VisaType): Findings {
  const work = visa === 'digitalNomad';
  return {
    insuranceRequirement: work
      ? conditional(
        'Comprueba si puedes acreditar cobertura sanitaria pública española o un derecho de asistencia por convenio internacional. Si no es así, se pide seguro público o privado que cubra los riesgos del sistema público español.',
        'Check whether you can prove entitlement to Spanish public healthcare or coverage under an international agreement. Otherwise, you need public or private insurance covering the risks covered by Spain’s public system.',
      )
      : visa === 'student'
        ? stated(
          'Seguro público o privado con prestaciones similares a las básicas del Sistema Nacional de Salud español.',
          'Public or private health insurance with benefits comparable to the basic services of Spain’s national health system.',
        )
        : stated(
          'Seguro público o privado que cubra los riesgos asegurados por el sistema público de salud español.',
          'Public or private insurance covering the risks covered by Spain’s public health system.',
        ),
    insurerAuthorisation: (work ? conditional : stated)(
      'Si contratas una póliza, la entidad debe estar autorizada para operar en España.',
      'If you take out a policy, the insurer must be authorised to operate in Spain.',
    ),
    copayment: silent,
    waitingPeriod: silent,
    reimbursement: silent,
    deductible: silent,
    limits: silent,
    repatriation: silent,
    coverageStartEnd: visa === 'student'
      ? stated('Durante la estancia prevista por estudios.', 'For the planned study stay.')
      : silent,
    paymentProof: silent,
    certificate: work
      ? conditional(
        'Con póliza, presenta el certificado original y una copia. Si te ampara un convenio, acredita el derecho a asistencia sanitaria con el certificado de la institución competente.',
        'For a policy, provide the original insurance certificate and a copy. If relying on an agreement, obtain proof of healthcare entitlement from the competent institution.',
      )
      : certificate,
  };
}

const localFindings: Record<Country, Partial<Record<VisaType, Partial<Findings>>>> = {
  us: {
    student: { coverageStartEnd: studyDates },
    nonLucrative: {
      copayment: noCopay,
      waitingPeriod: immediate,
      limits: unlimited,
      certificate: stated(
        'Original y copia del certificado. Houston excluye las pólizas de viaje y no acepta la tarjeta del seguro como justificante.',
        'Bring the original certificate and a copy. Houston excludes travel insurance and does not accept an insurance card as proof.',
      ),
    },
  },
  mexico: {
    student: {
      copayment: noCopay,
      waitingPeriod: immediate,
      deductible: noExcess,
      limits: unlimited,
      paymentProof: conditional(
        'Justifica el pago de toda la estancia. Para acreditar solo el primer año desde la entrada prevista, la póliza debe prever expresamente la renovación automática.',
        'Show proof of payment for the entire stay. To document just the first year from your expected arrival, the policy must explicitly provide for automatic renewal.',
      ),
      coverageStartEnd: conditional(
        'Cuenta un mes antes y quince días después de las clases. Si el periodo total no supera 180 días, consulta la posibilidad de renunciar expresamente a los días adicionales.',
        'Allow one month before classes and fifteen days afterwards. If the total period is no more than 180 days, check how to formally waive the extra days.',
      ),
    },
  },
  colombia: {
    student: {
      copayment: noCopay,
      waitingPeriod: immediate,
      reimbursement: noReimbursement,
      deductible: noExcess,
      limits: unlimited,
      certificate: stated(
        'Original y copia del certificado de la aseguradora con número de póliza, condiciones particulares y firma digital verificable. Una propuesta del agente no lo sustituye.',
        'Provide the original and a copy of the insurer’s certificate with the policy number, individual terms and a verifiable digital signature. An agent’s proposal is insufficient.',
      ),
      coverageStartEnd: conditional(
        'Cubre las fechas de los estudios. Para cursos de más de un año se deben acreditar al menos los primeros doce meses. Revisa la restricción sobre renovaciones durante ese periodo.',
        'Cover the course dates. For courses lasting over a year, document at least the first twelve months. Check restrictions on renewals within that period.',
      ),
    },
    nonLucrative: {
      copayment: noCopay,
      waitingPeriod: immediate,
      reimbursement: noReimbursement,
      deductible: noExcess,
      limits: unlimited,
      coverageStartEnd: stated(
        'Los primeros doce meses desde la fecha prevista del viaje, sin depender de renovaciones.',
        'The first twelve months from the expected travel date, without relying on renewal.',
      ),
      certificate: stated(
        'Original y copia del certificado de la aseguradora. No basta una solicitud, propuesta o certificación de un agente.',
        'Provide the original insurer’s certificate and a copy. An application, quote or agent’s statement is insufficient.',
      ),
    },
  },
  peru: {
    student: { copayment: noCopay, waitingPeriod: immediate, reimbursement: noReimbursement, limits: unlimited },
    nonLucrative: { copayment: noCopay, waitingPeriod: immediate, limits: unlimited },
  },
  canada: {
    student: {
      copayment: noCopay,
      deductible: noExcess,
      limits: conditional(
        'Se pide cobertura sin límite. Ottawa contempla una posible excepción para determinadas pólizas extranjeras. Confírmala antes de contratar.',
        'Unlimited coverage is requested. Ottawa describes a possible exception for certain foreign policies. Confirm it before buying.',
      ),
      repatriation: stated(
        'Ottawa indica que para este trámite el seguro médico no necesita incluir repatriación ni evacuación.',
        'Ottawa states that health insurance for this application need not include repatriation or evacuation.',
      ),
      coverageStartEnd: studyDates,
    },
    nonLucrative: {
      coverageStartEnd: stated('Como mínimo, toda la duración del visado.', 'At least the full validity period of the visa.'),
    },
  },
  argentina: {
    student: {
      copayment: noCopay,
      waitingPeriod: immediate,
      limits: fullCosts,
      certificate: stated(
        'Original y copia del certificado. No se admiten seguros de viaje ni asociados a tarjetas de crédito.',
        'Provide the original certificate and a copy. Travel insurance and credit card insurance are not accepted.',
      ),
    },
    nonLucrative: {
      copayment: noCopay,
      waitingPeriod: immediate,
      limits: stated('Cobertura íntegra de los gastos médicos.', 'Full coverage of medical expenses.'),
      coverageStartEnd: stated('El primer año de residencia.', 'The first year of residence.'),
    },
  },
};

export function visaTrackerRecords(locale: Locale) {
  return (Object.keys(sources) as Country[]).map(country => {
    const source = sources[country];
    return {
      country: source.name[locale],
      code: source.code,
      records: (Object.keys(visaTypeLabels[locale]) as VisaType[]).map(visa => ({
        visa,
        office: source[visa].name[locale],
        url: source[visa].url,
        fields: { ...commonFindings(visa), ...localFindings[country][visa] },
        nationalUrl: visa === 'digitalNomad'
          ? 'https://www.inclusion.gob.es/documents/d/unidadgrandesempresas/informacion-documentacion-titulares'
          : 'https://www.boe.es/eli/es/rd/2024/11/19/1155',
      })),
    };
  });
}

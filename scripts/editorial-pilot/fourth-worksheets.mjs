const topics = {
  passport: {
    es: [
      'Documento admitido para tomador y asegurados',
      'Producto, finalidad y aceptación',
      'Ambulatorio u hospitalización',
      'Copagos, carencias y exclusiones',
      'Domicilio, pago y fraccionamiento',
      'Fecha de efecto y actualización de documentos',
    ],
    en: [
      'Accepted identification for policyholder and insured people',
      'Product, purpose and acceptance',
      'Outpatient care or hospital cover',
      'Copayments, waiting periods and exclusions',
      'Address, payment and instalments',
      'Start date and document updates',
    ],
  },
  sports: {
    es: [
      'Disciplina, modalidad y práctica declaradas',
      'Licencia y ámbito territorial',
      'Accidente: red, teléfono y autorización',
      'Lesión, rehabilitación y límites',
      'Capital accidental y responsabilidad civil',
      'Comunicaciones del club y protocolo',
    ],
    en: [
      'Declared discipline, format and activity',
      'Licence and territorial scope',
      'Accident: network, telephone and approval',
      'Injury, rehabilitation and limits',
      'Accidental benefit and liability',
      'Club communications and protocol',
    ],
  },
  funeral: {
    es: [
      'Servicios funerarios o paquete',
      'Entierro o incineración',
      'Cementerio: servicio y derecho de uso',
      'Traslado / repatriación',
      'Gestiones y servicios adicionales',
      'Total sin partidas duplicadas',
    ],
    en: [
      'Funeral services or package',
      'Burial or cremation',
      'Cemetery: service and right of use',
      'Transfer / repatriation',
      'Administration and additional services',
      'Total without duplicated items',
    ],
  },
  occupation: {
    es: [
      'Defensa y reclamación jurídica',
      'Alojamiento: uso, importe y meses',
      'Suministros: requisitos, importe y meses',
      'Continente y prueba de estado previo',
      'Contenido y franquicia',
      'Exclusiones y contratación expresa',
    ],
    en: [
      'Legal defence and claim',
      'Accommodation: use, amount and months',
      'Utilities: requirements, amount and months',
      'Building and evidence of previous condition',
      'Contents and excess',
      'Exclusions and express inclusion',
    ],
  },
  latam: {
    es: [
      'Programa, admisión y convocatoria',
      'Demarcación y fuente consular',
      'Apostilla / traducción / reconocimiento',
      'Medios, presupuesto y alojamiento',
      'Seguro: periodo y certificado',
      'Viaje y gestiones de llegada',
    ],
    en: [
      'Programme, admission and intake',
      'Consular district and official source',
      'Authentication / translation / recognition',
      'Funding, budget and housing',
      'Insurance: period and certificate',
      'Travel and arrival steps',
    ],
  },
};
const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export function fourthWorksheet(id, locale, post) {
  const en = locale === 'en';
  return `<p>${en ? 'Use written sources and your own figures. Leave unanswered points for confirmation. No personal documents are needed on this worksheet.' : 'Utiliza fuentes escritas e importes propios. Deja lo desconocido pendiente de confirmar. Esta hoja no necesita documentos personales.'}</p><table><tr><th>${en ? 'Check' : 'Comprobación'}</th><th>${en ? 'Notes / source / next step' : 'Notas / fuente / siguiente paso'}</th></tr>${topics[id][locale].map((t) => `<tr><td>${esc(t)}</td><td></td></tr>`).join('')}</table><h2>${en ? 'Three questions to resolve' : 'Tres preguntas que debo resolver'}</h2><ol>${post.copyQuestions
    .slice(0, 3)
    .map((q) => `<li>${esc(q)}</li>`)
    .join(
      '',
    )}</ol><div class="writing">${en ? 'Next action and confirmation needed:' : 'Siguiente acción y confirmación necesaria:'}</div><p>${id === 'funeral' ? (en ? 'Check tax basis and inclusions before adding costs. This worksheet does not calculate an insurance premium.' : 'Comprueba impuestos e inclusiones antes de sumar. Esta hoja no calcula primas de seguro.') : id === 'occupation' ? (en ? 'Keep each limit separate. Do not total them as a guaranteed payout.' : 'Mantén cada límite separado. No los sumes como indemnización garantizada.') : id === 'latam' ? (en ? 'Planning reminders are not administrative deadlines. Confirm the current instructions of your competent office.' : 'Los recordatorios no son plazos administrativos. Confirma la ficha vigente de la oficina competente.') : en ? 'This preparation does not establish acceptance, cover or legal eligibility.' : 'Esta preparación no acredita admisión, cobertura o elegibilidad jurídica.'}</p>`;
}

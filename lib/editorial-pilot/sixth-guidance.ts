import { civilDate, addCivilDays, addCivilMonths } from "./renewal-planner.ts";
import {
  fieldsFor,
  pairText,
  type SixthId,
  type SixthLocale,
  type SixthValues,
  type Pair,
} from "./sixth-fields.ts";
export type SixthStep = {
  key: string;
  title: string;
  text: string;
  source?: string;
};
export type SixthMilestone = {
  key: string;
  date: string;
  kind: "planning" | "contract" | "reference";
  title: string;
  status: "past" | "soon" | "future";
};
export type RiskRow = {
  risk: string;
  cover: string;
  obligation: string;
  document: string;
  question: string;
};
export function sixthErrors(
  id: Exclude<SixthId, "income">,
  input: SixthValues,
) {
  const errors: string[] = [];
  for (const field of fieldsFor(id)) {
    const v = input[field.key] ?? "";
    if (!v && field.optional) continue;
    if (
      field.options
        ? !field.options.some((o) => o[0] === v)
        : field.kind === "date"
          ? !civilDate(v)
          : !v
    )
      errors.push(field.key);
  }
  return errors;
}
export function sixthGuidance(
  id: Exclude<SixthId, "income">,
  v: SixthValues,
  locale: SixthLocale,
  today: string,
) {
  const errors = sixthErrors(id, v);
  if (!civilDate(today)) errors.push("today");
  if (errors.length)
    return {
      errors,
      summary: [] as string[],
      steps: [] as SixthStep[],
      milestones: [] as SixthMilestone[],
      risks: [] as RiskRow[],
    };
  const text = (p: Pair) => pairText(p, locale),
    steps: SixthStep[] = [],
    milestones: SixthMilestone[] = [],
    risks: RiskRow[] = [];
  const add = (key: string, title: Pair, body: Pair, source?: string) =>
    steps.push({ key, title: text(title), text: text(body), source });
  const milestone = (
    key: string,
    date: string,
    kind: SixthMilestone["kind"],
    title: Pair,
  ) =>
    milestones.push({
      key,
      date,
      kind,
      title: text(title),
      status:
        date < today
          ? "past"
          : date <= addCivilDays(today, 30)
            ? "soon"
            : "future",
    });
  const summary = fieldsFor(id).flatMap((f) => {
    const raw = v[f.key];
    if (!raw) return [];
    const value = f.options
      ? f.options.find((o) => o[0] === raw)![locale === "en" ? 2 : 1]
      : new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "es-ES", {
          dateStyle: "long",
          timeZone: "UTC",
        }).format(civilDate(raw)!);
    return [text(f.label) + ": " + value];
  });
  if (id === "switch") {
    milestone("plan90", addCivilDays(v.end, -90), "planning", [
      "Empezar comparación y documentos",
      "Start comparing cover and documents",
    ]);
    milestone("plan60", addCivilDays(v.end, -60), "planning", [
      "Revisar propuesta y respuesta",
      "Review the offer and decision",
    ]);
    milestone("notice", addCivilMonths(v.end, -1), "contract", [
      "Referencia base de preaviso del tomador: LCS22",
      "Policyholder’s base notice reference: Article 22",
    ]);
    milestone("end", v.end, "reference", [
      "Fin del periodo actual: confirmar hora efectiva",
      "Current period ends: confirm effective time",
    ]);
    if (v.start)
      milestone("start", v.start, "reference", [
        "Inicio propuesto: confirmar efectos",
        "Proposed start: confirm effective cover",
      ]);
    add(
      "acceptance",
      [
        "Confirma la alternativa antes de retirar cobertura",
        "Confirm replacement before ending existing cover",
      ],
      v.acceptance === "confirmed"
        ? [
            "Conserva la aceptación, condiciones, personas incluidas y fecha efectiva. No basta con una confirmación genérica de presupuesto.",
            "Keep the acceptance, terms, insured people and effective date. A general quotation acknowledgment is insufficient.",
          ]
        : v.acceptance === "declined"
          ? [
              "La solicitud no está aceptada. No uses esta propuesta como continuidad ni canceles por este resultado; consulta otras opciones.",
              "The application is not accepted. Do not treat this proposal as continuing cover or cancel on this result; discuss other options.",
            ]
          : [
              "Hay respuesta o aceptación pendiente de resolver. Reúne una confirmación suficiente de cobertura y condiciones antes de dar por segura la transición.",
              "Acceptance or conditions remain unresolved. Obtain sufficient cover and terms confirmation before treating the transition as secure.",
            ],
      "six-lcs",
    );
    add(
      "certificate",
      ["Acredita la cobertura previa", "Evidence previous cover"],
      v.certificate === "yes"
        ? [
            "Comprueba que el certificado identifica fechas y alcance relevantes por asegurado; acompáñalo de los documentos solicitados.",
            "Check relevant joining dates and scope for each person and add the documents requested.",
          ]
        : [
            "Solicita el certificado de aseguramiento y prepara condiciones particulares y último recibo cuando se requieran.",
            "Request membership evidence and prepare the policy schedule and latest receipt where required.",
          ],
      "six-asisa-switch",
    );
    add(
      "waiver",
      [
        "Revisa carencias prestación por prestación",
        "Check waiting periods benefit by benefit",
      ],
      v.waiver === "yes"
        ? [
            "Relaciona cada exención escrita con la persona y prestación. No la extiendas a exclusiones, nuevas garantías o autorizaciones.",
            "Link each written waiver to the person and benefit. Do not extend it to exclusions, added benefits or authorisations.",
          ]
        : v.waiver === "no"
          ? [
              "Conserva visibles las esperas que aplicará la nueva póliza y valora su efecto en la continuidad antes de decidir.",
              "Keep the new waiting periods visible and consider their effect on continuity before deciding.",
            ]
          : [
              "Pide confirmación escrita de las esperas aplicables y de las exenciones que, en su caso, se reconozcan.",
              "Request written confirmation of applicable waiting periods and any waiver granted.",
            ],
      "six-asisa-switch",
    );
    if (v.family === "pending")
      add(
        "family",
        ["Pendientes de la familia", "Family checks outstanding"],
        [
          "Comprueba por persona aceptación, alta, prestaciones y fechas. Un recibo familiar no acredita condiciones idénticas.",
          "Check each person’s acceptance, joining date, benefits and effective dates. A family payment does not establish identical terms.",
        ],
      );
    if (!v.start)
      add(
        "start-pending",
        ["Fecha nueva pendiente", "Replacement date outstanding"],
        [
          "Falta fijar el inicio efectivo; todavía no puede comprobarse si habrá un intervalo sin cobertura.",
          "The effective start is not set, so a possible gap cannot yet be assessed.",
        ],
      );
    else if (v.start > addCivilDays(v.end, 1))
      add(
        "gap",
        ["Posible intervalo de cobertura", "Possible cover gap"],
        [
          "El inicio propuesto queda después del día siguiente al vencimiento. Revisa las fechas y horas contractuales antes de retirar el seguro anterior.",
          "The proposed start is later than the day after expiry. Review effective dates and times before ending existing cover.",
        ],
      );
    else
      add(
        "dates",
        [
          "Comprueba efectos y posibles solapamientos",
          "Check effective times and any overlap",
        ],
        [
          "Las fechas no muestran un hueco de días bajo el supuesto de cobertura hasta fin del día indicado. Confirma horas, periodos y condiciones; no es una certificación de continuidad.",
          "Dates show no whole-day gap assuming cover lasts through the stated end day. Confirm effective times, periods and terms; this is not a continuity certificate.",
        ],
      );
    add(
      "notice",
      ["Preaviso y prueba de recepción", "Notice and evidence of receipt"],
      [
        "La fecha contractual es una referencia base de un mes de calendario. No ajusta festivos o días inhábiles ni envía una baja. Comprueba póliza, canal y recepción; devolver recibos no sustituye notificar.",
        "The contractual date is a one-calendar-month base reference. It does not adjust holidays or non-working days or send cancellation notice. Check the policy, channel and receipt; stopping payments is not notice.",
      ],
      "six-lcs",
    );
  }
  if (id === "underwriting") {
    add(
      "previous",
      ["Ordena el aseguramiento previo", "Organise previous-cover evidence"],
      v.previous === "yes"
        ? [
            "Prepara fechas y alcance del seguro anterior si se solicita; no presupone una nueva aceptación.",
            "Prepare previous dates and scope if requested; they do not establish new acceptance.",
          ]
        : [
            "Identifica los documentos de la nueva propuesta sin asumir un reconocimiento de antigüedad que no está acreditado.",
            "Identify the proposal documents without assuming recognition of previous membership.",
          ],
    );
    add(
      "questionnaire",
      [
        "Sigue el proceso de la modalidad",
        "Follow the product’s application process",
      ],
      v.questionnaire === "notrequired"
        ? [
            "Sin cuestionario no equivale a todas las prestaciones ni a hospitalización. Revisa alcance, límites y exclusiones del producto.",
            "No questionnaire does not mean every service or hospital treatment is insured. Check the product’s scope, limits and exclusions.",
          ]
        : v.questionnaire === "complete"
          ? [
              "Conserva copia de lo firmado y comprueba si quedan aclaraciones. Completarlo no confirma admisión.",
              "Keep a signed copy and check for outstanding clarification. Completion does not confirm acceptance.",
            ]
          : [
              "Solicita el cuestionario aplicable y el canal seguro. Responde con veracidad dentro del alcance y límites legales; no introduzcas salud en esta web.",
              "Request the applicable questionnaire and secure channel. Answer truthfully within its scope and legal limits; do not enter health information here.",
            ],
      "six-lcs",
    );
    if (v.documents !== "none")
      add(
        "documents",
        [
          "Documentación adicional por canal seguro",
          "Additional documents through a secure channel",
        ],
        v.documents === "sent"
          ? [
              "Comprueba recepción y si hay pendientes. El envío no es una decisión de contratación.",
              "Check receipt and outstanding requests. Submission is not an application decision.",
            ]
          : [
              "Pide qué documento concreto se necesita y cómo entregarlo con seguridad. No adjuntes información clínica a una consulta genérica.",
              "Ask exactly which document is needed and how to submit it securely. Do not attach clinical information to a generic enquiry.",
            ],
      );
    add(
      "written",
      ["Identifica la respuesta escrita", "Identify the written response"],
      v.written === "yes"
        ? [
            "Distingue recepción, petición de información, aceptación con condiciones o no aceptación. La herramienta no interpreta la decisión médica.",
            "Distinguish acknowledgment, information request, conditional acceptance or decline. The tool does not interpret underwriting.",
          ]
        : [
            "Falta una respuesta escrita vinculada a la propuesta; solicítala antes de dar por confirmada la cobertura.",
            "A written response linked to the proposal is outstanding; request it before treating cover as confirmed.",
          ],
    );
    add(
      "terms",
      ["Comprueba las condiciones particulares", "Check the individual terms"],
      v.terms === "confirmed"
        ? [
            "Guarda alcance, exclusiones, esperas, fecha de efecto y documentación aceptada. No equivale a una garantía de cualquier prestación.",
            "Keep scope, exclusions, waiting periods, effective date and accepted documents. This does not guarantee every benefit.",
          ]
        : [
            "Lee las condiciones concretas antes de aceptar. No confundas carencia, exclusión y una autorización asistencial.",
            "Read the actual terms before accepting. Keep waiting periods, exclusions and medical authorisations separate.",
          ],
    );
    if (v.purpose === "administrative")
      add(
        "administrative",
        ["Revisión administrativa separada", "Separate administrative check"],
        [
          "Identifica el procedimiento y el certificado exigido. Una decisión de contratación no confirma validez migratoria; revisa también el canal de primera solicitud o renovación.",
          "Identify the procedure and required certificate. An insurance decision does not establish immigration suitability; also check first-application or renewal channel rules.",
        ],
      );
  }
  if (id === "nomad") {
    add(
      "activity",
      ["Aclara afiliación y actividad", "Clarify affiliation and work status"],
      v.activity === "employee"
        ? [
            "Revisa con la empresa quién gestiona afiliación en España o el certificado aplicable al teletrabajo. No presume derecho sanitario de toda la familia.",
            "Check with the employer who handles Spanish affiliation or a certificate applying to remote work. It does not establish healthcare for all relatives.",
          ]
        : v.activity === "selfemployed"
          ? [
              "Comprueba si procede alta en RETA y en qué momento. Un seguro privado no sustituye obligaciones de afiliación o cotización.",
              "Check whether and when RETA registration applies. Private insurance does not replace affiliation or contribution duties.",
            ]
          : [
              "Antes de elegir una vía, aclara si la relación es laboral o profesional y el organismo competente.",
              "Establish whether the arrangement is employment or independent professional activity and identify the competent authority.",
            ],
      "six-uge",
    );
    const cover: Record<string, Pair> = {
      public: [
        "Comprueba documento, fecha y personas con derecho reconocido; después revisa si deseas asistencia privada adicional.",
        "Check the entitlement document, effective date and persons covered; then consider any additional private care.",
      ],
      exported: [
        "Verifica el instrumento aplicable, documento sanitario y registro en España. Un certificado de legislación aplicable no siempre acredita por sí solo asistencia.",
        "Verify the applicable instrument, healthcare document and Spanish registration. A certificate of applicable legislation does not always itself establish healthcare.",
      ],
      private: [
        "Contrasta la modalidad, red, territorio y documentos del procedimiento; el nombre internacional no certifica idoneidad administrativa.",
        "Check the product, providers, territory and required evidence; an international name does not certify administrative suitability.",
      ],
      unknown: [
        "Aclara el derecho sanitario o la póliza necesaria antes de recomendar una modalidad concreta. No se presupone que todo teletrabajador necesita seguro privado.",
        "Establish entitlement or the insurance need before selecting a product. Private insurance is not assumed necessary for every remote worker.",
      ],
    };
    add(
      "cover",
      ["Confirma asistencia sanitaria", "Confirm access to healthcare"],
      cover[v.cover],
      "six-uge-docs",
    );
    if (v.family !== "self")
      add(
        "family",
        [
          "Comprueba la situación de cada familiar",
          "Check each accompanying family member",
        ],
        [
          "Documenta por persona cobertura, fechas y procedimiento; no extiendas automáticamente un certificado del titular.",
          "Document each person’s cover, dates and route; do not automatically extend the main applicant’s certificate.",
        ],
        "six-uge",
      );
    add(
      "travel",
      [
        "Separa vida cotidiana y desplazamientos",
        "Separate daily healthcare from travel",
      ],
      v.travel === "extended"
        ? [
            "Compara una cobertura adecuada para residir durante periodos largos en otros países. Revisa residencia declarada, países y continuidad; asistencia de viaje no equivale a esa cobertura.",
            "Compare cover designed for extended residence abroad. Check declared residence, territories and continuity; travel assistance is not equivalent.",
          ]
        : v.travel === "short"
          ? [
              "Revisa destino, duración máxima de salida y actividad cubierta por la asistencia de viaje, por separado de tu asistencia ordinaria en España.",
              "Check destinations, maximum trip duration and covered activities separately from ordinary healthcare in Spain.",
            ]
          : [
              "Comprueba cuadro médico, consultas, hospitalización y continuidad en España según la cobertura elegida.",
              "Check providers, outpatient care, hospital treatment and continuity in Spain under the chosen cover.",
            ],
    );
    add(
      "stage",
      ["Prepara documentación vigente", "Prepare current evidence"],
      v.stage === "resident"
        ? [
            "Al revisar o renovar, distingue autorización, seguro y documentación actualizada. Recomprueba cambios laborales y de territorio.",
            "For review or renewal, distinguish permission, insurance and updated documents. Recheck work or territorial changes.",
          ]
        : [
            "Contrasta la lista actual de UGE o del consulado competente y coordina las fechas confirmadas de cobertura.",
            "Check the current UGE or competent consular list and coordinate confirmed cover dates.",
          ],
      "six-uge",
    );
    if (v.target) {
      milestone("plan90", addCivilDays(v.target, -90), "planning", [
        "Preparar afiliación y documentos",
        "Prepare affiliation and documents",
      ]);
      milestone("plan60", addCivilDays(v.target, -60), "planning", [
        "Contrastar cobertura y familiares",
        "Review cover and family members",
      ]);
      milestone("target", v.target, "reference", [
        "Fecha orientativa seleccionada",
        "Selected indicative target date",
      ]);
    }
  }
  if (id === "parents") {
    const route: Record<string, Pair> = {
      unknown: [
        "Identifica primero la vía con la autoridad o un profesional competente. Esta herramienta no asigna un permiso ni evalúa elegibilidad.",
        "Establish the route with the competent authority or professional. The tool assigns no permission and assesses no eligibility.",
      ],
      general: [
        "Revisa requisitos de reagrupante y ascendiente, dependencia y condiciones de la vía general. Una edad no acredita cumplimiento completo.",
        "Review sponsor and parent conditions, dependency and the general route. An age alone does not establish compliance.",
      ],
      spanish: [
        "Comprueba el régimen vigente de familiares de personas españolas y sus documentos propios; no copies automáticamente el régimen general.",
        "Check the current Spanish-national family route and its own documents rather than copying general reunification rules.",
      ],
      eu: [
        "Identifica si aplica el régimen de familiares de la UE y la situación de la persona de referencia. No presupone los mismos requisitos de otra vía.",
        "Identify whether EU-family rules apply and the reference person’s position. Do not assume another route’s requirements.",
      ],
      other: [
        "Consulta la vía concreta, como no lucrativa si procede, y su documentación sanitaria. El parentesco no convierte automáticamente toda solicitud en reagrupación.",
        "Check the actual route, such as non-lucrative residence where relevant, and its healthcare evidence. Kinship does not turn every application into reunification.",
      ],
    };
    add(
      "route",
      ["Aclara el procedimiento competente", "Clarify the competent procedure"],
      route[v.route],
      v.route === "general"
        ? "six-rg"
        : v.route === "spanish"
          ? "six-spain-family"
          : v.route === "eu"
            ? "six-eu"
            : "six-regulation",
    );
    add(
      "cover",
      [
        "Acredita cobertura actual o posible",
        "Evidence existing or possible cover",
      ],
      v.cover === "public" || v.cover === "exported"
        ? [
            "Identifica organismo, documento, personas, alcance y fecha de acceso efectivo. No deduzcas un derecho sanitario solo de una pensión o tarjeta de viaje.",
            "Identify authority, document, people, scope and effective access date. A pension or travel card does not alone establish entitlement.",
          ]
        : v.cover === "private"
          ? [
              "Comprueba territorio, fecha final y condiciones del seguro actual antes de sustituirlo.",
              "Check territory, end date and current terms before replacing cover.",
            ]
          : [
              "Comprueba posibles vías públicas o exportables y estudia opciones privadas según necesidad. No se niegan derechos públicos por la edad o la situación documental.",
              "Investigate public or exported entitlement and private options as appropriate. Public rights are not denied based on age or paperwork.",
            ],
      "six-public",
    );
    add(
      "scope",
      [
        "Diferencia consultas e ingreso hospitalario",
        "Distinguish outpatient and hospital cover",
      ],
      v.scope === "outpatient"
        ? [
            "Confirma que el alcance ambulatorio responde a vuestra necesidad; no lo presentes como asistencia hospitalaria completa.",
            "Confirm that outpatient scope meets the need; do not describe it as comprehensive hospital treatment.",
          ]
        : [
            "Compara expresamente asistencia hospitalaria, red, copagos y condiciones. Una indemnización por ingreso no equivale a cubrir todo el tratamiento.",
            "Compare hospital assistance, providers, copayments and terms explicitly. A cash admission benefit is not full treatment cover.",
          ],
      "six-esencial",
    );
    add(
      "age",
      [
        "Estudia la modalidad por persona",
        "Consider the product for each person",
      ],
      v.age === "85plus"
        ? [
            "El tramo agrupa edades distintas: confirma la edad exacta por canal seguro antes de estudiar límites. No se presupone admisión ni se extienden edades publicadas a otros productos.",
            "This band combines different ages: confirm exact age through the proper private channel before checking limits. Do not assume acceptance or transfer published ages between products.",
          ]
        : [
            "Los límites de entrada y el proceso de admisión pertenecen a cada modalidad. La guía senior enlazada compara alcances, sin garantizar validez migratoria.",
            "Entry limits and assessment belong to the actual product. The linked senior guide compares scope without guaranteeing immigration suitability.",
          ],
      "six-seniors",
    );
    add(
      "people",
      ["Prepara continuidad individual", "Prepare continuity for each person"],
      v.people === "one"
        ? [
            "Ordena fechas de asistencia anterior, nueva cobertura y documentación de llegada.",
            "Coordinate previous cover, replacement and arrival documents.",
          ]
        : [
            "Prepara una ficha por familiar con aceptación, fechas y documentación. Un mismo recibo no acredita condiciones iguales.",
            "Prepare a record for each relative with acceptance, dates and documents. One payment does not establish identical terms.",
          ],
    );
    add(
      "stage",
      [
        "Coordina la llegada y la contratación",
        "Coordinate arrival and insurance",
      ],
      v.stage === "before"
        ? [
            "Si se contrata desde el extranjero, confirma documentos y canal, fecha de efecto y qué revisar si el viaje cambia.",
            "For an application from abroad, confirm documents, channel, effective date and what must be rechecked if travel changes.",
          ]
        : [
            "Comprueba cobertura actual y continuidad antes de cambiar. La presencia en España no decide automáticamente la vía jurídica o la aceptación del seguro.",
            "Check current cover and continuity before switching. Being in Spain does not automatically establish a legal route or insurance acceptance.",
          ],
    );
  }
  if (id === "business") {
    const risk = (
      risk: Pair,
      cover: Pair,
      obligation: Pair,
      document: Pair,
      question: Pair,
    ) =>
      risks.push({
        risk: text(risk),
        cover: text(cover),
        obligation: text(obligation),
        document: text(document),
        question: text(question),
      });
    risk(
      ["Daños de actividad a terceros", "Third-party harm from operations"],
      [
        "Responsabilidad civil de explotación: alcance por comprobar",
        "Operational liability: scope to check",
      ],
      [
        "Legal/contractual según actividad; no se certifica aquí",
        "Legal/contractual depending on activity; not certified here",
      ],
      [
        "Descripción de actividad y contratos relevantes",
        "Activity description and relevant contracts",
      ],
      [
        "¿Quién está asegurado, ante qué daños y con qué límites?",
        "Who is insured, for which harm and within which limits?",
      ],
    );
    if (v.activity !== "services")
      risk(
        ["Productos y entrega", "Products and delivery"],
        [
          "Responsabilidad por productos y trabajos entregados, si procede",
          "Product and completed-work liability where relevant",
        ],
        [
          "Normativa y contratos por comprobar",
          "Applicable rules and contracts to check",
        ],
        [
          "Tipo de producto y condiciones de suministro",
          "Product types and supply conditions",
        ],
        [
          "¿Hay exclusiones o sublímites para productos o entregas?",
          "Are products or completed work subject to exclusions or sublimits?",
        ],
      );
    if (v.staff === "yes")
      risk(
        ["Personas empleadas", "Employees"],
        [
          "Accidentes de convenio y RC patronal: separados",
          "Agreement accident benefits and employers’ liability: separate",
        ],
        [
          "Convenio/norma/contrato; identificar cada fuente",
          "Agreement/law/contract; identify each source",
        ],
        [
          "Convenio aplicable, ámbito, vigencia y cláusula",
          "Applicable agreement, scope, validity and clause",
        ],
        [
          "¿Qué hechos y trabajadores exige cubrir el convenio, y qué responsabilidad queda fuera?",
          "Which events and workers must the agreement cover, and what liability is outside it?",
        ],
      );
    else
      add(
        "staff",
        ["Comprueba relaciones de trabajo", "Check working relationships"],
        [
          "No indicar empleados no excluye obligaciones propias de autónomos, subcontratas o contratos. Identifica esas relaciones fuera del orientador.",
          "Selecting no employees does not exclude duties concerning self-employment, subcontractors or contracts. Identify those relationships separately.",
        ],
        "six-et",
      );
    if (v.premises !== "remote")
      risk(
        [
          "Local y coordinación de propiedad",
          "Premises and ownership coordination",
        ],
        [
          "Daños propios, mejoras y responsabilidades",
          "Own damage, improvements and liabilities",
        ],
        v.premises === "rented"
          ? [
              "Contrato de alquiler y posibles exigencias de actividad",
              "Lease and possible activity requirements",
            ]
          : [
              "Actividad, titularidad y obligaciones aplicables",
              "Activity, ownership and applicable duties",
            ],
        [
          "Uso del local y reparto propietario/empresa/comunidad",
          "Use and allocation between owner, business and building community",
        ],
        [
          "¿Qué bienes y mejoras aseguro yo y cuáles otra póliza?",
          "Which assets and improvements do I insure, and which belong to another policy?",
        ],
      );
    else
      add(
        "remote",
        [
          "Actividad remota también tiene riesgos",
          "Remote work also creates risks",
        ],
        [
          "Revisa uso profesional del domicilio, equipos y responsabilidad por el servicio; no presupongas que una póliza doméstica los cubre.",
          "Review business use at home, equipment and service liability; do not assume a domestic policy covers them.",
        ],
      );
    if (v.public === "yes")
      risk(
        ["Acceso de clientes", "Customer access"],
        [
          "RC de actividad y riesgos del local",
          "Activity liability and premises risks",
        ],
        [
          "Licencia/norma territorial/contrato por comprobar",
          "Local licensing/rules/contract to check",
        ],
        [
          "Uso, aforo cuando proceda y condiciones de licencia",
          "Use, capacity where relevant and licence conditions",
        ],
        [
          "¿Qué cobertura pide mi actividad y qué incidentes quedan definidos?",
          "What cover does my actual activity require and which incidents are defined?",
        ],
      );
    if (v.assets !== "none")
      risk(
        ["Equipos o existencias", "Equipment or stock"],
        [
          "Daños materiales, robo y valoración: según modalidad",
          "Material damage, theft and valuation: product-specific",
        ],
        [
          "Voluntaria o contractual; confirmar casos específicos",
          "Voluntary or contractual; check specific cases",
        ],
        [
          "Inventario y criterio de valoración, sin enviarlos a esta web",
          "Inventory and valuation basis; do not submit them here",
        ],
        [
          "¿Hay bienes de terceros, desplazados o límites por categoría?",
          "Are third-party or off-site assets and category limits addressed?",
        ],
      );
    if (v.vehicles !== "none")
      risk(
        ["Vehículos y transporte", "Vehicles and transport"],
        [
          "Cobertura según vehículo, titularidad, uso y mercancías",
          "Cover according to vehicle, ownership, use and goods",
        ],
        [
          "Normativa y contratos específicos por comprobar",
          "Specific rules and contracts to check",
        ],
        [
          "Uso declarado y contratos con transportistas",
          "Declared use and carrier contracts",
        ],
        [
          "¿Qué corresponde al vehículo, al transportista y a las mercancías?",
          "Which responsibilities concern the vehicle, carrier and goods?",
        ],
      );
    if (v.professional === "yes")
      risk(
        ["Actuaciones profesionales", "Professional acts"],
        [
          "Responsabilidad profesional y alcance temporal",
          "Professional liability and temporal scope",
        ],
        [
          "Verificar forma jurídica y norma sectorial; Ley2/2007 si corresponde",
          "Check legal form and sector rules; Law2/2007 where applicable",
        ],
        [
          "Servicios, forma jurídica y contratos",
          "Services, legal form and contracts",
        ],
        [
          "¿Se incluyen perjuicios económicos y qué criterio temporal se aplica?",
          "Are financial losses included and what temporal basis applies?",
        ],
      );
    if (v.technology === "high")
      risk(
        ["Dependencia tecnológica", "Technology dependence"],
        [
          "Riesgos cibernéticos, recuperación y continuidad: revisión especializada",
          "Cyber risks, recovery and continuity: specialist review",
        ],
        [
          "Voluntaria y exigencias de contratos; cumplimiento separado",
          "Voluntary and contractual requirements; separate compliance check",
        ],
        [
          "Dependencias y medidas de respaldo, sin datos confidenciales",
          "Dependencies and backup measures without confidential data",
        ],
        [
          "¿Qué incidentes y proveedores se contemplan y qué exclusiones hay?",
          "Which incidents and suppliers are addressed, and what is excluded?",
        ],
      );
    risk(
      ["Interrupción y personas clave", "Interruption and key people"],
      [
        "Pérdida de beneficios y protección de personas: causas separadas",
        "Business interruption and personal protection: separate triggers",
      ],
      [
        "Voluntaria o contractual según el caso",
        "Voluntary or contractual as applicable",
      ],
      [
        "Costes que continúan, dependencia y periodo de recuperación",
        "Continuing costs, dependencies and recovery period",
      ],
      [
        "¿Qué evento activa el pago y cómo se mide la pérdida?",
        "What event triggers payment and how is loss measured?",
      ],
    );
    add(
      "sector",
      ["Revisa la actividad real", "Review the actual activity"],
      v.sector === "construction"
        ? [
            "Distingue obra, instalación, subcontratas, uso fuera del local y responsabilidades pactadas. El sector elegido no acredita cumplimiento.",
            "Separate construction, installation, subcontractors, off-site use and agreed responsibilities. Sector selection does not establish compliance.",
          ]
        : v.sector === "hospitality"
          ? [
              "Identifica condiciones de actividad y local, atención, alimentos, equipos y continuidad; no se deducen capitales universales.",
              "Identify activity and premises conditions, customers, food, equipment and continuity; no universal limits are inferred.",
            ]
          : [
              "Relaciona cada riesgo con actividad, documento y condiciones propuestas. No es una lista obligatoria de pólizas.",
              "Link each risk to the activity, document and proposed terms. This is not a mandatory list of policies.",
            ],
    );
    add(
      "channel",
      [
        "Confirma el canal antes de pedir una propuesta",
        "Confirm the channel before requesting a proposal",
      ],
      [
        "VPI no se presenta como comercializador directo de todos los ramos. Confirma la modalidad disponible y qué necesidades requieren asesoramiento especializado; los capitales necesitan valoración.",
        "VPI does not claim to arrange every insurance class directly. Confirm available products and needs requiring specialist advice; sums insured require valuation.",
      ],
    );
  }
  milestones.sort(
    (a, b) => a.date.localeCompare(b.date) || a.key.localeCompare(b.key),
  );
  return { errors, summary, steps, milestones, risks };
}

import { photographForSlug, withEditorialPhotograph } from './editorial-photography.ts';

export type FaqItem = {
  question: string;
  answer: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imageCredit?: string;
  date: string;
  dateModified?: string;        // ← NUEVO: para mostrar "Actualizado: abril 2026"
  readTime: string;
  category: string;             // ← NUEVO: categoría para filtrado
  metaTitle: string;
  metaDescription: string;
  sections: {
    heading: string;
    content: string[];
    showExcerpt?: boolean;
    source?: { href: string; label: string };
    anchor?: string;
    openingLinks?: { href: string; label: string }[];
    links?: { href: string; label: string }[];
  }[];
  tips: string[];
  faqs?: FaqItem[];             // ← NUEVO: FAQ del artículo
  reviewCount?: number;         // ← NUEVO: total de reseñas en Google (para schema)
  googleReviewsUrl?: string;    // ← NUEVO: enlace directo al perfil de reseñas
  googleWriteReviewUrl?: string; // ← NUEVO: enlace directo para escribir reseña
};

// Categorías disponibles para el blog
export const blogCategories = [
  { id: 'todos', label: 'Todos' },
  { id: 'salud', label: 'Salud' },
  { id: 'autonomos', label: 'Autónomos' },
  { id: 'vida', label: 'Vida' },
  { id: 'familia', label: 'Familia' },
  { id: 'consejos', label: 'Consejos' },
  { id: 'mascotas', label: 'Mascotas' },
  { id: 'legal', label: 'Legal' },
] as const;

const originalBlogPosts: BlogPost[] = [
  {
  "title": "Cómo comparar la relación calidad-precio de un seguro médico",
  "excerpt": "Compara garantías, red, prima y coste por uso antes de elegir. El precio y la aceptación se comprueban para el producto y perfil concretos.",
  "image": "/images/editorial-reviewed/legacy-v1/health-value-2026.webp",
  "imageAlt": "Ilustración: comparación de protección sanitaria y presupuesto.",
  "metaTitle": "Cómo comparar la relación calidad-precio de un seguro médico | VPI",
  "metaDescription": "Compara garantías, red, prima y coste por uso antes de elegir. El precio y la aceptación se comprueban para el producto y perfil concretos.",
  "sections": [
    {
      "heading": "Define primero qué atención necesitas",
      "content": [
        "Una comparación útil empieza por las mismas garantías: consultas y pruebas no equivalen a hospitalización, cirugía o reembolso. Anota médicos y centros importantes, zona, uso previsto y personas a asegurar. No existe un producto que sea el mejor para todos los perfiles."
      ]
    },
    {
      "heading": "Compara el coste completo",
      "content": [
        "Pide prima anual y tabla de copagos vigente del mismo producto. Calcula distintos usos y, si existe un límite, identifica qué actos computan y si es individual. Una prima menor no garantiza menor coste anual ni cobertura suficiente."
      ]
    },
    {
      "heading": "Aceptación, carencias y exclusiones",
      "content": [
        "Responde con exactitud a las preguntas del cuestionario de salud. La decisión puede incluir aceptación, condiciones, exclusiones o rechazo según el producto y el riesgo. No hay un recargo porcentual universal por preexistencias. Revisa las condiciones finales por escrito antes de dar por cubierta una necesidad."
      ]
    },
    {
      "heading": "Comprueba la red y los servicios",
      "content": [
        "Verifica médico, especialidad, centro y modalidad: que un hospital aparezca en una red no significa que estén incluidos todos sus servicios. Comprueba autorizaciones, límites de sesiones, prótesis, hospitalización y carencias. Una etiqueta comercial como «premium» no demuestra por sí sola el alcance."
      ]
    },
    {
      "heading": "Decide con documentos comparables",
      "content": [
        "Guarda propuesta, condiciones, fecha de efecto y reglas de renovación. VPI explica las opciones que puede tramitar mediante sus agentes exclusivos; no es un ranking independiente de todo el mercado. Puedes utilizar el comparador de copagos existente antes de solicitar orientación."
      ]
    }
  ],
  "tips": [
    "Compara garantías equivalentes.",
    "Revisa coste anual y aceptación final."
  ],
  "faqs": [
    {
      "question": "¿Un seguro sin copago cubre cualquier gasto?",
      "answer": "No. La ausencia de copagos no elimina exclusiones, límites ni servicios no cubiertos."
    },
    {
      "question": "¿Hay un precio estándar para una edad?",
      "answer": "No se acredita aquí una tarifa universal. Solicita presupuesto vigente con sus condiciones."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "22 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "mejor-seguro-medico-calidad-precio-espana"
},
  {
  "title": "¿Me puedo fiar de las opiniones para saber si un seguro es mejor?",
  "excerpt": "Las opiniones online, la OCU y los comparadores tienen límites reales que nadie te cuenta porque a todos les interesa que sigas usándolos. Aquí está la verdad sin filtros.",
  "image": "/images/editorial-reviewed/legacy-v1/insurance-reviews.webp",
  "imageAlt": "Ilustración: lectura crítica de opiniones y condiciones de una póliza.",
  "metaTitle": "Cómo interpretar las opiniones sobre seguros | VPI",
  "metaDescription": "Revisa la fecha, la póliza y el caso que describe cada reseña. Contrasta las opiniones y los rankings con las garantías y exclusiones de tu contrato.",
  "sections": [
    {
      "heading": "Qué puede aportar una opinión",
      "content": [
        "Antes de fiarte de una reseña, comprueba cuándo se escribió, a qué póliza se refiere y qué ocurrió. Si alguien cuenta que le denegaron una prueba, busca en tu contrato si requiere autorización y qué límites se aplican."
      ],
      "links": [
        {
          "href": "/blog/donde-consultar-que-incluye-mi-poliza",
          "label": "Revisar las garantías y cláusulas de mi póliza"
        }
      ]
    },
    {
      "heading": "Patrones que conviene contrastar",
      "content": [
        "Las incidencias repetidas pueden servir para formular preguntas sobre autorizaciones, atención o siniestros. No demuestran por sí solas un problema general ni permiten descartar una compañía sin comprobar el contexto y la respuesta. No se presupone que una plataforma contenga solo experiencias verificadas."
      ]
    },
    {
      "heading": "Cómo leer un ranking",
      "content": [
        "Comprueba metodología, fecha, muestra, productos incluidos y posible relación comercial. Un estudio de satisfacción y una comparación de coberturas responden preguntas diferentes. No se atribuye a OCU ni a otra entidad un método que no se haya revisado en ese estudio concreto."
      ]
    },
    {
      "heading": "Usar un comparador sin quedarse en la primera prima",
      "content": [
        "Revisa quién distribuye, qué productos compara y las condiciones del precio. Un presupuesto puede estar sujeto a datos, selección del riesgo y aceptación. Solicita documentos comparables: cobertura, copagos, carencias, red y exclusiones. No todos los comparadores operan igual ni se atribuyen comisiones o conflictos ocultos a todos."
      ]
    },
    {
      "heading": "Qué aporta VPI y cuál es su función",
      "content": [
        "VPI es la marca de una actividad de agentes exclusivos; no es una aseguradora ni un comparador independiente de todo el mercado. La relación de cada mediador figura en la información corporativa. Podemos ayudarte a entender las opciones que tramitamos y sus límites, y acompañarte en la gestión. La decisión de aceptación o indemnización corresponde a la aseguradora según el contrato."
      ]
    }
  ],
  "tips": [
    "Lee metodología, producto y fecha.",
    "Contrasta la opinión con tu propia póliza."
  ],
  "faqs": [
    {
      "question": "¿Una reseña demuestra que mi póliza cubrirá un caso?",
      "answer": "No. La cobertura se comprueba en el contrato y según el hecho ocurrido."
    },
    {
      "question": "¿VPI compara todo el mercado de forma independiente?",
      "answer": "No. VPI actúa mediante los canales de sus agentes exclusivos y explica las opciones que puede tramitar."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "21 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "fiarse-opiniones-para-elegir-seguro"
},
  {
  "title": "Cómo añadir o dar de baja a una persona en tu seguro médico",
  "excerpt": "¿A quién quieres incorporar y desde cuándo? Consulta qué requisitos debe cumplir, cuándo empezaría su cobertura y cómo cambiaría la prima.",
  "image": "/images/editorial-reviewed/legacy-v1/add-people-health-policy.webp",
  "imageAlt": "Ilustración: incorporación de personas a una póliza y coordinación de fechas.",
  "metaTitle": "Añadir o dar de baja a un asegurado en tu póliza médica",
  "metaDescription": "¿A quién quieres incorporar y desde cuándo? Consulta qué requisitos debe cumplir, cuándo empezaría su cobertura y cómo cambiaría la prima.",
  "sections": [
    {
      "heading": "Alta, baja o cambio de asegurado",
      "content": [
        "Con un alta solicitas que otra persona quede cubierta. Con una baja pides que deje de estarlo. Si quieres sustituir a un asegurado, confirma por separado la fecha de salida y la aceptación de quien entra. Cambiar al tomador es otro trámite.",
        "Para un recién nacido, distingue la primera atención tras el parto de su incorporación a la póliza."
      ],
      "showExcerpt": true,
      "links": [
        {
          "href": "/blog/seguros-salud-cubren-recien-nacidos",
          "label": "Comprobar la asistencia y el alta de un recién nacido"
        }
      ]
    },
    {
      "heading": "Quién puede incorporarse",
      "content": [
        "Relación familiar, convivencia, edad y documentación admitida dependen del producto. No se impone aquí un límite universal de veinticinco o veintiséis años para hijos ni una edad común para padres. Describe la composición sin enviar documentos personales por canales no solicitados."
      ]
    },
    {
      "heading": "Qué cambia con el alta",
      "content": [
        "Comprueba fecha de efecto, prima, cuestionario cuando proceda, carencias, exclusiones y servicios. La antigüedad de otra persona en la póliza no elimina automáticamente condiciones para quien entra. No se garantiza un descuento por incorporar una tercera persona."
      ]
    },
    {
      "heading": "Separación, independencia o cambio de tomador",
      "content": [
        "Revisa con la aseguradora quién puede solicitar cada modificación, su efecto, pagos y continuidad de las personas afectadas. No se presume una baja obligatoria por divorcio ni un cambio automático al cumplir años o trabajar. No canceles sin organizar la cobertura alternativa."
      ]
    },
    {
      "heading": "Solicitud y confirmación",
      "content": [
        "Pide lista de documentación, canal de solicitud, aceptación y condiciones finales. Guarda justificante y revisa que cada persona y fecha estén correctamente reflejadas. VPI puede orientarte sobre el producto y la tramitación de su canal."
      ]
    }
  ],
  "tips": [
    "Confirma fecha y condiciones de cada persona.",
    "No presupongas edades o descuentos comunes a todo el mercado."
  ],
  "faqs": [
    {
      "question": "¿Puedo añadir a un familiar de cualquier edad?",
      "answer": "Depende del producto y de la aceptación. Pide confirmación para cada persona."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "19 min",
  "category": "familia",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "incluir-personas-poliza-medica"
},
  {
  "title": "¿Mi seguro médico cubre al recién nacido y cómo solicito su alta?",
  "excerpt": "Tu póliza puede cubrir parte de la atención del bebé desde el nacimiento. Comprueba por separado las consultas de pediatría y la hospitalización. Pide por escrito el plazo de alta y la fecha desde la que el bebé figurará como asegurado.",
  "image": "/images/editorial-reviewed/legacy-v1/newborn-health-cover.webp",
  "imageAlt": "Ilustración: preparación de la cobertura sanitaria de un recién nacido.",
  "metaTitle": "Seguro médico del recién nacido en España | VPI",
  "metaDescription": "¿Qué cubre tu seguro al nacer el bebé? Comprueba la asistencia inicial, cómo solicitar el alta y desde cuándo tendrá cobertura propia.",
  "sections": [
    {
      "heading": "Antes del nacimiento, pide las condiciones por escrito",
      "content": [
        "La asistencia al recién nacido y su alta como asegurado son cuestiones distintas. Pide la cláusula de maternidad y recién nacidos, los requisitos del progenitor asegurado, el plazo para solicitar el alta y los efectos sobre cuestionario, carencias y exclusiones. No hay un plazo universal de quince a treinta días para todas las pólizas."
      ],
      "showExcerpt": true
    },
    {
      "heading": "Atención inicial e incorporación a la póliza",
      "content": [
        "La cobertura inicial puede depender de que el parto esté cubierto, de la modalidad y del servicio concreto. Comprueba quién queda cubierto, durante cuánto tiempo, para qué asistencia y si hace falta autorización. No presupongas que dura hasta el alta de la madre ni que sustituye la incorporación definitiva."
      ]
    },
    {
      "heading": "Un ejemplo público con alcance delimitado",
      "content": [
        "ASISA describe hasta 30 días de pediatría en consulta o a domicilio con cargo a la póliza de la madre. Para cubrir el ingreso del bebé por motivos médicos, también hasta 30 días, exige haber cubierto el parto o la cesárea. Tras un parto en un hospital público, indica que el bebé debe estar ya asegurado para que ASISA cubra el ingreso. Confirma la cláusula de tu póliza."
      ],
      "source": {
        "href": "https://www.asisa.es/preguntas-frecuentes/seguros-asisa/asisa-salud/coberturas/tengo-una-poliza-privada-de-salud-y-estoy-embarazada",
        "label": "ASISA · Embarazo y atención al recién nacido"
      }
    },
    {
      "heading": "Hospitalización y parto en la sanidad pública",
      "content": [
        "Ante un ingreso neonatal, confirma con la aseguradora y el centro la garantía, los límites y la documentación, sin retrasar atención urgente. Un parto público no permite deducir automáticamente que haya o no cobertura privada. Tampoco se promete aceptación de cualquier condición detectada al nacer ni cobertura de por vida."
      ]
    },
    {
      "heading": "Cómo preparar el alta",
      "content": [
        "Antes del parto: anota contacto y documentos exigidos. Tras el nacimiento: comunica la solicitud por el canal indicado, guarda justificante y pide fecha de efecto, prima y condiciones finales por escrito. Revisa pediatría, hospitalización, cuadro médico y cualquier autorización necesaria.",
        "¿Qué pregunto si mi bebé sigue ingresado?",
        "«¿Qué trámite inicio antes de salir del hospital? ¿El plazo cuenta desde el nacimiento o desde el alta hospitalaria? ¿Hay una fecha límite adicional desde el nacimiento?»"
      ]
    }
  ],
  "tips": [
    "Comprueba el plazo de tu producto antes del parto.",
    "Guarda solicitud y confirmación de alta."
  ],
  "faqs": [
    {
      "question": "¿El alta está garantizada si aviso pronto?",
      "answer": "Depende de los requisitos y condiciones de la póliza. Pide confirmación escrita del régimen aplicable."
    },
    {
      "question": "¿La UCI neonatal está siempre cubierta?",
      "answer": "No puede afirmarse con carácter universal. Revisa garantía, límites y autorizaciones de la modalidad."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "20 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "seguros-salud-cubren-recien-nacidos"
},
  {
  "title": "Dónde consultar qué incluye tu póliza: documentos y comprobaciones",
  "excerpt": "Localiza tu contrato, cruza coberturas y exclusiones y conoce los límites de los registros oficiales de seguros.",
  "image": "/images/editorial-reviewed/legacy-v1/policy-cover-details.webp",
  "imageAlt": "Ilustración: revisión de la documentación y las condiciones del seguro.",
  "metaTitle": "Dónde consultar qué incluye tu póliza: documentos y comprobaciones | VPI",
  "metaDescription": "Localiza tu contrato, cruza coberturas y exclusiones y conoce los límites de los registros oficiales de seguros.",
  "sections": [
    {
      "heading": "Empieza por la póliza que está en vigor",
      "content": [
        "Busca número de póliza, aseguradora, tomador, personas o bienes asegurados y fechas de efecto y vencimiento. Un recibo permite identificar un cobro, pero no sustituye al contrato ni demuestra por sí solo todas las garantías vigentes. Comprueba también suplementos y cambios posteriores.",
        "Puedes solicitar copia a la aseguradora o al mediador de tu póliza, o descargarla del área de cliente si está disponible. Antes de enviar documentos, verifica el canal y comparte únicamente lo necesario; no publiques datos de salud, cuentas bancarias o identificaciones."
      ]
    },
    {
      "heading": "Lee juntos los documentos del contrato",
      "content": [
        "Las condiciones particulares concretan el riesgo y las garantías contratadas; las generales describen su funcionamiento y las especiales pueden desarrollar determinadas coberturas. No existe una regla útil que permita ignorar todo lo demás porque un documento se titule «particulares».",
        "La Ley de Contrato de Seguro exige claridad y regula las cláusulas limitativas de derechos, su presentación y aceptación. Si dos textos parecen incompatibles, identifica versión, suplemento y cláusula concreta y pide una explicación escrita. La publicidad o un resumen comercial tampoco sustituyen todas las condiciones."
      ]
    },
    {
      "heading": "Haz una ficha por garantía",
      "content": [
        "Anota hecho cubierto, capital o servicio, personas beneficiarias, ámbito territorial, franquicia o copago, sublímites, exclusiones, carencias y autorizaciones. Distingue que una prestación figure en el índice de que tu modalidad la incluya.",
        "Ejemplo hipotético: un documento general describe daños por agua y otro excluye un origen concreto del daño. Ver solo el encabezado «agua» no permite anticipar una indemnización. La causa, las condiciones contratadas y la valoración del siniestro son decisivas."
      ]
    },
    {
      "heading": "Qué puedes averiguar en los registros oficiales",
      "content": [
        "El FIVA del Consorcio ayuda a perjudicados y víctimas de accidentes de tráfico a identificar la aseguradora del vehículo implicado mediante el procedimiento y documentación exigidos. No es un buscador general de tus pólizas ni permite leer todas sus coberturas.",
        "El certificado del Ministerio de Justicia sobre seguros de cobertura de fallecimiento sirve para conocer determinados contratos en los que figuraba una persona fallecida. Está sujeto a su trámite, plazos y documentación y no equivale a consultar cualquier seguro de una persona viva ni a una aceptación del derecho al cobro."
      ]
    },
    {
      "heading": "Beneficiarios, renovación y preguntas útiles",
      "content": [
        "En vida, cambiar beneficiarios exige respetar el contrato y la Ley de Contrato de Seguro; una designación irrevocable limita la revocación. Comprueba si hay beneficiario bancario y qué capital quedaría para otros beneficiarios antes de modificarlo.",
        "Para revisar una renovación, compara prima, condiciones y comunicaciones recibidas, sin atribuir cualquier incremento automáticamente al IPC o a la edad. Pregunta: «¿Qué cláusula se aplica? ¿Qué suplemento está vigente? ¿Qué importe y destinatario corresponden a esta garantía?». VPI puede ayudarte a ordenar esa revisión dentro de su ámbito de actuación."
      ]
    }
  ],
  "tips": [
    "Guarda póliza, suplementos y comunicaciones de renovación juntos.",
    "Pide una respuesta escrita sobre la cláusula concreta.",
    "No confundas un registro informativo con la cobertura completa."
  ],
  "faqs": [
    {
      "question": "¿Las condiciones particulares siempre prevalecen?",
      "answer": "Hay que interpretar el contrato completo y la normativa aplicable. No puede resolverse cualquier contradicción por el título del documento."
    },
    {
      "question": "¿El FIVA permite encontrar todos mis seguros?",
      "answer": "No. Su finalidad es informar sobre la aseguradora de vehículos a perjudicados por accidentes de tráfico, con los requisitos del procedimiento."
    },
    {
      "question": "¿Puedo cambiar cualquier beneficiario?",
      "answer": "Depende de la designación y del contrato. Revisa especialmente beneficiarios irrevocables y garantías vinculadas a préstamos."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "3 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "donde-consultar-que-incluye-mi-poliza"
},
  {
  "title": "Seguro de asistencia médica en viaje: qué cubre y qué comprobar",
  "excerpt": "Distingue TSE, asistencia en viaje y salud internacional. Revisa urgencias, traslados, exclusiones y cómo comunicar un incidente.",
  "image": "/images/editorial-reviewed/legacy-v1/health-travel-assistance.webp",
  "imageAlt": "Ilustración: equipaje, territorio y alcance de la asistencia sanitaria en viaje.",
  "metaTitle": "Seguro de asistencia médica en viaje: qué cubre y qué comprobar | VPI",
  "metaDescription": "Distingue TSE, asistencia en viaje y salud internacional. Revisa urgencias, traslados, exclusiones y cómo comunicar un incidente.",
  "sections": [
    {
      "heading": "Tres protecciones que no significan lo mismo",
      "content": [
        "Un seguro médico nacional presta los servicios que indique su póliza en una red y territorio determinados. Puede incorporar asistencia en viaje limitada. Un seguro de viaje organiza garantías para un desplazamiento; una póliza internacional de larga duración responde a otra necesidad. No se intercambian solo porque todas mencionen atención médica.",
        "Define destino, duración, motivo del viaje y actividades antes de comparar. Comprueba desde dónde puede contratarse y si el viaje ya iniciado, una estancia prolongada o trabajar en destino requieren una modalidad diferente. No hay un precio diario ni un capital recomendado universal acreditado en esta guía."
      ],
      "openingLinks": [
        {
          "href": "#asistencia",
          "label": "Necesito asistencia durante el viaje"
        },
        {
          "href": "#comparar",
          "label": "Quiero comparar coberturas"
        }
      ]
    },
    {
      "heading": "La Tarjeta Sanitaria Europea tiene alcance y límites",
      "content": [
        "Si reúnes sus requisitos, la TSE permite acceder a asistencia pública médicamente necesaria durante una estancia temporal en los países comprendidos en su régimen, en las condiciones del sistema del destino. Su ámbito no acaba simplemente en la Unión Europea: incluye también países del EEE, Suiza y Reino Unido conforme a las reglas aplicables; pueden existir restricciones según la situación del titular.",
        "No garantiza que todo sea gratuito, ni cubre por sí misma asistencia privada, repatriación o un viaje cuyo propósito sea recibir tratamiento. Consulta su ámbito concreto antes de salir; no la presentes como una póliza privada ni descartes su utilidad solo porque un destino esté fuera de la UE."
      ]
    },
    {
      "heading": "Compara prestaciones por separado",
      "content": [
        "En asistencia médica, revisa urgencia o enfermedad cubierta, capital, sublímites, franquicia, exclusiones, centros y autorizaciones. Un límite alto no elimina restricciones. Para condiciones previas, viajes deportivos, embarazo o actividades profesionales, pide confirmación de las cláusulas aplicables, sin asumir aceptación.",
        "Traslado sanitario, repatriación, regreso anticipado, equipaje y cancelación son garantías distintas. La cancelación puede cubrir únicamente causas enumeradas, con requisitos de contratación y justificantes. Tampoco se presupone que cualquier infección o incidencia esté incluida."
      ],
      "anchor": "comparar",
      "links": [
        {
          "href": "/seguros/viaje",
          "label": "Ver opciones de seguro de viaje temporal"
        }
      ]
    },
    {
      "heading": "Si necesitas asistencia durante el viaje",
      "content": [
        "Ante una urgencia, llama a los servicios de emergencia locales sin retrasar la atención. En cuanto sea posible, busca el teléfono de asistencia de tu aseguradora en la póliza, la tarjeta o la aplicación. Llama a esa central, indica dónde estás y sigue su protocolo para elegir centro y confirmar si necesitas autorización.",
        "Guarda informes, facturas, comprobantes de pago y comunicaciones. Comprueba si existe pago directo o debes adelantar importes y solicitar reembolso. El seguro puede exigir centros o autorizaciones para determinadas prestaciones, sin que eso justifique retrasar una emergencia."
      ],
      "anchor": "asistencia"
    },
    {
      "heading": "Antes de pagar",
      "content": [
        "Pide condiciones, documento de información del producto y presupuesto para las mismas fechas y actividades. Pregunta qué ocurre al ampliar el viaje y qué prestaciones de otras pólizas ya tienes, para no sumar límites como si fueran una única cobertura.",
        "Si solicitas un visado de corta duración Schengen, revisa los requisitos de ese procedimiento y del consulado competente. No se trasladan automáticamente a toda entrada en Europa ni a una residencia. VPI puede ayudarte a distinguir la finalidad y estudiar las opciones que tramita."
      ]
    }
  ],
  "tips": [
    "Comprueba territorio y duración exactos.",
    "Guarda el teléfono de asistencia y la póliza sin conexión.",
    "Distingue asistencia en viaje, reembolso y salud internacional."
  ],
  "faqs": [
    {
      "question": "¿Sirve la TSE fuera de la UE?",
      "answer": "Su régimen alcanza también determinados países fuera de la UE. Comprueba destino y requisitos del titular en la fuente oficial; no sustituye todas las garantías de un seguro de viaje."
    },
    {
      "question": "¿La cancelación está siempre incluida?",
      "answer": "No. Revisa si se contrata y qué causas, fechas y documentación admite."
    },
    {
      "question": "¿Puedo contratar una vez iniciado el viaje?",
      "answer": "Solo si el producto y el canal lo permiten. No se presupone una carencia universal ni cobertura retroactiva."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "3 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "seguro-medico-asistencia-en-viaje-que-cubre"
},
  {
  "title": "Seguro de vida riesgo: garantías y preguntas antes de contratar",
  "excerpt": "Separa fallecimiento, incapacidad y ahorro. Revisa capital, beneficiarios, exclusiones y un presupuesto vigente para tu perfil.",
  "image": "/images/editorial-reviewed/legacy-v1/term-life-insurance.webp",
  "imageAlt": "Ilustración: protección económica del hogar mediante un seguro de vida riesgo.",
  "metaTitle": "Seguro de vida riesgo: garantías y preguntas antes de contratar | VPI",
  "metaDescription": "Separa fallecimiento, incapacidad y ahorro. Revisa capital, beneficiarios, exclusiones y un presupuesto vigente para tu perfil.",
  "sections": [
    {
      "heading": "Lo que cubre, lo que no cubre y cuándo contratarlo",
      "content": [
        "El seguro de vida riesgo es uno de los productos más contratados en España y, al mismo tiempo, uno de los menos comprendidos. La mayoría sabe que \"cubre si me pasa algo\", pero pocos han leído su póliza con atención.",
        "Este artículo explica qué es, cómo funciona y —igual de importante— qué no cubre, para que tu decisión sea consciente y no un salto al vacío.",
        "Un seguro de vida riesgo paga la prestación pactada cuando ocurre el hecho cubierto durante la vigencia, bajo sus condiciones y exclusiones. No presupongas que cualquier incapacidad está incluida."
      ]
    },
    {
      "heading": "Garantía principal y opcionales",
      "content": [
        "La prestación por fallecimiento responde a las causas y exclusiones pactadas. Incapacidad, enfermedades graves y capital adicional por accidente requieren comprobar si están contratados, su definición y límites. No forman parte automáticamente de toda póliza de vida. El capital se determina por necesidades y recursos, no por un múltiplo salarial obligatorio."
      ]
    },
    {
      "heading": "Cuestionario y exclusiones",
      "content": [
        "Responde con exactitud al cuestionario que presenta la aseguradora y pide aclaración de preguntas ambiguas. La Ley de Contrato de Seguro, artículo 10, regula la declaración del riesgo; no convierte cualquier omisión en una denegación automática. El artículo 93 regula el suicidio con su regla y posibles pactos. Comprueba las exclusiones y el alcance concreto antes de contratar."
      ]
    },
    {
      "heading": "Presupuesto individual",
      "content": [
        "No se publican tarifas de2026 sin producto, vigencia y fuente. Solicita prima, capital, garantías, plazo, renovación y aceptación para tu perfil. No hay un multiplicador universal por fumar ni una edad de entrada o permanencia común a todos los seguros."
      ]
    },
    {
      "heading": "¿Cuándo tiene sentido para ti?",
      "content": [
        "Tiene sentido si tienes hijos menores, hipoteca activa, deudas avaladas por terceros o si eres el principal motor económico de tu casa. Por el contrario, puede ser innecesario si tus hijos ya son mayores de edad y tu patrimonio está consolidado.",
        "Consulta con un agente de seguros antes de renovar automáticamente el seguro del banco; comparar prima, capital, garantías y exclusiones puede ayudarte a decidir con mejor información."
      ]
    }
  ],
  "tips": [
    "Comprueba garantías, capital y beneficiarios.",
    "Separa fallecimiento e incapacidad.",
    "Evita duplicar deuda y recursos."
  ],
  "faqs": [
    {
      "question": "¿Vida riesgo y ahorro persiguen lo mismo?",
      "answer": "No. Comprueba si buscas protección por un hecho o acumulación de ahorro, y qué riesgos asumes."
    },
    {
      "question": "¿La incapacidad está siempre cubierta?",
      "answer": "Solo si existe una garantía aplicable, con sus definiciones y condiciones."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "20 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "seguro-de-vida-riesgo-que-es"
},
  {
  "title": "Tipos de seguros de vida según lo que quieras proteger",
  "excerpt": "¿Quieres proteger a tu familia, cubrir una hipoteca o ahorrar? Decide quién necesitaría el dinero, cuánto y durante cuánto tiempo.",
  "image": "/images/editorial-reviewed/legacy-v1/life-insurance-types.webp",
  "imageAlt": "Ilustración: distintas finalidades de los seguros de vida: protección y ahorro.",
  "metaTitle": "Tipos de seguros de vida | Familia, hipoteca y ahorro",
  "metaDescription": "¿Quieres proteger a tu familia, cubrir una hipoteca o ahorrar? Decide quién necesitaría el dinero, cuánto y durante cuánto tiempo.",
  "sections": [
    {
      "heading": "Si tu familia depende de tus ingresos",
      "content": [
        "Calcula qué gastos seguirían pendientes si fallecieras. Resta los ingresos y ahorros disponibles para cubrirlos. Si también te preocupa una incapacidad, comprueba qué supuestos contempla esa garantía por separado."
      ],
      "showExcerpt": true,
      "links": [
        {
          "href": "/blog/calcular-capital-seguro-vida",
          "label": "Calcular el capital que necesitaría mi familia"
        }
      ]
    },
    {
      "heading": "Los seguros de vida de riesgo: protección cuando algo va mal",
      "content": [
        "El seguro temporal cubre el periodo pactado. En vida entera, la duración y la prestación se revisan en el contrato. Incapacidad y dependencia responden a definiciones y garantías propias, con condiciones de admisión, límites y exclusiones. No se asigna una modalidad por cumplir una edad ni se promete un pago sin verificar el hecho cubierto."
      ]
    },
    {
      "heading": "Seguro vinculado al préstamo",
      "content": [
        "Comprueba capital, beneficiarios, prima anual o única y condiciones del préstamo. No hay un porcentaje acreditado que demuestre que todos los seguros bancarios sean más caros. La Ley 5/2019, artículo 17.3, exige aceptar alternativas equivalentes en los supuestos de su ámbito: revisa finalidad y régimen temporal antes de decidir qué ocurre con una bonificación. Una prima única no produce por sí sola derecho automático a un extorno determinado."
      ],
      "links": [
        {
          "href": "/blog/cambiar-seguro-vida-banco-hipoteca",
          "label": "Comparar el seguro de vida de mi hipoteca con otra oferta"
        }
      ]
    },
    {
      "heading": "Ahorro y previsión: requisitos propios",
      "content": [
        "PIAS, PPA, SIALP y seguros vinculados a inversiones no son equivalentes. Revisa garantía, riesgo de pérdida, costes, liquidez y requisitos fiscales del producto. No se atribuye exención, mayor seguridad o rentabilidad a toda una categoría sin comprobar su documentación y circunstancias."
      ],
      "links": [
        {
          "href": "/blog/seguro-ahorro-jubilacion-madrid",
          "label": "Revisar garantías, costes y rescate del seguro de ahorro"
        }
      ]
    },
    {
      "heading": "Qué datos pedir en un presupuesto",
      "content": [
        "Pide capital por garantía, beneficiarios, duración, prima, evolución contractual, exclusiones y aceptación. Las tarifas deben tener producto y vigencia; no se utiliza aquí una tabla genérica de precios como oferta disponible."
      ]
    }
  ],
  "tips": [
    "Comprueba garantías, capital y beneficiarios.",
    "Separa fallecimiento e incapacidad.",
    "Evita duplicar deuda y recursos."
  ],
  "faqs": [
    {
      "question": "¿Debo cancelar el seguro anterior antes de pedir otro?",
      "answer": "No te precipites. Comprueba la aceptación, efecto y condiciones de la alternativa y el preaviso contractual."
    },
    {
      "question": "¿Hay un capital estándar por salario?",
      "answer": "No. Calcula necesidades, deudas y recursos aplicables, evitando dobles cómputos."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "18 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "tipos-de-seguros-de-vida"
},
  {
  "title": "Qué puede hacer un agente de seguros y cómo comprobar su función",
  "excerpt": "Diferencia agente exclusivo, agente vinculado y corredor. Identifica qué asesoramiento, gestión y seguimiento puedes esperar.",
  "image": "/images/editorial-reviewed/legacy-v1/insurance-agent-benefits.webp",
  "imageAlt": "Ilustración: mesa de asesoramiento para revisar y comparar condiciones.",
  "metaTitle": "Qué puede hacer un agente de seguros y cómo comprobar su función | VPI",
  "metaDescription": "Diferencia agente exclusivo, agente vinculado y corredor. Identifica qué asesoramiento, gestión y seguimiento puedes esperar.",
  "sections": [
    {
      "heading": "Empieza por saber quién te atiende",
      "content": [
        "La normativa de distribución distingue agentes y corredores. Un agente actúa mediante su relación de agencia con una aseguradora; existen agentes exclusivos y vinculados con regímenes distintos. El corredor ofrece asesoramiento independiente basado en un análisis objetivo y personalizado en los términos legales. No son denominaciones intercambiables.",
        "Valentín Protección Integral es una marca comercial de mediación, no una aseguradora ni una correduría que compare neutralmente todo el mercado. La web identifica a sus responsables y sus respectivas relaciones como agentes exclusivos con ASISA y SegurCaixa Adeslas. Cada propuesta debe respetar el canal y la relación profesional aplicables."
      ]
    },
    {
      "heading": "Antes de contratar: traducir una necesidad a condiciones",
      "content": [
        "Un mediador puede ayudarte a ordenar riesgos, revisar una póliza existente y explicar qué cobertura propone y qué queda fuera. Pregunta qué entidades o productos puede tramitar, si presta asesoramiento y cómo se remunera su actividad. La normativa exige información previa al cliente; no basta con una promesa genérica de «la mejor oferta».",
        "Pide una comparación sobre necesidades concretas: capital, límites, franquicias, exclusiones, autorizaciones, documentación y fecha de efecto. Una orientación inicial no equivale a aceptación de la aseguradora ni a una interpretación judicial del contrato."
      ]
    },
    {
      "heading": "Después de contratar: gestión dentro de sus facultades",
      "content": [
        "El apoyo puede incluir solicitar documentos, tramitar cambios y dar seguimiento a comunicaciones o siniestros dentro de la cartera y facultades del mediador. No puede prometer que resolverá favorablemente cualquier reclamación ni que representa formalmente al cliente frente a todas las compañías.",
        "Si un asunto requiere defensa jurídica, peritación u otra representación, identifica quién la presta y en qué condiciones. Conserva tus comunicaciones y conoce también el canal de atención al cliente y reclamaciones de la entidad."
      ]
    },
    {
      "heading": "Ejemplo hipotético: dos pólizas de vida",
      "content": [
        "Tener dos seguros de vida no constituye automáticamente una duplicidad inútil: pueden proteger deudas o personas distintas, y sus prestaciones responden a sus condiciones. Revisa capitales y beneficiarios antes de cancelar. En seguros de daños, la concurrencia de coberturas tiene reglas diferentes.",
        "Lo útil de la revisión es detectar necesidades sin cubrir o capitales que has contado dos veces, no eliminar contratos solo porque comparten una palabra en el nombre. Este ejemplo no describe un cliente ni un resultado real de VPI."
      ]
    },
    {
      "heading": "Cómo comprobar la información",
      "content": [
        "Busca identidad y categoría del distribuidor, entidad para la que actúa, número de inscripción y contacto de reclamaciones. Consulta el registro público competente. La inscripción regulatoria no demuestra por sí sola colegiación, años de experiencia o una especialización que no esté documentada.",
        "Puedes pedir a VPI que te explique una propuesta y su ámbito de actuación por WhatsApp o correo. No es necesario entregar información médica en una primera consulta general ni contratar por haber solicitado orientación."
      ]
    }
  ],
  "tips": [
    "Comprueba la categoría y la relación con la aseguradora.",
    "Pide por escrito alcance, límites y remuneración.",
    "No canceles una póliza solo porque otra tenga un nombre parecido."
  ],
  "faqs": [
    {
      "question": "¿Un agente exclusivo es un corredor?",
      "answer": "No. Son categorías reguladas distintas; la independencia propia del corredor no debe atribuirse automáticamente a un agente exclusivo."
    },
    {
      "question": "¿El agente decide si se paga el siniestro?",
      "answer": "La valoración y resolución corresponden a quienes establezcan la póliza y la normativa. El mediador puede acompañar la gestión dentro de sus facultades."
    },
    {
      "question": "¿Dos seguros de vida son siempre redundantes?",
      "answer": "No. Hay que revisar garantías, capitales, deudas y beneficiarios antes de decidir."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "3 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "ventajas-agente-de-seguros"
},
  {
  "title": "Seguro médico privado en Madrid: red, cobertura y continuidad",
  "excerpt": "Revisa qué asistencia necesitas, dónde se presta y cómo comienza la cobertura. Sin tarifas genéricas ni promesas de aceptación.",
  "image": "/images/editorial-reviewed/legacy-v1/private-health-madrid.webp",
  "imageAlt": "Ilustración: organización de la asistencia médica privada en Madrid.",
  "metaTitle": "Seguro médico privado en Madrid: red, cobertura y continuidad | VPI",
  "metaDescription": "Revisa qué asistencia necesitas, dónde se presta y cómo comienza la cobertura. Sin tarifas genéricas ni promesas de aceptación.",
  "sections": [
    {
      "heading": "Qué aporta una póliza privada y qué no demuestra",
      "links": [{"href": "#cuadro-medico", "label": "Quiero comprobar si mi centro de Madrid entra en esta modalidad"}],
      "content": [
        "Puede dar acceso a los servicios privados contratados, dentro de una red o un sistema de reembolso. No sustituye automáticamente derechos sanitarios públicos ni acredita por sí sola requisitos migratorios. Tampoco se promete evitar toda espera: la disponibilidad depende del centro, especialidad y servicio.",
        "Empieza por tres decisiones: si buscas consultas o también hospitalización, qué médicos o centros necesitas y qué gasto fijo y variable puedes asumir. Una modalidad ambulatoria no se convierte en hospitalaria por anunciar acceso a especialistas."
      ]
    },
    {
      "heading": "Comprueba la red en tu zona de Madrid",
      "anchor": "cuadro-medico",
      "content": [
        "Consulta el cuadro de la modalidad concreta, no una lista genérica de la aseguradora. Anota sede, dirección, médico, especialidad y servicios que necesitas. Confirma urgencias y hospitalización por separado y qué prestaciones requieren autorización.",
        "Si tu médico no pertenece a la red, una modalidad de reembolso solo ayuda cuando el servicio es elegible y se cumplen porcentajes, franquicias, sublímites y documentación. No significa devolución de cualquier factura ni libre elección sin condiciones."
      ]
    },
    {
      "heading": "Prima, copagos y presupuesto sostenible",
      "links": [{"href": "/blog/cuanto-cuesta-seguro-salud-madrid#ejemplo-anual", "label": "Ver un ejemplo de coste anual con y sin copagos"}],
      "content": [
        "Pide una oferta vigente y compara coste anual con los mismos servicios. Separa prima, copagos de actos cubiertos y gastos fuera de cobertura. Revisa si un tope es individual y qué conceptos computan; no atribuyas el límite de un producto a todos los seguros.",
        "No hay tarifas universales acreditadas para Madrid, familias o seniors en esta guía. La edad de entrada y permanencia, las prestaciones y el precio dependen del producto; consulta la guía específica para mayores sin dar por garantizada admisión a una edad."
      ]
    },
    {
      "heading": "Aceptación, carencia y exclusión",
      "content": [
        "Responde con exactitud al cuestionario que facilite la aseguradora. La decisión puede incluir aceptación, exclusiones u otras condiciones, o no admisión. Tener una enfermedad previa no permite anticipar una respuesta universal.",
        "Una carencia es un periodo de espera para ciertas prestaciones; una exclusión no desaparece por transcurrir ese tiempo. Solicita aceptación y fecha de efecto antes de cancelar una póliza anterior, y comprueba también las condiciones contractuales de oposición a la prórroga."
      ]
    },
    {
      "heading": "Asistencia ordinaria y trámites son finalidades diferentes",
      "content": [
        "Si buscas asistencia privada con pasaporte o estás preparando un procedimiento migratorio, explica primero la finalidad. La documentación admitida y la modalidad deben confirmarse por canal. No se ofrece automáticamente un producto de residencia a cualquiera que todavía no tenga NIE, ni se presenta cualquier póliza ordinaria como válida para un trámite.",
        "VPI opera mediante las relaciones de agentes exclusivos indicadas en la web. Puede ayudarte a leer propuestas que tramite sin afirmar independencia de todo el mercado, experiencia no documentada o condiciones individuales garantizadas. WhatsApp y correo permiten una consulta sin compromiso."
      ]
    }
  ],
  "tips": [
    "Define consultas y hospitalización por separado.",
    "Confirma sede, profesional y servicio.",
    "No canceles la cobertura anterior antes de la aceptación."
  ],
  "faqs": [
    {
      "question": "¿La póliza privada sustituye la sanidad pública?",
      "answer": "No automáticamente. Los derechos públicos y el contrato privado tienen reglas y finalidades distintas."
    },
    {
      "question": "¿Puedo elegir cualquier hospital de Madrid?",
      "answer": "Solo según la red y modalidad, o las reglas de reembolso aplicables. Confirma sede y servicio."
    },
    {
      "question": "¿Una carencia elimina una exclusión?",
      "answer": "No. Son condiciones diferentes y deben revisarse por separado."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "3 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "seguro-medico-privado-madrid"
},
  {
  "title": "Cómo comparar seguros de salud en Madrid: una ficha por oferta",
  "excerpt": "Compara red, hospitalización, copagos y condiciones de contratación. Sin rankings ni cifras universales para todo el mercado.",
  "image": "/images/editorial-reviewed/legacy-v1/best-health-madrid-2026.webp",
  "imageAlt": "Ilustración: comparación de cobertura y condiciones sanitarias en Madrid.",
  "metaTitle": "Cómo comparar seguros de salud en Madrid: una ficha por oferta | VPI",
  "metaDescription": "Compara red, hospitalización, copagos y condiciones de contratación. Sin rankings ni cifras universales para todo el mercado.",
  "sections": [
    {
      "heading": "Elige criterios antes de comparar compañías",
      "content": [
        "No hay un «mejor seguro» para cualquier persona de Madrid. Construye una ficha para cada oferta con las mismas necesidades y fecha de comparación. No se ordenan aseguradoras por prestigio ni se atribuyen tamaños de red o copagos a todo el mercado.",
        "Anota personas, finalidad, fecha de efecto, asistencia ambulatoria y hospitalización necesaria. Si la finalidad es un procedimiento de extranjería, utiliza sus requisitos y las reglas de canal específicas: no equipares asistencia ordinaria con acreditación administrativa."
      ]
    },
    {
      "heading": "Primera columna: acceso concreto",
      "content": [
        "Para cada oferta confirma médicos, sedes y servicios; la presencia de una marca hospitalaria no acredita todos sus centros. Pregunta por urgencias, pruebas, autorización y condiciones de ingreso. Las citas o diagnósticos no tienen un plazo universal garantizado.",
        "En telemedicina revisa profesionales, horario, prestaciones y cuándo se necesita atención presencial. No se presupone que todas las pólizas incluyan videoconsultas, recetas o segunda opinión, ni que una novedad comercial se aplique a tu modalidad."
      ]
    },
    {
      "heading": "Segunda columna: condiciones económicas",
      "content": [
        "Escribe prima anual, forma de pago, promoción y condiciones posteriores. Añade copagos de actos cubiertos, topes aplicables y costes fuera de cobertura por separado. «Sin copago» no significa que se pague cualquier servicio que solicites.",
        "Ejemplo hipotético de comparación, sin tarifas: dos planes pueden tener la misma prima y distinta hospitalización o red. No son equivalentes por coincidir el precio. Usa el comparador de copagos solo después de comprobar el alcance."
      ]
    },
    {
      "heading": "Tercera columna: aceptación y continuidad",
      "content": [
        "Comprueba cuestionario, aceptación escrita, exclusiones, carencias y fecha de efecto. No se publican rangos de espera universales ni se promete admisión por tener NIE, una determinada edad o una póliza anterior.",
        "Antes de cambiar, coordina vencimiento y preaviso de la póliza actual. Obtener una propuesta no significa tener ya una nueva cobertura, ni elimina automáticamente condiciones o carencias."
      ]
    },
    {
      "heading": "Qué preguntar a VPI",
      "content": [
        "Pide que se marque incluido, excluido o pendiente de confirmar en cada fila y se identifique el documento del que sale la respuesta. Esta ficha sirve para una consulta comercial concreta sin convertirla en ranking.",
        "VPI no es una correduría independiente: sus responsables actúan bajo las relaciones de agentes exclusivos declaradas con sus respectivas aseguradoras. La propuesta debe respetar ese ámbito y sus normas de canal. No se garantizan tarifas, aceptación o resultado de un trámite individual."
      ]
    }
  ],
  "tips": [
    "Usa una ficha con los mismos criterios para cada oferta.",
    "Marca lo no confirmado antes de comparar precios.",
    "Comprueba aceptación y fechas antes de cambiar."
  ],
  "faqs": [
    {
      "question": "¿Existe una aseguradora mejor para todos en Madrid?",
      "answer": "No se acredita un ranking universal. Decide con necesidades y condiciones equivalentes."
    },
    {
      "question": "¿Un seguro sin copago paga cualquier consulta?",
      "answer": "No. Debe ser una prestación cubierta y cumplir las reglas de red, autorización y exclusiones."
    },
    {
      "question": "¿Tener un seguro anterior elimina las carencias?",
      "answer": "Solo si se admite y confirma en las condiciones aplicables. No se presupone continuidad automática."
    }
  ],
  "date": "2026-04-13",
  "dateModified": "2026-12-14",
  "readTime": "2 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "mejor-seguro-salud-madrid-2026"
},
  {
  "title": "Guía para elegir seguro de salud en España",
  "excerpt": "Ordena red médica, hospitalización, copagos y reembolso antes de comparar presupuestos y condiciones.",
  "image": "/images/editorial-reviewed/legacy-v1/health-guide-spain-2026.webp",
  "imageAlt": "Ilustración: guía documental para organizar la cobertura sanitaria en España.",
  "metaTitle": "Guía para elegir seguro de salud en España | VPI",
  "metaDescription": "Ordena red médica, hospitalización, copagos y reembolso antes de comparar presupuestos y condiciones.",
  "sections": [
    {
      "heading": "Empieza por la asistencia que necesitas",
      "content": [
        "Define consultas, pruebas y hospitalización por separado. Anota médicos y centros importantes, territorio y fecha de efecto. Una modalidad ambulatoria no incluye automáticamente ingresos o cirugía."
      ]
    },
    {
      "heading": "Copago y coste anual",
      "content": [
        "Compara prima anual y copagos de actos cubiertos con prestaciones equivalentes. «Sin copago» no paga servicios excluidos. La frecuencia prevista, los límites y los importes de cada acto determinan el resultado, no tener hijos o pertenecer a un grupo de edad por sí solo."
      ]
    },
    {
      "heading": "Telemedicina: comprueba el servicio concreto",
      "content": [
        "Revisa profesionales, horarios, videoconsulta, recetas y segunda opinión cuando se incluyan. No se presupone que todas las pólizas ofrezcan lo mismo ni que una consulta remota sustituya toda valoración presencial."
      ]
    },
    {
      "heading": "Cuadro médico y reembolso",
      "content": [
        "En cuadro médico se utilizan profesionales y centros concertados según la modalidad. En reembolso se comprueba si el servicio y profesional son elegibles, porcentaje, franquicia, sublímites y documentos. No es devolución de cualquier factura."
      ]
    },
    {
      "heading": "Hospitalización: la cobertura que marca la diferencia",
      "content": [
        "No todos los seguros de salud incluyen hospitalización. Hay modalidades más ambulatorias (consultas, pruebas, urgencias) y otras completas que cubren intervenciones quirúrgicas e ingresos.",
        "Si tu prioridad es una protección más completa, asegúrate de que la hospitalización está incluida. Es la diferencia más importante entre una modalidad básica y una completa.",
        "Revisa también las condiciones: habitación individual, acompañante, tipo de centro. Estos detalles pueden cambiar mucho la experiencia real."
      ]
    },
    {
      "heading": "Presupuesto y forma de pago",
      "content": [
        "Solicita un presupuesto vigente para las personas y condiciones concretas. Distingue prima, periodicidad del pago, promociones y condiciones posteriores. No se presentan rangos sin tarifas acreditadas."
      ]
    },
    {
      "heading": "Antes de contratar",
      "content": [
        "Confirma aceptación, carencias, exclusiones, fecha de efecto y continuidad antes de cancelar una póliza anterior. Compara propuestas disponibles con el mismo alcance y pide que se identifique el documento que respalda cada garantía. VPI puede orientar dentro de las relaciones de agentes exclusivos que declara."
      ]
    }
  ],
  "tips": [
    "Comprueba red y hospitalización.",
    "Compara prima anual y coste por uso.",
    "Pide aceptación y fecha de efecto."
  ],
  "date": "2026-02-15",
  "readTime": "2 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "guia-seguro-salud-espana-2026"
},
  {
  "title": "Seguro de vida y protección familiar: ejemplos y criterios para decidir",
  "excerpt": "Ejemplos hipotéticos para identificar deudas, ingresos y personas dependientes, sin confundir fallecimiento e incapacidad.",
  "image": "/images/editorial-reviewed/legacy-v1/family-life-insurance.webp",
  "imageAlt": "Ilustración: necesidades económicas y protección de un hogar familiar.",
  "metaTitle": "Seguro de vida y protección familiar: ejemplos y criterios para decidir | VPI",
  "metaDescription": "Ejemplos hipotéticos para identificar deudas, ingresos y personas dependientes, sin confundir fallecimiento e incapacidad.",
  "sections": [
    {
      "heading": "¿Para qué sirve realmente un seguro de vida?",
      "content": [
        "Un seguro de vida no es un producto abstracto. Es una herramienta concreta para proteger la estabilidad económica de tu familia si tú no puedes seguir generando ingresos.",
        "Puede cubrir el fallecimiento, la incapacidad permanente o situaciones de invalidez, dependiendo de la modalidad elegida.",
        "La pregunta no es \"¿necesito un seguro de vida?\" sino \"¿qué pasaría con mi familia económicamente si mañana no estoy?\"."
      ]
    },
    {
      "heading": "Ejemplo hipotético: una hipoteca y pérdida de ingresos",
      "content": [
        "Ejemplo ilustrativo, no historia de un cliente de VPI. Una familia con 180.000 € de hipoteca revisa qué ocurriría ante fallecimiento y ante incapacidad. Son dos escenarios distintos: la segunda situación solo generará la prestación privada si encaja en una garantía contratada y aceptada. El importe y beneficiario se verifican en la póliza."
      ]
    },
    {
      "heading": "Ejemplo hipotético: una familia que vive de alquiler",
      "content": [
        "Una persona sostiene buena parte del presupuesto de un hogar sin hipoteca. La necesidad depende del déficit mensual que quedaría, los años de apoyo deseados, educación, otros gastos y recursos disponibles. No existe un múltiplo de ingresos que sirva para todas las familias."
      ]
    },
    {
      "heading": "Cómo calcular una brecha de protección",
      "content": [
        "Suma déficit mensual × doce × años, deudas que se desea cancelar y necesidades extraordinarias. Resta ahorros líquidos destinados a este fin y seguros aplicables. Si cancelas una deuda, no vuelvas a incluir sus cuotas en el déficit futuro. El capital reservado al banco no está disponible otra vez para otros beneficiarios."
      ]
    },
    {
      "heading": "Vida y accidentes: revisa el hecho cubierto",
      "content": [
        "El seguro de accidentes responde a los hechos y garantías pactados por accidente. El de vida riesgo puede cubrir fallecimiento y, si se contrata, determinadas incapacidades u otras garantías. No significa cobertura sin exclusiones. Comprueba causa, definición, capital, beneficiarios y vigencia."
      ]
    },
    {
      "heading": "Cuándo revisar el seguro",
      "content": [
        "Revisa la protección al asumir deudas, tener personas dependientes, cambiar de empleo o modificar beneficiarios. La prima, edad de entrada y aceptación dependen del producto y del riesgo. Una propuesta debe explicar límites y exclusiones antes de que decidas."
      ]
    }
  ],
  "tips": [
    "Comprueba garantías, capital y beneficiarios.",
    "Separa fallecimiento e incapacidad.",
    "Evita duplicar deuda y recursos."
  ],
  "date": "2026-01-28",
  "readTime": "7 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "seguro-vida-esencial-familia"
},
  {
  "title": "Seguro para mascotas: responsabilidad civil y asistencia veterinaria",
  "excerpt": "Distingue obligaciones de responsabilidad civil y cobertura veterinaria; compara presupuestos reales sin tarifas ni ahorro garantizado.",
  "image": "/images/editorial-reviewed/legacy-v1/pet-insurance-worth-it.webp",
  "imageAlt": "Ilustración: cuidados veterinarios y responsabilidad en seguros de mascotas.",
  "metaTitle": "Seguro para mascotas: responsabilidad civil y asistencia veterinaria",
  "metaDescription": "Distingue obligaciones de responsabilidad civil y cobertura veterinaria; compara presupuestos reales sin tarifas ni ahorro garantizado.",
  "sections": [
    {
      "heading": "¿Por qué ahora se habla tanto de seguros para mascotas?",
      "content": [
        "La responsabilidad civil y la asistencia veterinaria resuelven necesidades distintas. Comprueba la obligación territorial y el régimen aplicable a tu animal, sin tratar una novedad de la Ley 7/2023 como un requisito nuevo idéntico en toda España.",
        "Solicita presupuestos veterinarios cuando proceda y revisa cómo una póliza atendería esos actos: límites, franquicias, exclusiones y condiciones de admisión. No se utiliza una cifra genérica de cirugía como precio acreditado."
      ]
    },
    {
      "heading": "Responsabilidad civil vs. asistencia veterinaria",
      "content": [
        "La RC responde a daños a terceros en los términos del contrato; la necesidad legal depende del régimen aplicable. La asistencia veterinaria ofrece los actos o gastos expresamente incluidos, sin presumir que toda consulta, vacuna o cirugía se cubra.",
        "Algunas modalidades se centran en una necesidad y otras combinan garantías. Compara documentos y precio, sin dar por hecho que más garantías impliquen siempre un resultado económico mejor."
      ]
    },
    {
      "heading": "¿Qué coberturas opcionales existen?",
      "content": [
        "Dependiendo de la modalidad, puedes encontrar coberturas adicionales como:",
        "• Robo o extravío del animal.",
        "• Fallecimiento accidental: indemnización por el valor del animal.",
        "• Gastos de estancia si necesitas hospitalización y nadie puede cuidar de tu mascota.",
        "• Asesoramiento veterinario telefónico 24h.",
        "• Sacrificio necesario por enfermedad o accidente.",
        "No todas estas coberturas son necesarias para todos. Lo importante es valorar cuáles te aportan tranquilidad real."
      ]
    },
    {
      "heading": "Cómo pedir un presupuesto comparable",
      "content": [
        "Indica especie, edad, uso y necesidades y pide una propuesta vigente. Comprueba capital de RC, gastos veterinarios elegibles, límites, franquicias y opcionales. No se acredita que los gatos sean siempre más baratos ni se publican rangos sin tarifa."
      ]
    },
    {
      "heading": "¿Vale la pena o no?",
      "content": [
        "Valora obligación aplicable, gastos que puedes asumir y alcance de la póliza. Una urgencia no garantiza amortizar el seguro; edad avanzada o antecedentes pueden condicionar la aceptación o las exclusiones.",
        "Decide con las condiciones delante. No se atribuye una experiencia real de VPI sin registro, ni se promete un resultado individual."
      ]
    },
    {
      "heading": "5 preguntas antes de contratar",
      "content": [
        "1. ¿Necesito RC obligatoria por mi comunidad autónoma o raza?",
        "2. ¿Cuánto gasto al año en veterinario actualmente?",
        "3. ¿Qué opcionales me aportan valor real y cuáles son prescindibles?",
        "4. ¿Hay límite de edad para contratar o renovar?",
        "5. ¿El seguro cubre preexistencias o solo eventos nuevos?"
      ]
    }
  ],
  "tips": [
    "Comprueba la obligación local aplicable.",
    "Separa RC y asistencia veterinaria.",
    "Revisa aceptación, límites y exclusiones."
  ],
  "date": "2026-03-01",
  "readTime": "2 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "seguros-mascotas-2026-vale-la-pena"
},
  {
  "title": "¿Es obligatorio el seguro de vida con la hipoteca?",
  "excerpt": "Distingue garantía exigida, póliza alternativa y producto combinado. Revisa el artículo 17 y el ámbito temporal antes de cambiar.",
  "image": "/images/editorial-reviewed/legacy-v1/mortgage-life-insurance.webp",
  "imageAlt": "Ilustración: relación entre la vivienda, el préstamo y el seguro de vida.",
  "metaTitle": "¿Es obligatorio el seguro de vida con la hipoteca? | VPI",
  "metaDescription": "Distingue garantía exigida, póliza alternativa y producto combinado. Revisa el artículo 17 y el ámbito temporal antes de cambiar.",
  "sections": [
    {
      "heading": "La Ley de Contratos de Crédito Inmobiliario",
      "content": [
        "La respuesta depende de la oferta vinculante, del contrato hipotecario y de la normativa aplicable: no debe confundirse la posibilidad de exigir una garantía aseguradora con la obligación de contratarla con una entidad concreta.",
        "Antes de cambiar o cancelar una póliza, revisa el capital exigido, la designación del beneficiario, las bonificaciones del préstamo y el plazo de preaviso. La aceptación de una alternativa corresponde a la entidad y debe comprobarse documentalmente.",
        "El artículo 17.3 de la Ley 5/2019 regula, dentro de su ámbito, la aceptación de pólizas alternativas equivalentes en los seguros que el prestamista puede exigir. En esos supuestos establece garantías sobre la aceptación y las condiciones del préstamo. No se debe afirmar que sustituir siempre implica perder una bonificación.",
        "Comprueba si la norma resulta aplicable atendiendo al préstamo y a su régimen temporal, además de si se trata de garantía exigida o producto combinado voluntario. Pide confirmación escrita de equivalencia y tratamiento de la bonificación. Para el análisis económico, utiliza el simulador hipotecario con ambos escenarios, sin dar por hecho cuál aplica."
      ]
    }
  ],
  "tips": [
    "Revisa si el contrato permite una póliza alternativa y qué requisitos debe cumplir.",
    "Compara capital, garantías, duración y prima; no sólo el precio inicial.",
    "Pide confirmación documental antes de cancelar o sustituir una póliza."
  ],
  "date": "2026-04-13",
  "readTime": "2 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "seguro-vida-hipoteca-obligatorio"
},
  {
  "title": "Responsabilidad Civil para Perros en Madrid: Guía de la Ley de Bienestar Animal",
  "excerpt": "Norma local, responsabilidad civil y documentación que conviene comprobar en Madrid.",
  "image": "/images/editorial-reviewed/legacy-v1/dog-liability-madrid-law.webp",
  "imageAlt": "Ilustración: responsabilidad civil y documentación del seguro de un perro.",
  "metaTitle": "Seguro Perros Madrid 2026: Ley Bienestar Animal | VPI",
  "metaDescription": "Norma local, responsabilidad civil y documentación que conviene comprobar en Madrid.",
  "sections": [
    {
      "heading": "Comprueba la norma aplicable y la garantía",
      "content": [
        "En Madrid capital, el artículo 6 de la ordenanza municipal de tenencia y protección de animales exige seguro de responsabilidad civil para perros en sus términos. Para otro municipio, revisa sus reglas y la normativa autonómica y estatal vigente. No se afirma que una reforma de 2026 haya creado una obligación universal para todos los perros de España.",
        "Comprueba animal y personas responsables cubiertas, capital, franquicia, territorio, exclusiones y vigencia. Una cobertura de RC en hogar puede ser relevante, pero no se presume que cumple sin leerla. La asistencia veterinaria es una garantía distinta."
      ]
    }
  ],
  "tips": [
    "El seguro de RC debe cubrir como mínimo los daños a terceros.",
    "Revisa si el seguro de hogar ya incluye a tu mascota.",
    "Lleva siempre el recibo del seguro en formato digital."
  ],
  "date": "2026-04-13",
  "readTime": "6 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "seguro-perros-madrid-ley-bienestar-2026"
},
  {
  "title": "Asesoramiento y comparador online: cómo combinar la información",
  "excerpt": "Comprueba qué compara un portal, quién te asesora y qué condiciones respaldan el precio. No todos los canales tienen el mismo alcance.",
  "image": "/images/editorial-reviewed/legacy-v1/advisor-vs-comparison-site.webp",
  "imageAlt": "Ilustración: comparación de una oferta digital y revisión de sus condiciones.",
  "metaTitle": "Asesoramiento y comparador online: cómo combinar la información | VPI",
  "metaDescription": "Comprueba qué compara un portal, quién te asesora y qué condiciones respaldan el precio. No todos los canales tienen el mismo alcance.",
  "sections": [
    {
      "heading": "Para qué sirve una primera comparación",
      "content": [
        "Un comparador puede ayudar a localizar ofertas y ordenar características. Su utilidad depende de los productos incluidos, los datos solicitados y el servicio que presta. No se afirma que cualquier canal online carezca de asesoramiento ni que cualquier atención personal sea independiente."
      ]
    },
    {
      "heading": "Comprueba el alcance del distribuidor",
      "content": [
        "Identifica entidad, categoría regulatoria, relación con aseguradoras, remuneración e información previa. VPI opera mediante las relaciones de agentes exclusivos declaradas, no como correduría independiente de todo el mercado. No son equivalentes «compara varias opciones» y «analiza todo el mercado»."
      ]
    },
    {
      "heading": "La comparación termina en documentos",
      "content": [
        "Contrasta prima anual, garantías, exclusiones, límites, red, aceptación y fechas con el presupuesto y condicionado. Pide que se señale lo no confirmado y no canceles una póliza anterior por una cifra de pantalla. Una consulta sirve para aclarar; no obliga a contratar ni garantiza aceptación o indemnización."
      ]
    }
  ],
  "tips": [
    "Identifica quién compara y qué productos incluye.",
    "Pide las condiciones que respaldan el precio."
  ],
  "date": "2026-04-13",
  "readTime": "2 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "asesor-seguros-vs-portal-online"
},
  {
  "title": "Seguros en Boadilla del Monte: cómo revisar tu protección",
  "excerpt": "Comprobaciones locales para salud, hogar, vida y actividad profesional, sin prometer precios ni coberturas universales.",
  "image": "/images/editorial-reviewed/legacy-v1/insurance-boadilla.webp",
  "imageAlt": "Ilustración: protección de vivienda y familia en un entorno urbano.",
  "metaTitle": "Seguros en Boadilla del Monte: cómo revisar tu protección | VPI",
  "metaDescription": "Comprobaciones locales para salud, hogar, vida y actividad profesional, sin prometer precios ni coberturas universales.",
  "sections": [
    {
      "heading": "Empieza por el riesgo, no por el municipio",
      "content": [
        "Una vivienda habitual, una segunda residencia, una familia con hipoteca y una persona autónoma tienen necesidades diferentes. Lista tus pólizas y fechas y define qué protege cada una antes de pedir cambios. VPI estudia los ramos que tramita mediante las relaciones profesionales declaradas en la web; no es una aseguradora ni un comparador independiente de todo el mercado."
      ]
    },
    {
      "heading": "Salud: comprueba centro y servicio",
      "content": [
        "Busca médicos, direcciones y especialidades en el cuadro vigente de la modalidad. Revisa consultas, urgencias, pruebas y hospitalización por separado: que aparezca un grupo hospitalario no prueba que cada sede o servicio esté incluido.",
        "El Hospital Universitario Puerta de Hierro Majadahonda es un centro público de la Comunidad de Madrid. Su cercanía a Boadilla no acredita cobertura privada. Para una red privada, consulta los acuerdos y autorizaciones del producto, sin prometer citas o plazos de diagnóstico."
      ]
    },
    {
      "heading": "Hogar: edificio, bienes y uso",
      "content": [
        "Distingue continente, contenido y responsabilidad civil. Valor de reconstrucción no equivale a precio de compra. Coordina tu póliza con la de la comunidad y declara uso habitual, vacacional o alquiler. Periodos vacíos, mobiliario propio y ciertas extensiones pueden tener requisitos específicos; una garantía para un uso no sirve automáticamente para todos.",
        "Ejemplo hipotético: la comunidad puede cubrir elementos comunes, mientras tus muebles y una responsabilidad individual requieren revisar otras garantías. No sumes capitales sin identificar qué bien y riesgo asegura cada contrato."
      ]
    },
    {
      "heading": "Vida e hipoteca: separa deuda y familia",
      "content": [
        "Comprueba capital, beneficiario y si se cubre fallecimiento o una incapacidad definida en la póliza. El dinero destinado al banco no está disponible otra vez para la familia. Una alternativa fuera del banco no garantiza mejor precio ni protección: revisa equivalencia, bonificación y aceptación antes de cancelar."
      ]
    },
    {
      "heading": "Actividad profesional y siguiente paso",
      "content": [
        "Salud, incapacidad temporal, accidentes, responsabilidad profesional y seguro de convenio atienden riesgos diferentes. Una cobertura voluntaria no certifica cumplimiento de un convenio laboral.",
        "Para una primera revisión indica el ramo y fechas relevantes. Comparte documentos por un canal adecuado cuando sean necesarios, sin publicar datos médicos o de empleados. Puedes solicitar orientación voluntaria por WhatsApp o correo."
      ]
    }
  ],
  "tips": [
    "Comprueba cada sede y servicio.",
    "Coordina hogar con comunidad y uso real.",
    "Separa deuda y recursos familiares."
  ],
  "faqs": [
    {
      "question": "¿Un hospital cercano tiene que aceptar mi póliza?",
      "answer": "No. Verifica centro, especialidad y servicio de tu modalidad; Puerta de Hierro Majadahonda es público."
    },
    {
      "question": "¿Sin copago siempre compensa a una familia?",
      "answer": "No. Compara prima anual, actos previstos y copagos con coberturas equivalentes."
    },
    {
      "question": "¿Cambiar el seguro del banco garantiza ahorro?",
      "answer": "No. Revisa préstamo, equivalencia, bonificaciones y coste total."
    }
  ],
  "date": "2026-04-14",
  "readTime": "2 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "seguros-boadilla-del-monte"
},
  {
  "title": "Seguro de responsabilidad civil para perros en Madrid: qué comprobar",
  "excerpt": "La obligación local, la cobertura de hogar y una póliza específica son cuestiones distintas. Revisa límites, personas cubiertas y exclusiones.",
  "image": "/images/editorial-reviewed/legacy-v1/mandatory-dog-insurance-madrid.webp",
  "imageAlt": "Ilustración: comprobación de obligaciones y cobertura de responsabilidad de perros.",
  "metaTitle": "Seguro de responsabilidad civil para perros en Madrid: qué comprobar | VPI",
  "metaDescription": "La obligación local, la cobertura de hogar y una póliza específica son cuestiones distintas. Revisa límites, personas cubiertas y exclusiones.",
  "sections": [
    {
      "heading": "La obligación local no empieza con una supuesta reforma de 2026",
      "content": [
        "En Madrid capital, el artículo 6 de la ordenanza municipal exige a los propietarios de perros un seguro de responsabilidad civil en los términos allí previstos. No es una obligación nacida universalmente en toda España en 2026. La Comunidad de Madrid también informa sobre el aseguramiento de perros en su página de consumo.",
        "La Ley 7/2023, artículo 30.3, contempla un seguro de responsabilidad civil con cuantía reglamentaria. Para resolver la obligación concreta hay que revisar el desarrollo vigente y la normativa autonómica y municipal; no se extrapola una ordenanza a toda España. Los perros potencialmente peligrosos tienen además su régimen específico."
      ]
    },
    {
      "heading": "Qué revisar en la responsabilidad civil",
      "content": [
        "Comprueba animal identificado, tomador, asegurados y personas responsables cubiertas; ámbito territorial; capital por siniestro y otros límites; franquicia; exclusiones; vigencia. La defensa jurídica no se presume incluida en cualquier cobertura de RC.",
        "Ejemplo hipotético: si una reclamación cubierta es de 700 € y la garantía tiene una franquicia de 200 €, el contrato determina quién asume cada parte. La indemnización exige un hecho cubierto y la comprobación correspondiente; no es un pago automático."
      ]
    },
    {
      "heading": "¿Sirve el seguro de hogar?",
      "content": [
        "Puede incluir responsabilidad por animales, pero hay que verificarlo. Pide confirmación de que el perro y las personas responsables quedan cubiertos y de que los límites y ámbito sirven para la obligación aplicable. Comprueba exclusiones por uso, tipo de animal o actividad.",
        "Una póliza específica no sustituye sin más toda la protección de hogar. Decide con los dos contratos delante para evitar duplicar una garantía y dejar otra sin cubrir. La asistencia veterinaria es diferente de la responsabilidad por daños a terceros."
      ]
    },
    {
      "heading": "Presupuesto y documentación",
      "content": [
        "No existe una prima universal ni una multa automática acreditada en esta guía. Solicita un presupuesto vigente para tu animal y modalidad. Si una autoridad exige acreditar el seguro, conserva certificado y justificante de pago, y consulta el régimen sancionador aplicable al caso y municipio."
      ]
    },
    {
      "heading": "Antes de contratar",
      "content": [
        "Anota municipio y uso del animal, revisa el seguro actual y pide propuesta con capital, franquicia, exclusiones y fecha de efecto. VPI puede ayudarte a estudiar las opciones que tramita. No se certifica aquí cumplimiento legal automático ni aceptación de un siniestro."
      ]
    }
  ],
  "tips": [
    "Revisa hogar antes de duplicar RC.",
    "Consulta la norma del municipio concreto."
  ],
  "faqs": [
    {
      "question": "¿El seguro de hogar basta por sí solo?",
      "answer": "Solo puede confirmarse revisando la garantía aplicable, el perro, las personas cubiertas y las exigencias territoriales."
    },
    {
      "question": "¿La RC paga consultas veterinarias?",
      "answer": "La responsabilidad civil protege frente a daños a terceros; la asistencia veterinaria requiere su cobertura específica."
    }
  ],
  "date": "2026-04-14",
  "readTime": "20 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "seguro-perro-obligatorio-madrid"
},
  {
  "title": "Cuánto cuesta un seguro de salud en Madrid: cómo comparar presupuestos",
  "excerpt": "Compara prima anual y copagos con ofertas equivalentes. Ejemplos hipotéticos, aceptación y fiscalidad sin promesas de ahorro.",
  "image": "/images/editorial-reviewed/legacy-v1/health-insurance-cost-madrid.webp",
  "imageAlt": "Ilustración: desglose de prima y gastos de un seguro de salud.",
  "metaTitle": "Cuánto cuesta un seguro de salud en Madrid: cómo comparar presupuestos | VPI",
  "metaDescription": "Compara prima anual y copagos con ofertas equivalentes. Ejemplos hipotéticos, aceptación y fiscalidad sin promesas de ahorro.",
  "sections": [
    {
      "heading": "Un rango genérico no es tu presupuesto",
      "links": [{"href": "/blog/seguro-medico-privado-madrid#cuadro-medico", "label": "Comprobar centros y especialidades antes de comparar precios"}],
      "content": [
        "Solicita una oferta vigente para las personas, modalidad, territorio y fechas concretos. Edad de entrada, personas aseguradas, hospitalización, copagos y condiciones de aceptación pueden afectar a la oferta. Lee una campaña junto con su duración y condiciones posteriores. No se publican horquillas como precios reales de Madrid ni una aseguradora universalmente más barata."
      ]
    },
    {
      "heading": "Qué sumar sin contar dos veces",
      "content": [
        "Empieza por la prima anual, aunque se cobre mensualmente. Añade copagos previsibles y otros costes de prestaciones cubiertas que el contrato asigne al asegurado. Separa gastos fuera de cobertura: no desaparecen porque una modalidad se llame «sin copago».",
        "Si existe un límite de copagos, identifica asegurado, periodo y actos que computan. Un límite individual no es un único tope familiar. Una franquicia o un tratamiento dental baremado no equivale a todos los copagos médicos."
      ]
    },
    {
      "heading": "Ejemplo hipotético reproducible",
      "anchor": "ejemplo-anual",
      "content": [
        "Dos ofertas inventadas, con prestaciones supuestamente equivalentes: A cuesta 50 € al mes más 180 € de copagos estimados; B, 70 € al mes sin copagos para los actos comparados. A suma 50 × 12 + 180 = 780 €; B suma 70 × 12 = 840 €. La diferencia estimada es 60 €, no un ahorro garantizado.",
        "Con 240 € de copagos anuales en A, las dos ofertas costarían lo mismo. Es la diferencia entre las primas de todo el año (20 € al mes × 12).",
        "Si A tuviese 300 € de copagos, sumaría 900 € y el orden cambiaría. No son tarifas de VPI ni de una aseguradora. Usa el comparador con tus ofertas, comprobando límites y coberturas antes de elegir por coste."
      ]
    },
    {
      "heading": "Cuestionario, carencias y contratación",
      "content": [
        "Contesta con exactitud el cuestionario facilitado. Puede haber aceptación, exclusiones u otra decisión; no se garantiza contratar con una enfermedad previa ni se presupone que siempre habrá un recargo.",
        "Una carencia retrasa determinadas prestaciones; una exclusión delimita lo que no se cubre. Una exclusión no desaparece simplemente por esperar. Antes de dejar otra póliza, confirma aceptación, fecha de efecto y condiciones por escrito."
      ]
    },
    {
      "heading": "La fiscalidad no hace gratuito el seguro",
      "content": [
        "En estimación directa, el artículo 30.2.5.ª de la Ley del IRPF contempla, con sus requisitos, primas de enfermedad del contribuyente, su cónyuge y sus hijos menores de 25 años que convivan con él: límite de 500 € por persona, o 1.500 € para cada persona con discapacidad. Es gasto deducible, no devolución automática.",
        "El efecto depende de las circunstancias fiscales. Primero elige cobertura sostenible y después comprueba la regla con AEAT o asesoría. Solicita una propuesta actual a VPI; los resultados personales de la herramienta no se incorporan automáticamente a un mensaje."
      ]
    }
  ],
  "tips": [
    "Compara primas anuales y alcance equivalente.",
    "Aplica límites a los actos y personas correctos.",
    "Confirma la alternativa antes de cancelar."
  ],
  "faqs": [
    {
      "question": "¿Sin copago significa ningún gasto adicional?",
      "answer": "Solo evita los copagos de las prestaciones cubiertas a las que se aplique. Exclusiones y otros gastos se revisan aparte."
    },
    {
      "question": "¿Se garantiza contratar con antecedentes médicos?",
      "answer": "No. Responde al cuestionario y espera la decisión y condiciones de la aseguradora."
    },
    {
      "question": "¿Deducir 500 € significa recibir 500 € de Hacienda?",
      "answer": "No. Es un límite de gasto deducible en el supuesto legal, no una devolución fija."
    }
  ],
  "date": "2026-04-14",
  "readTime": "2 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "cuanto-cuesta-seguro-salud-madrid"
},
  {
  "title": "Seguro dental para familias en Madrid: actos, precios y acceso",
  "excerpt": "Compara actos incluidos, tarifas por tratamiento y red dental. Revisa también la asistencia pública bucodental disponible.",
  "image": "/images/editorial-reviewed/legacy-v1/family-dental-madrid.webp",
  "imageAlt": "Ilustración: planificación de cuidados y actos dentales para una familia.",
  "metaTitle": "Seguro dental para familias en Madrid: actos, precios y acceso | VPI",
  "metaDescription": "Compara actos incluidos, tarifas por tratamiento y red dental. Revisa también la asistencia pública bucodental disponible.",
  "sections": [
    {
      "heading": "Identifica la atención necesaria",
      "content": [
        "Revisiones, caries, ortodoncia e implantes son servicios diferentes. Pide al profesional un plan clínico y un presupuesto desglosado cuando corresponda. Esta guía no diagnostica ni decide tratamientos. Una limpieza no amortiza necesariamente cualquier seguro y una red no acredita por sí sola el prestigio o la disponibilidad de todas sus clínicas."
      ]
    },
    {
      "heading": "La asistencia pública no se limita a extracciones",
      "content": [
        "La cartera común del Sistema Nacional de Salud incluye atención bucodental y prestaciones específicas para determinados grupos, además de su desarrollo autonómico. No es correcto afirmar que solo se extraen dientes o que todas las familias deben contratar cobertura privada.",
        "Consulta en tu unidad de salud bucodental del centro de salud de Madrid las prestaciones según edad, necesidades y programa aplicable. La atención pública tampoco equivale a acceso privado a cualquier tratamiento: distingue derechos públicos, indicación clínica y servicios particulares."
      ]
    },
    {
      "heading": "Tres columnas: incluido, baremado y excluido",
      "content": [
        "Solicita la lista vigente de actos incluidos sin cargo adicional, los que tienen un precio a cargo del paciente y los excluidos. Una tarifa acordada no está necesariamente pagada por la prima; un porcentaje publicitario tampoco aclara el coste final.",
        "Revisa número de actos, pruebas, materiales y mantenimiento. En ortodoncia pregunta por estudio, aparatos, ajustes y retenedores. En un implante distingue implante, pilar, corona y tratamientos previos, sin asumir que todos estén incluidos."
      ]
    },
    {
      "heading": "¿Cuánto pagaría en cada visita?",
      "content": [
        "Anota la prima del seguro una sola vez para el periodo que comparas. Después, prepara una fila por visita con la fase del tratamiento, el acto dental previsto, qué incluye la póliza y el importe que pagarías en clínica.",
        "Por ejemplo, si el presupuesto de ortodoncia incluye el estudio, la colocación y los ajustes, pide el calendario de pagos. Marca qué actos ya están incluidos en cada cuota para no volver a sumarlos. Comprueba por separado los retenedores y el mantenimiento.",
        "Suma prima y tratamientos previstos sin contar dos veces una partida ya incluida. Compara el mismo plan clínico. No se publican descuentos universales ni tarifas históricas como actuales.",
        "Comprueba clínica, profesional, citas, carencias si existen y qué ocurre si cambias de clínica o cancelas durante un tratamiento. La financiación dental puede ser otro contrato: separa coste del seguro, tratamiento y financiación."
      ]
    },
    {
      "heading": "Salud y dental no son equivalentes",
      "content": [
        "Un seguro médico puede incorporar servicios dentales o un complemento; hay que leer los actos y la red aplicables. Una póliza dental sola no proporciona cobertura médica general ni hospitalización.",
        "VPI puede ayudarte a revisar una modalidad que tramita. Pregunta: «¿Qué pagaré por fase? ¿Qué está incluido en la prima? ¿Qué tarifa se aplica?». Las decisiones clínicas corresponden al profesional sanitario."
      ]
    }
  ],
  "tips": [
    "Separa actos incluidos, a cargo del paciente y excluidos.",
    "Consulta las prestaciones públicas aplicables.",
    "Compara el mismo plan de tratamiento."
  ],
  "faqs": [
    {
      "question": "¿Los menores tienen cobertura dental total?",
      "answer": "No se presupone. Revisa actos, número de servicios, tratamientos y condiciones por persona."
    },
    {
      "question": "¿Siempre se incluye una limpieza anual?",
      "answer": "Depende del producto y de los requisitos del acto. Pide el listado vigente y la indicación que corresponda."
    },
    {
      "question": "¿Puedo conservar mi dentista?",
      "answer": "Comprueba el profesional y la clínica en la red del producto; no basta con que trabajen con otra póliza de la misma compañía."
    }
  ],
  "date": "2026-04-14",
  "readTime": "2 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "seguro-dental-familias-madrid"
},
  {
  "title": "Seguro de salud para autónomos en Madrid",
  "excerpt": "¿Buscas atención médica o proteger tus ingresos si no puedes trabajar? El seguro de salud y la indemnización por baja cubren necesidades distintas.",
  "image": "/images/editorial-reviewed/legacy-v1/self-employed-health-madrid.webp",
  "imageAlt": "Ilustración: organización de la cobertura médica para una persona autónoma.",
  "metaTitle": "Seguro de salud para autónomos en Madrid | VPI",
  "metaDescription": "¿Buscas atención médica o proteger tus ingresos si no puedes trabajar? El seguro de salud y la indemnización por baja cubren necesidades distintas.",
  "sections": [
    {
      "heading": "Comprueba dónde podrías recibir atención",
      "content": [
        "Elige un centro y una especialidad que usarías en Madrid. Confirma que están en el cuadro médico de la modalidad que te ofrecen. Revisa copagos, carencias y autorizaciones. Si necesitas ingresos durante una baja, consulta las condiciones de la cobertura por incapacidad temporal."
      ],
      "showExcerpt": true,
      "links": [
        {
          "href": "/blog/proteger-ingresos-autonomo-incapacidad-temporal",
          "label": "Calcular qué ingresos me faltarían durante una baja"
        }
      ]
    },
    {
      "heading": "Qué revisar con tu asesor fiscal si tributas en estimación directa",
      "content": [
        "En el marco de la estimación directa, el artículo 30.2.5.ª.a) de la Ley del IRPF puede contemplar como gasto deducible las primas de enfermedad pagadas por el contribuyente para su propia cobertura, la de su cónyuge y la de sus hijos menores de 25 años que convivan con él. El límite es de 500 € por persona y de 1.500 € por persona con discapacidad cuando corresponda, sujeto a requisitos y circunstancias. No es una devolución automática ni una reducción euro por euro del impuesto a pagar.",
        "Un ejemplo ayuda a entender el mecanismo: si una prima elegible anual es de 420 €, el gasto deducible no puede superar lo efectivamente pagado; si es de 700 €, el límite legal puede restringir la cantidad considerada bajo esta regla. El efecto fiscal final depende de la situación del contribuyente y no se puede convertir en una cifra universal de ahorro o devolución.",
        "La documentación, quién paga la prima y la forma de registrar el gasto deben comprobarse con la AEAT o con un asesor fiscal. VPI puede ayudarte a entender la documentación del seguro, pero no aplica la regla, no presenta la declaración y no presta asesoramiento fiscal individual."
      ],
      "source": {
        "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a30",
        "label": "Ley del IRPF, artículo 30.2.5.ª a)"
      }
    },
    {
      "heading": "Incapacidad temporal y continuidad",
      "content": [
        "Una indemnización por incapacidad temporal, si se contrata, requiere revisar hecho cubierto, definición, baremo o días indemnizables, franquicia, carencia, límites y exclusiones. No se promete una cantidad diaria por cualquier baja.",
        "Si cambias de aseguradora, solicita por escrito qué antigüedad puede reconocerse, para qué garantías y bajo qué requisitos. No se garantiza eliminar carencias ni aceptar preexistencias. Mantén continuidad hasta confirmar efecto y aceptación de la nueva cobertura."
      ]
    },
    {
      "heading": "Compara presupuesto y renovación",
      "content": [
        "La prima depende del producto, perfil y condiciones de aceptación. Compara coste anual, copagos y garantías equivalentes, no solo el primer recibo o una campaña. Revisa cómo se comunica la renovación y las modificaciones del contrato; no se promete estabilidad de prima a largo plazo.",
        "La modalidad de reembolso también exige revisar servicios elegibles, porcentajes, sublímites, territorio y documentación. La fiscalidad no hace gratuito el seguro; se estudia después de comprobar cobertura e idoneidad."
      ]
    },
    {
      "heading": "Qué pedir antes de decidir",
      "content": [
        "Pide un presupuesto con la prima anual, la red de centros y los gastos por uso. En VPI podemos explicarte las condiciones de los seguros que tramitamos. Consulta el efecto fiscal en tu caso con tu asesor."
      ]
    }
  ],
  "tips": [
    "Separa asistencia médica e indemnización por baja.",
    "Comprueba continuidad antes de cambiar.",
    "Revisa fiscalidad con tu asesor."
  ],
  "faqs": [
    {
      "question": "¿Puedo deducir la misma prima que otra persona?",
      "answer": "La aplicación depende de quién paga, la cobertura y la regla fiscal; no se duplica automáticamente un mismo gasto."
    },
    {
      "question": "¿Puedo mantener la póliza al cerrar la actividad?",
      "answer": "Confirma con la aseguradora si la modalidad puede mantenerse o requiere otra contratación, su aceptación y sus condiciones. La fiscalidad se revisa aparte."
    }
  ],
  "date": "2026-04-14",
  "readTime": "24 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "mejor-seguro-salud-autonomos-madrid"
},
  {
  "title": "Seguro de vida vinculado a la hipoteca en Boadilla: qué revisar",
  "excerpt": "Una guía para revisar capital, garantías, renovación y condiciones cuando el seguro de vida está vinculado a una hipoteca.",
  "image": "/images/editorial-reviewed/legacy-v1/mortgage-life-boadilla.webp",
  "imageAlt": "Ilustración: comparación del seguro de vida y la protección de una vivienda hipotecada.",
  "metaTitle": "Seguro de vida e hipoteca en Boadilla · Qué revisar",
  "metaDescription": "Qué revisar en un seguro de vida vinculado a una hipoteca: capital, garantías, renovación y condiciones de sustitución.",
  "sections": [
    {
      "heading": "Capital decreciente y protección familiar",
      "content": [
        "El seguro de vida vinculado a una hipoteca puede cubrir el fallecimiento por cualquier causa y, si se contrata, una invalidez permanente y absoluta; en el producto ASISA Vida Capital Decreciente estas garantías y sus límites dependen de la póliza. Su finalidad es adaptar el capital asegurado a la deuda pendiente, pero el contrato hipotecario y la póliza deben revisarse por separado.",
        "No hay que asumir que una póliza bancaria o una alternativa externa tiene siempre el mismo precio, capital o alcance. Antes de sustituirla, conviene revisar la oferta vinculante, la designación del beneficiario, las bonificaciones y los requisitos que la entidad acepte por escrito.",
        "Esta guía ayuda a ordenar esas preguntas; no sustituye la revisión de la documentación hipotecaria, las condiciones particulares ni el asesoramiento legal que pueda ser necesario."
      ]
    },
    {
      "heading": "Prima anual y prima única financiada",
      "content": [
        "Las pólizas vinculadas a una hipoteca pueden tener primas niveladas, renovables o de pago único financiado, y cada estructura tiene consecuencias distintas. La prima única financiada añade el coste al préstamo, por lo que conviene revisar sus condiciones y el coste total antes de contratarla.",
        "En algunas modalidades puede elegirse un capital decreciente para seguir la evolución de la deuda; en otras puede mantenerse un capital constante. La diferencia debe comprobarse en las condiciones particulares y no se puede asumir que una estructura sea siempre más adecuada para todas las familias.",
        "VPI puede ayudar a ordenar las garantías, la documentación y el proceso de sustitución, pero la aceptación de una nueva póliza y la gestión del siniestro dependen de la entidad aseguradora y del contrato aplicable."
      ]
    },
    {
      "heading": "Ordena la sustitución antes de cancelar",
      "content": [
        "Comprueba FEIN, escritura, póliza, beneficiarios, aceptación y fecha de efecto de la alternativa antes de cursar una baja. El artículo 22 de la Ley de Contrato de Seguro establece, para la oposición del tomador a la prórroga en su ámbito, al menos un mes antes de la conclusión del periodo en curso: un mes no equivale siempre a treinta días.",
        "Revisa el artículo 17.3 de la Ley 5/2019 y su ámbito temporal para seguros alternativos equivalentes; no se presupone que cualquier sustitución haga perder una bonificación. La forma de designar al acreedor y el destino del exceso dependen del contrato y de los beneficiarios, no necesariamente de los herederos legales."
      ]
    },
    {
      "heading": "Definiciones de incapacidad",
      "content": [
        "Fallecimiento, incapacidad permanente absoluta y otras incapacidades son garantías diferentes. Revisa cuáles puedes contratar, definición, causa, capital y exclusiones. No se promete disponer de incapacidad para cualquier profesión, dobles capitales o ventajas que no estén en la propuesta y póliza."
      ]
    },
    {
      "heading": "Compara los dos escenarios",
      "content": [
        "Utiliza el simulador hipotecario existente para comparar conservación y posible pérdida de bonificación, con tus hipótesis. No decide la validez jurídica ni garantiza ahorro o aceptación. VPI te ayuda a ordenar la documentación por un canal voluntario."
      ]
    }
  ],
  "tips": [
    "Comprueba aceptación antes de cancelar.",
    "Distingue un mes de treinta días.",
    "Lee la designación del beneficiario."
  ],
  "faqs": [
    {
      "question": "¿Siempre pierdo la bonificación al cambiar?",
      "answer": "No se presupone. Debe revisarse la equivalencia, el préstamo y la normativa aplicable."
    }
  ],
  "date": "2026-04-14",
  "readTime": "21 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "seguros-vida-hipoteca-boadilla-madrid"
},
  {
  "title": "Seguro de accidentes de convenio en Madrid: cómo comprobar la obligación",
  "excerpt": "Identifica convenio, personas y capitales exigidos. Distingue seguro de convenio, mutua y responsabilidad civil patronal.",
  "image": "/images/editorial-reviewed/legacy-v1/employer-accident-insurance-madrid.webp",
  "imageAlt": "Ilustración: comprobación del convenio y de las coberturas de accidentes laborales.",
  "metaTitle": "Seguro de accidentes de convenio en Madrid: cómo comprobar la obligación | VPI",
  "metaDescription": "Identifica convenio, personas y capitales exigidos. Distingue seguro de convenio, mutua y responsabilidad civil patronal.",
  "sections": [
    {
      "heading": "La obligación se busca en el convenio aplicable",
      "content": [
        "No existe un capital único ni una póliza obligatoria idéntica para todas las empresas de Madrid. Identifica actividad, ámbito funcional y territorial, personas afectadas y convenio aplicable. Consulta su publicación oficial, modificaciones y vigencia; un código de actividad por sí solo no resuelve todas las dudas de encuadramiento.",
        "El Estatuto de los Trabajadores regula la fuerza vinculante de los convenios y su registro y publicación. REGCON, BOE y, cuando corresponda, BOCM permiten localizar textos. Si el ámbito plantea dudas, coordina la identificación con tu asesoría laboral antes de solicitar una póliza."
      ],
      "openingLinks": [
        {
          "href": "#ficha-convenio",
          "label": "Revisar el seguro de convenio de mi empresa"
        }
      ]
    },
    {
      "heading": "Convierte la cláusula en una ficha de contratación",
      "content": [
        "Transcribe el artículo y registra cada contingencia: fallecimiento, grado de incapacidad definido, accidente laboral, no laboral o enfermedad cuando proceda. Anota capital por supuesto, personas incluidas, periodo, exclusiones o exigencias y cómo se actualizan las obligaciones. No sustituyas esos datos por una cifra supuestamente habitual.",
        "Completa una fila por contingencia. Convenio y artículo ___ · Vigencia ___ · Supuesto cubierto ___ · Grupo profesional y número de personas ___ · Capital exigido ___ · Capital asegurado ___ · Diferencia por revisar ___.",
        "Ejemplo hipotético, no capital de un convenio real: si una obligación identificada exigiese 50.000 € para un supuesto y una póliza solo ofreciese 30.000 €, quedarían 20.000 € de diferencia para revisar. Tener un certificado no elimina esa diferencia ni acredita por sí solo cumplimiento."
      ],
      "anchor": "ficha-convenio"
    },
    {
      "heading": "Tres coberturas que no se sustituyen",
      "content": [
        "La protección de Seguridad Social y la gestión de contingencias por una mutua colaboradora tienen su propio régimen. Una prestación adicional pactada en convenio es otra cuestión; debe atenderse según el texto aplicable.",
        "Un seguro de accidentes puede pagar un capital por un hecho cubierto. La responsabilidad civil patronal atiende reclamaciones de responsabilidad en los términos contratados. No son equivalentes: contratar un accidente voluntario no cubre automáticamente RC patronal ni cualquier obligación de convenio."
      ]
    },
    {
      "heading": "Altas, bajas, plantilla y fechas",
      "content": [
        "Comprueba cómo identifica la póliza al colectivo, qué personas incluye y qué comunicaciones exige sobre altas, bajas o cambios de actividad. Una diferencia entre la plantilla real y el colectivo asegurado puede ser relevante. Pregunta si hay límites por persona, acontecimiento o conjunto de asegurados.",
        "Confirma fecha y hora de efecto y aceptación. No prometas regularización retroactiva ni cobertura de un hecho ya ocurrido. Un recibo o certificado acredita la información que contiene, no que todos los requisitos laborales estén satisfechos desde ese momento."
      ]
    },
    {
      "heading": "Qué pedir y qué conservar",
      "content": [
        "Para una primera consulta, indica solo la actividad, el convenio, la provincia, el número de personas por grupo y los capitales que quieres revisar. Evita enviar nombres, documentos de identidad, nóminas o datos médicos.",
        "Pide una correspondencia escrita entre obligación y garantía, capitales, colectivo y fechas. No se publican rangos universales de sanciones, indemnizaciones o primas: las consecuencias dependen del incumplimiento y marco aplicable. VPI puede estudiar una propuesta dentro de sus canales, sin emitir una certificación jurídica automática."
      ]
    }
  ],
  "tips": [
    "Localiza el artículo y sus modificaciones.",
    "Compara cada contingencia y capital por separado.",
    "Confirma colectivo y efecto; no presupongas retroactividad."
  ],
  "faqs": [
    {
      "question": "¿La mutua sustituye al seguro de convenio?",
      "answer": "No se deben confundir sus funciones. Comprueba si el convenio establece prestaciones adicionales y cómo se atienden."
    },
    {
      "question": "¿La RC patronal es lo mismo que accidentes?",
      "answer": "No. La responsabilidad civil y el capital por accidente responden a presupuestos diferentes."
    },
    {
      "question": "¿Un certificado garantiza cumplir el convenio?",
      "answer": "No. Deben coincidir obligación, personas, contingencias, capitales y vigencia, además del resto de requisitos aplicables."
    }
  ],
  "date": "2026-04-14",
  "readTime": "3 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "seguro-accidentes-convenio-madrid"
},
  {
  "title": "Seguro de ahorro para la jubilación en Madrid. Qué comprobar sobre garantías, costes y rescate",
  "excerpt": "¿Qué importe tendrías garantizado al vencimiento y cuánto recuperarías si necesitas el dinero antes? Pide ambas cifras por escrito y comprueba los gastos.",
  "image": "/images/editorial-reviewed/legacy-v1/retirement-savings-madrid.webp",
  "imageAlt": "Ilustración: planificación gradual del ahorro y horizonte de jubilación.",
  "metaTitle": "Seguro de ahorro en Madrid | Garantías, costes y rescate",
  "metaDescription": "¿Qué importe tendrías garantizado al vencimiento y cuánto recuperarías si necesitas el dinero antes? Pide ambas cifras por escrito y comprueba los gastos.",
  "sections": [
    {
      "heading": "Define el objetivo antes de elegir un producto",
      "content": [
        "Planificar la jubilación exige separar ingresos previstos, gastos, horizonte y recursos disponibles. No se garantiza que un seguro de ahorro supere la inflación o a otros productos. Compara riesgos, costes, liquidez y condiciones, además de cualquier proyección."
      ],
      "showExcerpt": true
    },
    {
      "heading": "Riesgo, ahorro y previsión no son equivalentes",
      "content": [
        "Un seguro de vida riesgo y un producto de ahorro persiguen finalidades distintas. PIAS, SIALP, PPA y seguros vinculados a inversiones tienen requisitos y funcionamiento diferentes. El nombre no demuestra que puedas rescatar en cualquier momento ni que esté garantizado todo el capital."
      ]
    },
    {
      "heading": "Cuánto podrías recuperar antes del vencimiento",
      "content": [
        "Comprueba si la póliza permite el rescate y en qué fechas. Si lo permite, solicita los valores previstos para varios años y pregunta qué gastos se han descontado. Compara esas cifras con lo aportado hasta cada fecha.",
        "Identifica quién garantiza cada importe y bajo qué condiciones. Si asumes el riesgo de inversión, puedes tener pérdidas. Una proyección no garantiza un rendimiento."
      ],
      "source": {
        "href": "https://www.boe.es/buscar/act.php?id=BOE-A-1980-22501#anoventaycuatro",
        "label": "Ley de Contrato de Seguro, artículos 94 a 98 sobre rescate y excepciones"
      }
    },
    {
      "heading": "Fiscalidad y beneficiarios",
      "content": [
        "El tratamiento fiscal depende del producto, cumplimiento de requisitos y circunstancias. Una ventaja condicionada no se convierte en exención universal. Comprueba también beneficiarios, documentación, tributación y procedimiento de cobro; no se promete disponibilidad en pocos días ni protección íntegra frente a cualquier escenario."
      ]
    },
    {
      "heading": "Preguntas antes de decidir",
      "content": [
        "¿Qué necesidad cubre? ¿Qué capital está garantizado y cuándo? ¿Quién asume pérdidas? ¿Qué costes y penalizaciones tiene? ¿Cómo se rescata? ¿Qué supuestos usa la proyección? Solicita documentación precontractual y contrasta el análisis fiscal con un asesor. VPI explica únicamente productos que pueda tramitar por su canal."
      ]
    }
  ],
  "tips": [
    "Separa capital garantizado y valor de rescate.",
    "No confundas proyección con promesa."
  ],
  "faqs": [
    {
      "question": "¿Puedo recuperar todo el dinero cuando quiera?",
      "answer": "Depende del producto, plazo, costes y condiciones de rescate. Compruébalos antes de aportar dinero."
    },
    {
      "question": "¿La rentabilidad supera siempre la inflación?",
      "answer": "No. No se acredita una rentabilidad futura ni una ventaja universal frente a otros productos."
    }
  ],
  "date": "2026-04-14",
  "readTime": "23 min",
  "category": "consejos",
  "dateModified": "2026-12-14",
  "slug": "seguro-ahorro-jubilacion-madrid"
},
  {
  "title": "Seguro médico de autónomos en Madrid. Qué gasto puedes deducir en el IRPF",
  "excerpt": "En estimación directa, comprueba qué parte de la prima de enfermedad puedes deducir como gasto. Dos ejemplos con 420 € y 700 € al año.",
  "image": "/images/editorial-reviewed/legacy-v1/self-employed-health-tax.webp",
  "imageAlt": "Ilustración: separación de gasto sanitario y condiciones de deducción fiscal.",
  "metaTitle": "Seguro médico de autónomos e IRPF en Madrid | VPI",
  "metaDescription": "En estimación directa, comprueba qué parte de la prima de enfermedad puedes deducir como gasto. Dos ejemplos con 420 € y 700 € al año.",
  "sections": [
    {
      "heading": "Cómo calcular el gasto deducible de una prima de enfermedad",
      "content": [
        "Supón que tributas en estimación directa y cumples los requisitos para deducir tu propia prima. Con el límite ordinario de 500 € por persona, si pagaste 420 € en el año, el gasto deducible sería de 420 €. Si pagaste 700 €, serían 500 € y quedarían 200 € fuera de este límite.",
        "Este gasto reduce el rendimiento de la actividad. No significa que Hacienda te devuelva 420 € o 500 €. Para una persona con discapacidad, el límite de esta regla asciende a 1.500 €. Comprueba con la AEAT o tu asesoría qué supuesto corresponde al ejercicio que declaras."
      ],
      "source": {
        "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a30",
        "label": "Ley del IRPF, artículo 30.2.5.ª a)"
      }
    },
    {
      "heading": "Cobertura y tratamiento fiscal son decisiones distintas",
      "content": [
        "Si eres autónomo en Madrid, primero conviene elegir una cobertura que encaje con tu uso previsto: médicos, especialistas, pruebas, hospitalización, copagos y carencias según la modalidad.",
        "En el marco de la estimación directa, el artículo 30.2.5.ª.a) de la Ley del IRPF puede contemplar como gasto deducible las primas de enfermedad del contribuyente, su cónyuge y sus hijos menores de 25 años que convivan con él. El límite es de 500 € por persona y de 1.500 € por persona con discapacidad cuando corresponda, sujeto a requisitos y circunstancias.",
        "Ese límite de gasto deducible no es una devolución automática ni una reducción euro por euro del impuesto. La aplicación concreta debe confirmarse con la Agencia Tributaria o con un asesor fiscal."
      ]
    },
    {
      "heading": "¿Qué seguros califican para la deducción?",
      "content": [
        "No todas las primas reciben el mismo tratamiento. Para valorar una prima de enfermedad en el IRPF deben revisarse el método de estimación, quién paga, quién está cubierto y los requisitos establecidos en la normativa fiscal:",
        "• La regla citada se refiere a la cobertura del contribuyente, su cónyuge y sus hijos menores de 25 años que convivan con él, con los límites aplicables. No equivale a incluir automáticamente a cualquier familiar.",
        "• La documentación, la relación contractual y el pago deben comprobarse en cada caso. Si la póliza la paga una empresa o existe otra estructura, el análisis puede ser distinto.",
        "• Debe haber constancia de la relación contractual: Es importante conservar la póliza y las facturas de pago, ya que Hacienda puede requerir documentación acreditativa en caso de inspección tributaria.",
        "• El límite es de 500 € por persona elegible y de 1.500 € por persona con discapacidad cuando corresponda; no es una cantidad que Hacienda devuelva automáticamente."
      ]
    },
    {
      "heading": "Cómo aplicar la deducción en tu declaración del IRPF",
      "content": [
        "No es una operación automática: la forma de declarar el gasto y la documentación exigible deben confirmarse con la AEAT o con un asesor fiscal.",
        "Conserva el contrato, las facturas y los justificantes de pago que puedan acreditar la cobertura y la prima. La fuente oficial y la situación del contribuyente mandan sobre cualquier ejemplo general."
      ]
    },
    {
      "heading": "¿Qué cobertura te conviene como autónomo?",
      "content": [
        "Elige según servicios, red, aceptación y coste anual. Compara prima y copagos con coberturas equivalentes; una edad o frecuencia de uso no demuestra por sí sola cuál es más barato.",
        "Comprueba hospitalización, autorizaciones, exclusiones y carencias. Las necesidades preventivas y los chequeos deben valorarse con profesionales sanitarios; no se prescribe un programa por una edad genérica ni se garantiza evitar una baja."
      ],
      "links": [
        {
          "href": "/blog/mejor-seguro-salud-autonomos-madrid",
          "label": "Cómo elegir cobertura médica si trabajas por cuenta propia en Madrid"
        }
      ]
    },
    {
      "heading": "Conclusión: primero la cobertura, después la fiscalidad",
      "content": [
        "El límite de gasto deducible puede ser relevante en determinados casos, pero no es una devolución automática. El verdadero primer paso es comprobar que la modalidad, la póliza y el cuadro médico encajan con tu uso previsto.",
        "En VPI te ayudamos a revisar el seguro y la documentación disponible. Para saber cómo registrar la prima o aplicar la norma a tu situación, consulta la AEAT o a tu asesor fiscal."
      ]
    }
  ],
  "tips": [
    "La regla de estimación directa tiene requisitos y límites, no una devolución automática.",
    "Guarda póliza, facturas y pagos durante los plazos aplicables; confirma obligaciones con AEAT o asesoría.",
    "No atribuyas a vida o ahorro la regla específica de primas de enfermedad.",
    "Compara la cobertura antes de valorar su efecto fiscal."
  ],
  "faqs": [
    {
      "question": "¿Puedo deducirme el seguro dental si soy autónomo?",
      "answer": "La regla citada se refiere a primas de enfermedad y su aplicación depende de la norma, la modalidad y las circunstancias. No extrapoles automáticamente ese tratamiento a una póliza dental; consulta la AEAT o a un asesor."
    },
    {
      "question": "¿Qué pasa si soy autónomo y mi pareja también lo es? ¿Ambos nos podemos deducir el mismo seguro?",
      "answer": "La aplicación depende de la situación de cada contribuyente, de quién paga la prima y de la regla de estimación directa. Confirma el tratamiento con la AEAT o con un asesor fiscal antes de presentar la declaración."
    },
    {
      "question": "¿Cuándo debo contratar el seguro para poder deducirlo todo el año?",
      "answer": "La cantidad que pueda considerarse depende de la prima efectivamente pagada, el límite y los requisitos aplicables. No calcules una prorrata fiscal sin confirmarla con la AEAT o con un asesor."
    },
    {
      "question": "¿El seguro de salud de mi hijo mayor de 25 que estudia es deducible?",
      "answer": "La regla citada se refiere a hijos menores de 25 años que convivan con el contribuyente. No se amplía por seguir estudiando; confirma el periodo y los pagos a los que se aplica."
    }
  ],
  "date": "2026-04-17",
  "dateModified": "2026-12-14",
  "readTime": "3 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "seguro-medico-autonomos-madrid-deduccion-fiscal"
},
  {
  "title": "Seguro de decesos en Madrid: qué cubre, qué gestiona y por qué importa antes de necesitarlo",
  "excerpt": "El seguro de decesos no es solo para mayores. Cubre los gastos del sepelio, gestiona los trámites y acompaña a la familia. Te explicamos todo sin eufemismos.",
  "image": "/images/editorial-reviewed/legacy-v1/family-funeral-madrid.webp",
  "imageAlt": "Ilustración: preparación documental y acompañamiento familiar ante un fallecimiento.",
  "metaTitle": "Seguro de decesos en Madrid: qué cubre y gestiona",
  "metaDescription": "El seguro de decesos no es solo para mayores. Cubre los gastos del sepelio, gestiona los trámites y acompaña a la familia. Te explicamos todo sin eufemismos.",
  "sections": [
    {
      "heading": "Organizar con tiempo, sin presión",
      "content": [
        "Un seguro de decesos permite organizar el servicio y las gestiones contratadas. También puedes planificar mediante fondos reservados u otras soluciones. La elección depende de tus preferencias, recursos, familia y documentación: no es una obligación moral ni una decisión que deba tomarse por miedo."
      ]
    },
    {
      "heading": "Qué servicio se contrata",
      "content": [
        "Comprueba sepelio, localidad, capital de servicio, tanatorio, inhumación o incineración, traslados y gestiones incluidas. Los servicios adicionales, asistencia en viaje y repatriación no se presumen en todas las modalidades. Pide qué partidas quedan fuera y cómo se actualiza el capital."
      ]
    },
    {
      "heading": "Modalidad de prima y cambios futuros",
      "content": [
        "Natural, nivelada, mixta y única describen estructuras de prima diferentes. «Nivelada» no significa que cualquier recibo permanezca fijo para siempre: revisa actualización del servicio, capital, impuestos y complementos. En prima única comprueba si quedan pagos de complementos y qué cubre exactamente el desembolso."
      ]
    },
    {
      "heading": "Presupuesto y edad",
      "content": [
        "No se acredita aquí una tarifa universal de Madrid ni un capital mínimo suficiente para cualquier servicio. Solicita presupuesto vigente y desglosado para la localidad y modalidad. Tampoco se descarta automáticamente a una persona por haber cumplido ochenta años: edad de entrada, documentación y aceptación dependen del producto."
      ]
    },
    {
      "heading": "Carencias, exclusiones y contratación",
      "content": [
        "Comprueba cuándo empieza cada garantía, carencias, exclusiones, declaración exigida y qué ocurre si se produce un fallecimiento durante un periodo de espera. No se afirma que todas las pólizas tengan seis meses de carencia ni que el asegurador devuelva siempre la prima. La Ley de Contrato de Seguro regula el decesos en su artículo 106 bis."
      ]
    },
    {
      "heading": "Checklist para la familia",
      "content": [
        "Conserva aseguradora y contacto de asistencia, póliza, asegurados, localidad, servicio contratado y capital actualizado. Identifica quién puede comunicar el fallecimiento y qué documentación se pide. VPI puede estudiar la protección disponible y explicar el presupuesto sin garantizar admisión ni todas las prestaciones del mercado."
      ]
    }
  ],
  "tips": [
    "Pide el servicio y precio desglosados.",
    "Comprueba pagos futuros y complementos."
  ],
  "faqs": [
    {
      "question": "¿Incluye siempre repatriación?",
      "answer": "No debe presumirse. Comprueba territorio, requisitos y límites de la garantía contratada."
    },
    {
      "question": "¿La prima nivelada nunca cambia?",
      "answer": "Revisa las reglas de prima y de actualización del servicio y complementos de la póliza."
    }
  ],
  "date": "2026-04-17",
  "dateModified": "2026-12-14",
  "readTime": "20 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "seguro-decesos-familiar-madrid-que-cubre"
},
  {
  "title": "Seguro dental o salud completa: diferencias y cómo comparar",
  "excerpt": "Separa atención dental, asistencia ambulatoria y hospitalización. Compara actos, red y coste total sin garantías universales.",
  "image": "/images/editorial-reviewed/legacy-v1/dental-vs-health-madrid.webp",
  "imageAlt": "Ilustración: diferencias entre cobertura dental y asistencia sanitaria completa.",
  "metaTitle": "Seguro dental o salud completa: diferencias y cómo comparar | VPI",
  "metaDescription": "Separa atención dental, asistencia ambulatoria y hospitalización. Compara actos, red y coste total sin garantías universales.",
  "sections": [
    {
      "heading": "Empieza por la necesidad, no por una jerarquía",
      "content": [
        "Una póliza dental y una de salud no cubren la misma necesidad. No es una «trampa» elegir solo dental si entiendes su alcance y tienes resuelta la asistencia médica por otra vía. Tampoco una póliza llamada completa significa que toda prestación esté cubierta."
      ]
    },
    {
      "heading": "Compara tres alcances",
      "content": [
        "Dental: comprueba actos incluidos, tarifas a cargo del paciente, pruebas y red de clínicas. Una tarifa negociada no significa que el tratamiento esté pagado por la prima.",
        "Salud ambulatoria: puede incluir consultas y pruebas según modalidad, sin presuponer hospitalización. Salud con hospitalización: comprueba ingresos, cirugía, autorizaciones, límites y exclusiones. Los servicios dentales pueden ser una prestación separada o limitada, incluso en un seguro médico amplio."
      ]
    },
    {
      "heading": "De una oferta a una comparación útil",
      "content": [
        "Pon en columnas las prestaciones que necesitas y en filas las dos propuestas. Para cada una apunta incluido, excluido o pendiente de confirmar; añade copagos, carencias, red y coste. No marques «todo incluido» por el nombre del producto.",
        "Ejemplo hipotético: una familia ya tiene asistencia médica pública y quiere presupuestar ortodoncia; otra quiere una red privada con hospitalización. La primera no necesita automáticamente el mismo producto que la segunda. Los tratamientos y la necesidad clínica los determina el profesional sanitario, no este artículo."
      ]
    },
    {
      "heading": "Coste y acceso sin promesas",
      "content": [
        "Suma prima y gastos previsibles cubiertos o baremados, dejando los no cubiertos aparte. Compara un mismo tratamiento dental y prestaciones médicas equivalentes. No se prometen descuentos fijos, ahorro automático, citas en 48 horas ni acceso ilimitado.",
        "Revisa cada persona de la familia. Que se incluya a un menor no acredita cobertura dental total. La edad o tener hijos tampoco demuestra que un seguro sea económicamente mejor: importan el contrato, el uso y la aceptación."
      ]
    },
    {
      "heading": "Antes de añadir o cambiar cobertura",
      "content": [
        "Pregunta si puede incorporarse dental a tu póliza, desde cuándo, con qué actos y condiciones. Diferencia una carencia temporal de una exclusión por preexistencia; el tiempo no elimina automáticamente la segunda.",
        "Conserva la cobertura actual hasta confirmar la alternativa y sus fechas. VPI puede ayudarte a leer propuestas que tramite sin decidir el tratamiento clínico ni garantizar aceptación. Para conocer las prestaciones públicas bucodentales aplicables, consulta el centro de salud."
      ]
    }
  ],
  "tips": [
    "Define qué necesidad queda pendiente.",
    "Compara actos y servicios, no nombres comerciales.",
    "No confundas tarifas dentales con prestaciones pagadas por la prima."
  ],
  "faqs": [
    {
      "question": "¿Salud completa incluye cualquier tratamiento dental?",
      "answer": "No. Comprueba el listado dental, red, tarifas y límites de la modalidad."
    },
    {
      "question": "¿Un seguro dental sustituye a uno médico?",
      "answer": "No. Su ámbito es dental y no proporciona por sí solo atención médica general u hospitalización."
    },
    {
      "question": "¿Es siempre más barato combinar salud y dental?",
      "answer": "No. Compara primas y coste del mismo conjunto de prestaciones, sin asumir un ahorro universal."
    }
  ],
  "date": "2026-04-17",
  "dateModified": "2026-12-14",
  "readTime": "2 min",
  "category": "consejos",
  "googleReviewsUrl": "https://www.google.com/search?q=Valent%C3%ADn+Protecci%C3%B3n+Integral+Rese%C3%B1as&tbm=lcl#lkt=LocalPoiReviews",
  "googleWriteReviewUrl": "https://search.google.com/local/writereview?placeid=ChIJM_JBwmqbQQ0R-9vVnwTsuRA",
  "slug": "seguro-dental-vs-salud-completa-madrid"
},
  {
  "title": "Cómo aplicar protector solar: cantidad, reaplicación y errores",
  "excerpt": "Consejos de fuentes sanitarias públicas para combinar protector solar, ropa y sombra. Sin protección total ni recomendaciones universales de producto.",
  "image": "/images/editorial-reviewed/legacy-v1/sunscreen-guide.webp",
  "imageAlt": "Ilustración: protección solar mediante sombra, ropa y fotoprotector.",
  "metaTitle": "Cómo aplicar protector solar: cantidad, reaplicación y errores | VPI",
  "metaDescription": "Consejos de fuentes sanitarias públicas para combinar protector solar, ropa y sombra. Sin protección total ni recomendaciones universales de producto.",
  "sections": [
    {
      "heading": "El protector es una parte de la protección",
      "content": [
        "La OMS recomienda combinar sombra, ropa adecuada, sombrero y gafas con protección solar; una crema no justifica alargar la exposición. Consulta el índice UV del lugar y organiza actividades para reducir la exposición intensa. El frío o las nubes no garantizan ausencia de radiación.",
        "El FPS describe protección frente a UVB bajo condiciones de ensayo, no horas seguras al sol. Busca también protección UVA y sigue el etiquetado. Ningún protector ofrece protección total ni garantiza evitar toda lesión."
      ]
    },
    {
      "heading": "Cantidad: cara y cuerpo no se miden igual",
      "content": [
        "La AEMPS orienta aproximadamente dos líneas en los dedos para la cara y unos 30 ml para el cuerpo de una persona adulta. No significa dos dedos para cada zona corporal ni una cantidad idéntica para toda edad o superficie expuesta. Extiende de forma abundante y uniforme según instrucciones.",
        "Presta atención a orejas, cuello, hombros, manos y empeines; evita contacto con ojos y usa cada producto según su etiqueta. Aplicar poca cantidad reduce la protección obtenida, sin que aquí se traduzca en un FPS matemático inventado."
      ]
    },
    {
      "heading": "Reaplicar según la exposición",
      "content": [
        "La recomendación de AEMPS es reaplicar al menos cada dos horas y tras bañarse, secarse o sudar. No hay una excepción general que haga suficiente una única aplicación a mediodía en ciudad. Revisa las instrucciones específicas de aplicación antes de exponerte.",
        "Ejemplo práctico: una mañana con paseo, baño y secado requiere revisar la aplicación tras esas actividades, no esperar a una hora fija del reloj. Este ejemplo organiza la rutina; no calcula una dosis clínica ni un periodo de exposición seguro."
      ]
    },
    {
      "heading": "Niños, piel sensible y etiquetas",
      "content": [
        "El NHS aconseja mantener a menores de seis meses fuera del sol directo y extremar protección infantil. No se afirma que cualquier niño deba usar siempre un filtro mineral ni que una familia de ingredientes garantice ausencia de irritación. Ante dudas de edad, medicación o reacción, consulta a farmacia o a un profesional sanitario.",
        "Comprueba caducidad y periodo tras apertura que indique el envase. No presupongas doce meses para todas las fórmulas. Conserva el producto según instrucciones, evitando calor excesivo; no uses un envase deteriorado o dudoso como si su protección estuviese confirmada."
      ]
    },
    {
      "heading": "Una comprobación antes de salir",
      "content": [
        "Revisa índice UV, sombra o ropa disponible, cantidad de producto y forma de reaplicarlo. Lleva el envase para consultar instrucciones en lugar de depender de una regla recordada de forma incompleta. Si una lesión o reacción te preocupa, pide valoración sanitaria.",
        "La información se contrasta con AEMPS, OMS y NHS; no se atribuye revisión por dermatólogos ni experiencia clínica propia de VPI. Una consulta sobre seguro médico puede aclarar la cobertura de dermatología de una modalidad, pero no sustituye la prevención ni garantiza cita o diagnóstico."
      ]
    }
  ],
  "tips": [
    "Combina producto, ropa y sombra.",
    "No conviertas el FPS en horas de exposición segura.",
    "Lee la etiqueta y adapta la rutina a la exposición."
  ],
  "faqs": [
    {
      "question": "¿Dos dedos sirven para cada parte del cuerpo?",
      "answer": "No. La orientación de dos líneas se refiere a la cara; no debe extrapolarse a cada zona corporal."
    },
    {
      "question": "¿En ciudad basta reaplicar a mediodía?",
      "answer": "No hay esa excepción general. Durante la exposición sigue las recomendaciones y reaplica también tras agua, sudor o secado."
    },
    {
      "question": "¿Todo protector dura doce meses abierto?",
      "answer": "No. Comprueba el periodo y conservación indicados en su propio envase."
    }
  ],
  "date": "2026-06-03",
  "dateModified": "2026-12-14",
  "readTime": "3 min",
  "category": "consejos",
  "slug": "como-aplicar-protector-solar-beneficios"
},
];


export const blogPosts: BlogPost[] = originalBlogPosts.map(post =>
  withEditorialPhotograph(post, 'es', photographForSlug(post.slug)),
);

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, count = 2) {
  return blogPosts.filter((post) => post.slug !== currentSlug).slice(0, count);
}

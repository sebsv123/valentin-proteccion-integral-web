import type { ProductSubpage } from './products';

export function spanishProductGuidance(page: ProductSubpage): ProductSubpage {
  if (page.parent === 'mascotas' && page.slug === 'responsabilidad-civil') {
    return {
      ...page,
      metaTitle: 'Responsabilidad civil para perros y gatos en Madrid | VPI',
      metaDescription: 'Revisa los daños a terceros, los límites y las exclusiones del seguro de responsabilidad civil de tu mascota. Comprueba quién queda cubierto.',
      title: 'Responsabilidad civil para perros y gatos',
      summary: 'Si tu mascota causa lesiones a otra persona o daña sus bienes, esta cobertura puede responder por la indemnización que te corresponda pagar, dentro de los límites pactados.',
      heroAlt: 'Perro y gato en un sofá',
      bullets: [
        'Comprueba que la póliza identifica a tu mascota y a las personas que la cuidan.',
        'Revisa la suma asegurada, la franquicia y las exclusiones.',
        'Consulta la fecha de efecto y si ya tienes protección en tu seguro de hogar.',
      ],
      faqs: [
        { q: '¿La responsabilidad civil paga las facturas de mi veterinario?', a: 'La responsabilidad civil se refiere a daños a terceros. Para la atención de tu propia mascota, revisa por separado la asistencia veterinaria y su red de clínicas.' },
        { q: '¿Qué debo comprobar antes de contratar?', a: 'Confirma qué daños cubre el contrato y desde cuándo. Pregunta por los límites por siniestro y si hay algún periodo de carencia o alguna exclusión aplicable a tu caso.' },
      ],
    };
  }
  if (page.parent === 'decesos' && page.slug === 'familias') {
    return {
      ...page,
      metaTitle: 'Seguro de decesos para familias en Madrid | VPI',
      metaDescription: 'Prepara un presupuesto familiar de decesos. Comprueba el capital por persona, el lugar del servicio, los traslados incluidos y la forma de pago.',
      title: 'Seguro de decesos para familias',
      summary: 'Para pedir un presupuesto, empieza por cuántas personas quieres asegurar y en qué localidad se prestaría el servicio para cada una.',
      heroAlt: 'Familia paseando por un camino',
      bullets: [
        'Compara el capital por persona con el coste previsto del servicio en cada localidad.',
        'Pregunta qué gestiones, servicios y traslados incluye la modalidad.',
        'Revisa las fechas de alta, las carencias y las condiciones de pago.',
      ],
      faqs: [
        { q: '¿Se puede adaptar el seguro a mi familia?', a: 'Pregunta quién puede incorporarse y revisa para cada persona la localidad, el capital, los servicios pactados y los límites del traslado si fuera necesario.' },
        { q: '¿Qué diferencia hay entre prima periódica y prima única?', a: 'La prima periódica se paga en recibos sucesivos. La prima única se abona de una vez. Antes de decidir, revisa cómo se actualiza el capital y si podrían exigirse aportaciones adicionales.' },
      ],
    };
  }
  return page;
}

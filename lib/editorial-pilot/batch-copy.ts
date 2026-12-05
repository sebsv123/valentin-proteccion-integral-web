export const batchToolCopy = {
  es: {
    senior: {
      title: 'Ordena tus opciones de cobertura después de los 70',
      intro:
        'Cinco respuestas para preparar una consulta; no decide admisión ni solicita información médica.',
      questions: [
        {
          key: 'age',
          label: 'Tramo de edad',
          options: [
            ['70', '70–74 años'],
            ['75', '75–79 años'],
            ['80', '80 años o más'],
          ],
        },
        {
          key: 'residenceNow',
          label: 'Dónde resides actualmente',
          options: [
            ['outside', 'Fuera de España'],
            ['inside', 'En España'],
          ],
        },
        {
          key: 'reason',
          label: 'Motivo principal',
          options: [
            ['move', 'Preparar residencia o traslado'],
            ['access', 'Organizar asistencia cotidiana'],
            ['renew', 'Revisar continuidad o renovación'],
          ],
        },
        {
          key: 'cover',
          label: 'Cobertura actual',
          options: [
            ['none', 'No tengo cobertura confirmada'],
            ['public', 'Cobertura pública o derecho exportable'],
            ['private', 'Seguro privado'],
          ],
        },
        {
          key: 'change',
          label: 'Tipo de consulta',
          options: [
            ['first', 'Primera contratación'],
            ['switch', 'Valorar un cambio de seguro'],
          ],
        },
      ],
    },
    property: {
      title: 'Prepara la protección de tu vivienda en España',
      intro:
        'Describe el uso del inmueble para obtener una lista de revisión, sin valoración vinculante del riesgo.',
      questions: [
        {
          key: 'type',
          label: 'Tipo de vivienda',
          options: [
            ['flat', 'Piso en un edificio'],
            ['house', 'Casa independiente'],
          ],
        },
        {
          key: 'use',
          label: 'Uso previsto',
          options: [
            ['main', 'Residencia habitual'],
            ['holiday', 'Uso vacacional propio'],
            ['rent', 'Alquiler a terceros'],
          ],
        },
        {
          key: 'occupancy',
          label: 'Ocupación durante el año',
          options: [
            ['regular', 'Presencia habitual'],
            ['seasonal', 'Estancias por temporadas'],
            ['empty', 'Periodos prolongados sin ocupar'],
          ],
        },
        {
          key: 'priority',
          label: 'Prioridad de revisión',
          options: [
            ['water', 'Agua e incendio'],
            ['theft', 'Robo y seguridad'],
            ['liability', 'Responsabilidad civil'],
            ['assistance', 'Asistencia y gestión a distancia'],
          ],
        },
        {
          key: 'mortgage',
          label: 'Financiación hipotecaria',
          options: [
            ['yes', 'Con hipoteca'],
            ['no', 'Sin hipoteca'],
          ],
        },
      ],
    },
  },
  en: {
    senior: {
      title: 'Plan your healthcare options after 70',
      intro:
        'Five answers to prepare an enquiry; this does not assess insurance acceptance or request medical information.',
      questions: [
        {
          key: 'age',
          label: 'Age range',
          options: [
            ['70', '70–74'],
            ['75', '75–79'],
            ['80', '80 or older'],
          ],
        },
        {
          key: 'residenceNow',
          label: 'Where you currently live',
          options: [
            ['outside', 'Outside Spain'],
            ['inside', 'In Spain'],
          ],
        },
        {
          key: 'reason',
          label: 'Main reason for enquiring',
          options: [
            ['move', 'Planning residence or relocation'],
            ['access', 'Arranging everyday healthcare'],
            ['renew', 'Reviewing continuity or renewal'],
          ],
        },
        {
          key: 'cover',
          label: 'Current cover',
          options: [
            ['none', 'No confirmed cover'],
            ['public', 'Public cover or exportable entitlement'],
            ['private', 'Private insurance'],
          ],
        },
        {
          key: 'change',
          label: 'Type of enquiry',
          options: [
            ['first', 'First insurance application'],
            ['switch', 'Considering a change of insurer'],
          ],
        },
      ],
    },
    property: {
      title: 'Plan protection for your property in Spain',
      intro:
        'Describe how the property is used to get a review checklist, without a binding risk assessment.',
      questions: [
        {
          key: 'type',
          label: 'Property type',
          options: [
            ['flat', 'Apartment in a shared building'],
            ['house', 'Detached house'],
          ],
        },
        {
          key: 'use',
          label: 'Intended use',
          options: [
            ['main', 'Main home'],
            ['holiday', 'Personal holiday home'],
            ['rent', 'Let to tenants'],
          ],
        },
        {
          key: 'occupancy',
          label: 'Occupancy during the year',
          options: [
            ['regular', 'Regular presence'],
            ['seasonal', 'Seasonal stays'],
            ['empty', 'Long unoccupied periods'],
          ],
        },
        {
          key: 'priority',
          label: 'Review priority',
          options: [
            ['water', 'Water damage and fire'],
            ['theft', 'Theft and security'],
            ['liability', 'Liability'],
            ['assistance', 'Assistance and remote management'],
          ],
        },
        {
          key: 'mortgage',
          label: 'Mortgage finance',
          options: [
            ['yes', 'With a mortgage'],
            ['no', 'No mortgage'],
          ],
        },
      ],
    },
  },
} as const;

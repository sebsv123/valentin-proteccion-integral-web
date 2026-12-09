import type { EducationProgramme } from '@/lib/editorial-pilot/programmes';
import type { PilotId, PilotLocale } from '@/lib/editorial-pilot/registry';
import { PilotTrackedLink } from './tracked-link';
import styles from './pilot.module.css';
const labels = {
  es: {
    duration: 'Duración',
    practice: 'Prácticas',
    mode: 'Modalidad',
    location: 'Lugar',
    entry: 'Acceso',
    award: 'Diploma o título · según el centro',
    price: 'Precio',
    question: 'Antes de elegir',
  },
  en: {
    duration: 'Duration',
    practice: 'Practical work',
    mode: 'Delivery',
    location: 'Location',
    entry: 'Entry',
    award: 'Award · according to the provider',
    price: 'Price',
    question: 'Before deciding',
  },
};
export function ProgrammeList({
  programmes,
  locale,
  compact = false,
  articleId = 'study',
  checkedAt,
}: {
  programmes: readonly EducationProgramme[];
  locale: PilotLocale;
  compact?: boolean;
  articleId?: PilotId;
  checkedAt?: string;
}) {
  const en = locale === 'en';
  return (
    <div className={styles.programmes}>
      {programmes.map((p) => (
        <details key={p.id} data-programme={p.id}>
          <summary>
            <span lang="es">{p.name}</span>
          </summary>
          <p>{p.skills[locale]}</p>
          <dl>
            {(compact
              ? (['duration', 'practice', 'question'] as const)
              : ([
                  'duration',
                  'practice',
                  'mode',
                  'location',
                  'entry',
                  'award',
                  'price',
                  'question',
                ] as const)
            ).map((key) => (
              <div key={key}>
                <dt>{labels[locale][key]}</dt>
                <dd>{p[key][locale]}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.small}>
            {checkedAt
              ? en
                ? `Specification checked ${new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(checkedAt))} · 2027 intake not confirmed.`
                : `Ficha comprobada el ${new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(checkedAt))} · convocatoria de 2027 no confirmada.`
              : en
                ? 'Specification checked 4 December 2026 · 2027 intake not confirmed.'
                : 'Ficha comprobada el 4 de diciembre de 2026 · convocatoria de 2027 no confirmada.'}
          </p>
          <PilotTrackedLink
            id={articleId}
            locale={locale}
            event={`partner_${p.partner}`}
            sponsored
            href={p.url}
          >
            {en
              ? 'Read the provider’s programme specification'
              : 'Consultar la ficha oficial del centro'}{' '}
            →
          </PilotTrackedLink>
        </details>
      ))}
    </div>
  );
}

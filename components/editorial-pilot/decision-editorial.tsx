import type { PilotLocale } from '@/lib/editorial-pilot/registry';
import styles from './pilot.module.css';
export function ProtectionDiagram({ locale }: { locale: PilotLocale }) {
  const en = locale === 'en';
  return (
    <figure
      className={styles.timeline}
      aria-label={
        en
          ? 'How the protection gap is built'
          : 'Cómo se construye la brecha de protección'
      }
    >
      <h3>
        {en
          ? 'From household needs to a protection gap'
          : 'De las necesidades a la brecha de protección'}
      </h3>
      <ol>
        {(en
          ? [
              ['Income replacement', 'Monthly shortfall × 12 × years'],
              ['One-off needs', 'Debt + education + adaptation costs'],
              [
                'Applicable resources',
                'Assigned cash + unrestricted cover + loan cover up to included debt',
              ],
              [
                'Remaining gap',
                'Maximum of zero and needs minus applicable resources',
              ],
            ]
          : [
              ['Ingresos que faltan', 'Déficit mensual × 12 × años'],
              ['Necesidades puntuales', 'Deuda + educación + adaptación'],
              [
                'Recursos aplicables',
                'Ahorro asignado + capital libre + vinculado hasta la deuda incluida',
              ],
              [
                'Brecha pendiente',
                'Máximo entre cero y necesidades menos recursos aplicables',
              ],
            ]
        ).map(([title, text]) => (
          <li key={title}>
            <strong>{title}</strong>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <figcaption>
        {en
          ? 'Planning method at constant euros, not an insurance quote.'
          : 'Método de planificación a euros constantes, no una oferta de seguro.'}
      </figcaption>
    </figure>
  );
}
export function RenewalTimeline({ locale }: { locale: PilotLocale }) {
  const en = locale === 'en';
  return (
    <section
      className={styles.timeline}
      aria-label={en ? 'Preparation sequence' : 'Secuencia de preparación'}
    >
      <h3>
        {en
          ? 'Four steps without rushing cancellation'
          : 'Cuatro pasos sin precipitar la cancelación'}
      </h3>
      <ol>
        {(en
          ? [
              [
                'Start with the decision',
                'Identify the authorisation, procedure and actual validity.',
              ],
              [
                'Gather evidence',
                'Compare policy, payments and certificate dates for every person.',
              ],
              [
                'Confirm continuity',
                'Obtain accepted replacement terms before changing existing cover.',
              ],
              [
                'File and keep records',
                'Use the competent official window and save filing and coverage evidence.',
              ],
            ]
          : [
              [
                'Empezar por la resolución',
                'Identifica autorización, trámite y vigencia real.',
              ],
              [
                'Reunir documentación',
                'Compara póliza, pagos y certificado de cada persona.',
              ],
              [
                'Confirmar continuidad',
                'Obtén condiciones aceptadas de la alternativa antes de cambiar.',
              ],
              [
                'Presentar y conservar',
                'Usa la ventana oficial competente y guarda justificantes y cobertura.',
              ],
            ]
        ).map(([title, text]) => (
          <li key={title}>
            <strong>{title}</strong>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

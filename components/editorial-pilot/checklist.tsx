'use client';
import { useState } from 'react';
import type { PilotId, PilotLocale } from '@/lib/editorial-pilot/registry';
import { trackPilotEvent } from '@/lib/editorial-pilot/analytics';
import styles from './pilot.module.css';
export function PilotChecklist({
  id,
  locale,
  title,
  items,
  download,
}: {
  id: PilotId;
  locale: PilotLocale;
  title: string;
  items: { title: string; text: string }[];
  download: string;
}) {
  const [checked, setChecked] = useState<number[]>([]);
  return (
    <section id="checklist" className={styles.checklist}>
      <p className={styles.eyebrow}>
        {locale === 'es' ? 'Para utilizar y guardar' : 'Use it, then keep it'}
      </p>
      <h2>{title}</h2>
      <p>
        {locale === 'es'
          ? 'Marca lo que ya has comprobado. Las marcas permanecen solo en esta página mientras la usas.'
          : 'Tick the checks you have completed. Your ticks stay only on this page while you use it.'}
      </p>
      <ul>
        {items.map((item, index) => (
          <li key={item.title}>
            <label>
              <input
                type="checkbox"
                checked={checked.includes(index)}
                onChange={() =>
                  setChecked((current) =>
                    current.includes(index)
                      ? current.filter((n) => n !== index)
                      : [...current, index],
                  )
                }
              />
              <span>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p aria-live="polite">
        {checked.length} / {items.length}{' '}
        {locale === 'es' ? 'comprobaciones marcadas' : 'checks ticked'}
      </p>
      <a
        className={styles.primary}
        href={download}
        download
        onClick={() => trackPilotEvent('checklist_download', id, locale)}
      >
        {locale === 'es'
          ? 'Descargar checklist PDF · gratis, sin registro'
          : 'Download checklist PDF · free, no registration'}
      </a>
    </section>
  );
}

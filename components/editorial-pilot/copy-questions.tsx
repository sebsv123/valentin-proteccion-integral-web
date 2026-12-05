'use client';
import { useState } from 'react';
import type { PilotLocale } from '@/lib/editorial-pilot/registry';
import styles from './pilot.module.css';
export function CopyQuestions({
  title,
  items,
  locale,
}: {
  title: string;
  items: string[];
  locale: PilotLocale;
}) {
  const [status, setStatus] = useState('');
  const en = locale === 'en';
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        items.map((s, i) => `${i + 1}. ${s}`).join('\n'),
      );
      setStatus(en ? 'Questions copied.' : 'Preguntas copiadas.');
    } catch {
      setStatus(
        en
          ? 'Select the questions to copy them manually.'
          : 'Selecciona las preguntas para copiarlas manualmente.',
      );
    }
  }
  return (
    <section className={styles.questionSheet} aria-label={title}>
      <h3>{title}</h3>
      <ol className={styles.steps}>
        {items.map((q) => (
          <li key={q}>{q}</li>
        ))}
      </ol>
      <button type="button" className={styles.textButton} onClick={copy}>
        {en ? 'Copy questions' : 'Copiar preguntas'}
      </button>
      <p role="status" className={styles.small}>
        {status}
      </p>
    </section>
  );
}

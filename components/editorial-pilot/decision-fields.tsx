'use client';
import { useState } from 'react';
import type { RefObject } from 'react';
import type { PilotLocale } from '@/lib/editorial-pilot/registry';
import { printPilotResult } from '@/lib/editorial-pilot/print-result';
import styles from './decision-tools.module.css';
export const decisionMoney = (locale: PilotLocale, cents: number) =>
  new Intl.NumberFormat(locale === 'es' ? 'es-ES' : 'en-GB', {
    style: 'currency',
    currency: 'EUR',
  }).format(cents / 100);
export function DecisionField({
  id,
  label,
  value,
  onChange,
  invalid = false,
  type = 'text',
  integer = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  type?: 'text' | 'date';
  integer?: boolean;
}) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        inputMode={
          type === 'date' ? undefined : integer ? 'numeric' : 'decimal'
        }
        value={value}
        aria-invalid={invalid}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
export function DecisionActions({
  locale,
  target,
}: {
  locale: PilotLocale;
  target: RefObject<HTMLDivElement | null>;
}) {
  const [feedback, setFeedback] = useState('');
  const en = locale === 'en';
  return (
    <>
      <div className={styles.actions}>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(
                target.current?.innerText ?? '',
              );
              setFeedback(en ? 'Results copied.' : 'Resultados copiados.');
            } catch {
              setFeedback(
                en
                  ? 'Select the result to copy manually.'
                  : 'Selecciona el resultado para copiarlo manualmente.',
              );
            }
          }}
        >
          {en ? 'Copy results' : 'Copiar resultados'}
        </button>
        <button type="button" onClick={() => printPilotResult(target.current)}>
          {en ? 'Print results' : 'Imprimir resultados'}
        </button>
      </div>
      <p role="status" className={styles.help}>
        {feedback}
      </p>
    </>
  );
}

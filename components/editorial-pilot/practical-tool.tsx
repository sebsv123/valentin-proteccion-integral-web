'use client';
import { referralPartnerName } from '@/lib/blueprint-referral';
import { ProgrammeList } from './programme-list';
import { printPilotResult } from '@/lib/editorial-pilot/print-result';

import { useRef, useState } from 'react';
import {
  recommend,
  type PilotAnswers,
} from '@/lib/editorial-pilot/recommendations';
import { toolCopy } from '@/lib/editorial-pilot/tool-copy';
import type { PilotLocale } from '@/lib/editorial-pilot/registry';
import { trackPilotEvent } from '@/lib/editorial-pilot/analytics';
import { buildWhatsAppHref } from '@/lib/products';
import {
  ReferralLink,
  useBlueprintPartner,
} from '@/components/extranjeros/blueprint-referral';
import styles from './pilot.module.css';

export function PracticalTool({
  id,
  locale,
}: {
  id: 'insurance' | 'study' | 'senior' | 'property';
  locale: PilotLocale;
}) {
  const [answers, setAnswers] = useState<PilotAnswers>({});
  const [feedback, setFeedback] = useState('');
  const cycle = useRef({ started: false, completed: false });
  const partner = useBlueprintPartner();
  const copy = toolCopy[locale];
  const result = recommend(id, locale, answers);
  function update(key: string, value: string) {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    setFeedback('');
    if (!cycle.current.started && value) {
      trackPilotEvent('tool_start', id, locale);
      cycle.current.started = true;
    }
    if (!cycle.current.completed && recommend(id, locale, next)) {
      trackPilotEvent('tool_complete', id, locale);
      cycle.current.completed = true;
    }
  }
  async function copyResult() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.copyText);
      setFeedback(copy.copied);
    } catch {
      setFeedback(copy.copyFailed);
    }
  }
  function printResult() {
    printPilotResult(document.querySelector('[data-pilot-result]'));
  }
  return (
    <section
      id="orientador"
      className={styles.tool}
      aria-labelledby={`${id}-tool-title`}
    >
      <p className={styles.eyebrow}>
        {locale === 'es' ? 'Un plan que puedes utilizar' : 'A plan you can use'}
      </p>
      <h2 id={`${id}-tool-title`}>{copy[id].title}</h2>
      <p>{copy[id].intro}</p>
      <noscript>
        <p>{copy.noJs}</p>
      </noscript>
      <div className={styles.questions}>
        {copy[id].questions.map((question, index) => (
          <div key={question.key}>
            <label htmlFor={`${id}-${question.key}`}>
              <span aria-hidden="true">0{index + 1}.</span> {question.label}
            </label>
            <select
              id={`${id}-${question.key}`}
              name={question.key}
              value={answers[question.key] ?? ''}
              onChange={(event) => update(question.key, event.target.value)}
            >
              <option value="">{copy.choose}</option>
              {question.options.map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <button
        type="button"
        className={styles.textButton}
        onClick={() => {
          setAnswers({});
          setFeedback('');
          cycle.current = { started: false, completed: false };
        }}
      >
        {copy.reset}
      </button>
      <div
        aria-live="polite"
        aria-atomic="true"
        data-pilot-result
        className={styles.result}
      >
        {result ? (
          <>
            <h3>{copy.result}</h3>
            <h4>{copy.selected}</h4>
            <ul className={styles.selection}>
              {result.selected.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <ol className={styles.steps}>
              {result.steps.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ol>
            {result.searching && (
              <div>
                <h4>{copy.partnerTitle}</h4>
                {result.partners.length ? (
                  result.partners.map((centre) => (
                    <div className={styles.match} key={centre.id}>
                      <strong>{centre.name}</strong>
                      <p>{centre.description[locale]}</p>
                      <a
                        href={centre.url}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        onClick={() =>
                          trackPilotEvent(`partner_${centre.id}`, id, locale)
                        }
                      >
                        {copy.official} · {centre.name}
                      </a>
                    </div>
                  ))
                ) : (
                  <p>{copy.noMatch}</p>
                )}
              </div>
            )}
            {result.programmes.length > 0 && (
              <ProgrammeList
                programmes={result.programmes}
                locale={locale}
                compact
              />
            )}
            <p className={styles.small}>{copy.caveat}</p>
            <div className={styles.actions}>
              <a
                className={styles.primary}
                href={buildWhatsAppHref(
                  result.message + (partner ? ` ${referralPartnerName(partner)}.` : ''),
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackPilotEvent(
                    id === 'study' ? 'contact_training' : 'contact_insurance',
                    id,
                    locale,
                  )
                }
              >
                {id === 'senior'
                  ? locale === 'en'
                    ? 'Discuss my options on WhatsApp'
                    : 'Consultar mis opciones por WhatsApp'
                  : result.searching ? copy.contactStudy : copy.contactInsurance}
              </a>
              <button type="button" onClick={copyResult}>
                {copy.copy}
              </button>
              <button type="button" onClick={printResult}>
                {copy.print}
              </button>
            </div>
            <ReferralLink
              href={
                id === 'property'
                  ? locale === 'es'
                    ? '/contacto'
                    : '/en/contact'
                  : locale === 'es'
                    ? '/extranjeros'
                    : '/en/foreigners'
              }
            >
              {id === 'property'
                ? locale === 'es'
                  ? 'Consultar seguro de hogar'
                  : 'Ask about home insurance'
                : copy.insuranceLink}{' '}
              →
            </ReferralLink>
            {id === 'study' && !result.searching && (
              <p>
                <ReferralLink
                  href={
                    locale === 'es' ? '/start/estudios' : '/en/start/studies'
                  }
                >
                  {copy.studentsLink} →
                </ReferralLink>
              </p>
            )}
          </>
        ) : (
          <p>{copy.empty}</p>
        )}
      </div>
      <p role="status" className={styles.small}>
        {feedback}
      </p>
    </section>
  );
}

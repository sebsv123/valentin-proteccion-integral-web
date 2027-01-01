'use client';

import type { ReactNode } from 'react';
import { ReferralLink } from '@/components/extranjeros/blueprint-referral';
import { trackEvent } from '@/lib/analytics';
import type { PilotLocale } from '@/lib/editorial-pilot/registry';
import styles from './pilot.module.css';

type Props = { locale: PilotLocale } & (
  | { article: 'study' | 'latam'; placement: 'related'; children: ReactNode }
  | { article: 'study'; placement: 'intro' | 'budget' }
  | { article: 'latam'; placement: 'intro' }
);

export function StudyInsuranceLink(props: Props) {
  const { locale, article, placement } = props;
  const en = locale === 'en';
  return (
    <ReferralLink
      className={placement === 'related' ? undefined : styles.studyInsurance}
      href={en ? '/en/visa-health-insurance/student-visa' : '/visados/seguro-medico/estudios'}
      prefetch={false}
      onClick={() => trackEvent('editorial_study_insurance_click', {
        article_id: article, language: locale, placement,
      })}
    >
      {props.placement === 'related' ? props.children : placement === 'budget'
        ? en ? 'Check the insurance dates before you budget' : 'Revisa las fechas del seguro antes de calcular el coste'
        : en ? 'I have my course dates. What insurance do I need for my visa?'
          : 'Ya tengo curso y fechas. ¿Qué seguro necesito para el visado?'}
    </ReferralLink>
  );
}

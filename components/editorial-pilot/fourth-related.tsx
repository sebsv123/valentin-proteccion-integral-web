import { StudyInsuranceLink } from './study-insurance-link';
import { isPilotPublished } from '@/lib/editorial-pilot/release';
import { getPilotArticle } from '@/lib/editorial-pilot/content';
import { ReferralLink } from '@/components/extranjeros/blueprint-referral';
import { pilotPath, type PilotLocale } from '@/lib/editorial-pilot/registry';
import type { FourthId } from '@/lib/editorial-pilot/fourth-models';
export function FourthRelated({
  id,
  locale,
}: {
  id: FourthId;
  locale: PilotLocale;
}) {
  const en = locale === 'en';
  const links: Record<FourthId, [string, string][]> = {
    passport: [
      [
        en ? '/en/foreigners' : '/extranjeros',
        en ? 'Health insurance for foreigners' : 'Seguro para extranjeros',
      ],
      [
        pilotPath('copays', locale),
        en ? 'Compare copayments' : 'Comparar copagos',
      ],
      [
        pilotPath('senior', locale),
        en ? 'Health cover after 70' : 'Salud después de los 70',
      ],
      [
        pilotPath('renewal', locale),
        en ? 'Review cover for renewal' : 'Revisar el seguro al renovar',
      ],
      [
        en ? '/en/insurance/health' : '/seguros/salud',
        en ? 'Private health cover' : 'Asistencia médica privada',
      ],
    ],
    sports: [
      [
        en ? '/en/contact' : '/contacto',
        en
          ? 'Discuss individual or club cover'
          : 'Consultar cobertura individual o de club',
      ],
      [
        en ? '/en/insurance/health' : '/seguros/salud',
        en ? 'Ordinary health insurance' : 'Seguro médico ordinario',
      ],
    ],
    funeral: [
      [
        en
          ? '/en/blog/funeral-insurance-madrid-guide'
          : '/blog/seguro-decesos-familiar-madrid-que-cubre',
        en
          ? 'Understanding funeral insurance'
          : 'Qué cubre un seguro de decesos',
      ],
      [
        pilotPath('life', locale),
        en ? 'Family financial protection' : 'Protección económica familiar',
      ],
    ],
    occupation: [
      [
        pilotPath('property', locale),
        en
          ? 'Protecting your Spanish property'
          : 'Proteger tu vivienda en España',
      ],
      [
        en ? '/en/contact' : '/contacto',
        en ? 'Ask about home cover' : 'Consultar garantías de hogar',
      ],
    ],
    latam: [
      [
        pilotPath('study', locale),
        en ? 'Choose what to study' : 'Elegir qué estudiar',
      ],
      [
        pilotPath('insurance', locale),
        en ? 'Health insurance before moving' : 'Seguro antes de mudarte',
      ],
    ],
  };
  return (
    <>
      {links[id].map(([href, label]) => (
        <ReferralLink key={href} href={href}>
          {label} →
        </ReferralLink>
      ))}
      {id === 'latam' && (
        <StudyInsuranceLink article="latam" placement="related" locale={locale}>
          {en ? 'Study insurance requirements' : 'Requisitos del seguro para estudios'} →
        </StudyInsuranceLink>
      )}
    </>
  );
}

/** Contextual links become visible only after this explicit cohort is approved. */
export function FourthPublishedLinks({
  id,
  locale,
}: {
  id: string;
  locale: PilotLocale;
}) {
  const related: Record<string, FourthId[]> = {
    insurance: ['passport'],
    copays: ['passport'],
    senior: ['passport'],
    renewal: ['passport'],
    property: ['occupation'],
    life: ['funeral'],
    study: ['latam'],
  };
  const list = (related[id] || []).filter(isPilotPublished);
  return (
    <>
      {list.map((article) => (
        <ReferralLink key={article} href={pilotPath(article, locale)}>
          {getPilotArticle(article, locale).title} →
        </ReferralLink>
      ))}
    </>
  );
}

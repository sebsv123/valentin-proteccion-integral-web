import { isPilotPublished } from '@/lib/editorial-pilot/release';
import {
  pilotPath,
  type PilotLocale,
  type PilotId,
} from '@/lib/editorial-pilot/registry';
import pilotContent from '@/lib/editorial-pilot/catalog-content.json';
import batchContent from '@/lib/editorial-pilot/batch-catalog-content.json';
const catalogContent = { ...pilotContent, ...batchContent };
import { ReferralLink } from '@/components/extranjeros/blueprint-referral';
/** Contextual additions only; existing article text and commercial routes are preserved. */
export function EditorialDiscoveryLinks({
  slug,
  locale,
}: {
  slug: string;
  locale: PilotLocale;
}) {
  const match: Record<string, (keyof typeof catalogContent)[]> = {
    'guia-seguro-salud-espana-2026': ['insurance', 'senior', 'corporate'],
    'health-insurance-guide-spain-2026': ['insurance', 'senior', 'corporate'],
    'moving-usa-spain-documents-insurance': ['insurance', 'study', 'property'],
  };
  const ids = (match[slug] ?? []).filter(isPilotPublished);
  if (!ids.length) return null;
  return (
    <nav
      aria-label={
        locale === 'en'
          ? 'Related practical guides'
          : 'Guías prácticas relacionadas'
      }
      className="container-shell my-8"
    >
      <p className="kicker">
        {locale === 'en'
          ? 'Put the advice into practice'
          : 'Lleva la información a la práctica'}
      </p>
      <ul className="mt-3 space-y-3">
        {ids.map((id) => (
          <li key={id}>
            <ReferralLink
              href={pilotPath(id, locale)}
              className="text-[var(--blue-deep)] underline"
            >
              {catalogContent[id][locale].title} →
            </ReferralLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

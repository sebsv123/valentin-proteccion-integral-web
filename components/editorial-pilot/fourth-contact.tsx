'use client';
import { EmailContact } from '@/components/email-contact';
import { useBlueprintPartner } from '@/components/extranjeros/blueprint-referral';
import { buildWhatsAppHref } from '@/lib/products';
import { fourthContactMessage } from '@/lib/editorial-pilot/fourth-contact';
import type {
  FourthId,
  FourthLocale,
} from '@/lib/editorial-pilot/fourth-models';
import { PilotTrackedLink } from './tracked-link';
import styles from './fourth-tools.module.css';
export function FourthContact({
  id,
  locale,
}: {
  id: FourthId;
  locale: FourthLocale;
}) {
  const partner = useBlueprintPartner(),
    en = locale === 'en';
  return (
    <div className={styles.contact} data-fourth-contact>
      <p>
        {en
          ? 'You can ask VPI without sharing these answers. Contact messages are generic; nothing is sent automatically.'
          : 'Puedes consultar a VPI sin compartir estas respuestas. Los mensajes son genéricos; nada se envía automáticamente.'}
      </p>
      <PilotTrackedLink
        href={buildWhatsAppHref(fourthContactMessage(id, locale, partner))}
        event={id === 'latam' ? 'contact_training' : 'contact_insurance'}
        id={id}
        locale={locale}
      >
        {id === 'passport'
          ? en
            ? 'Request a quote with a passport'
            : 'Solicitar presupuesto con pasaporte'
          : en
            ? 'Ask VPI on WhatsApp'
            : 'Consultar a VPI por WhatsApp'}{' '}
        →
      </PilotTrackedLink>
      <EmailContact
        locale={locale}
        context={
          id === 'occupation'
            ? 'home'
            : id === 'latam'
              ? 'education'
              : 'insurance'
        }
        partner={partner}
      />
    </div>
  );
}

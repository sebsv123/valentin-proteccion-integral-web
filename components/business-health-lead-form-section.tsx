import { MessageCircle } from 'lucide-react';
import { BusinessHealthForm } from './business-health-form';
import { buildWhatsAppHref } from '@/lib/products';
import styles from './business-health-lead-form-section.module.css';

type Locale = 'es' | 'en';

export function BusinessHealthLeadFormSection({ locale = 'es' }: { locale?: Locale }) {
  const en = locale === 'en';
  const whatsapp = buildWhatsAppHref(en ? 'Hello, I want to review health insurance for a self-employed professional or business.' : 'Hola, quiero revisar salud para un autónomo o una empresa.');
  return <section id="solicitar-estudio" className={styles.section} aria-labelledby="business-health-form-title">
    <div className={`container-shell ${styles.shell}`}>
    <div className={styles.layout}>
    <div className={styles.info}>
    <p className={styles.eyebrow}>{en ? 'REQUEST A REVIEW' : 'SOLICITAR ESTUDIO'}</p>
    <h2 id="business-health-form-title">{en ? 'Tell us which situation you are reviewing' : 'Cuéntanos qué situación estás valorando'}</h2>
    <p>{en ? 'With a few details we can understand your profile, the people to cover and the type of health insurance you want to review.' : 'Con unos pocos datos podremos entender tu perfil, las personas a asegurar y el tipo de salud que quieres revisar.'}</p>
    <p className={styles.safe}>{en ? 'Do not send medical information or health data in this first enquiry.' : 'No necesitas enviar documentación médica ni datos de salud en esta primera consulta.'}</p>
    <div className={styles.next}>
    <h3>{en ? 'What happens next?' : '¿Qué ocurre después?'}</h3>
    <ol>
    <li>{en ? 'We review the initial information.' : 'Revisamos la información inicial.'}</li>
    <li>{en ? 'We contact you to complete the relevant details.' : 'Te contactamos para completar los datos necesarios.'}</li>
    <li>{en ? 'We explain the product conditions before any decision.' : 'Te explicamos las condiciones antes de decidir.'}</li>
    </ol>
    <p>{en ? 'You can also write directly on WhatsApp.' : 'También puedes escribir directamente por WhatsApp.'}</p>
    <a href={whatsapp} className={styles.whatsapp}>
    <MessageCircle aria-hidden="true" /> {en ? 'Talk to VPI' : 'Hablar con VPI'}</a>
    </div>
    </div>
    <BusinessHealthForm locale={locale} />
    </div></div></section>;
}

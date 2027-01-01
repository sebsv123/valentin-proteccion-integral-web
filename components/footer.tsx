import { ProductContactLink } from '@/components/product-contact-link';
import { toolsPublicationDate, toolsPath } from '@/lib/tools-centre/release';
import { EmailContact } from '@/components/email-contact';
import { withBlueprintReferral, blueprintWhatsAppMessage, type BlueprintPartner } from '@/lib/blueprint-referral';
import { getForeignersIntakePath } from '@/lib/foreigners-intake';
import Link from 'next/link';
import { buildWhatsAppHref, mainNav, products, site } from '@/lib/products';
import { siteConfig } from '@/lib/site-config';
import { useLocale } from 'next-intl';
import { localizedPath } from '@/i18n/navigation';
import { localizedProductPath } from '@/lib/product-locales';
import { WhatsAppButton } from './whatsapp-button';
import { CookiePreferencesButton } from './cookie-preferences-button';
import { CookieAwareMap } from './cookie-aware-map';
import { VpiBrandLockup } from './vpi-brand-lockup';

export function Footer({ healthVariant = false, partner }: { healthVariant?: boolean; partner?: BlueprintPartner }) {
  const isEnglish = useLocale() === 'en';
  const [rosaActivityResponsible, sebastianActivityResponsible] = siteConfig.activityResponsiblePersons;
  const baseLinkHref = (href: string) => ['/', '/internacional', '/contacto', '/extranjeros', '/seguros', '/seguros/salud', '/seguros/salud-extranjeros'].includes(href) ? localizedPath(isEnglish ? 'en' : 'es', (href === '/contacto' ? '/contact' : href === '/internacional' ? '/international' : href === '/extranjeros' ? '/foreigners' : href === '/seguros' ? '/insurance' : href === '/seguros/salud' ? '/insurance/health' : href === '/seguros/salud-extranjeros' ? '/insurance/health/foreigners' : href) as '/' | '/international' | '/contact' | '/foreigners' | '/insurance' | '/insurance/health' | '/insurance/health/foreigners') : isEnglish ? ({ '/como-te-ayudamos': '/en/how-we-help', '/sobre-nosotros': '/en/about-us', '/opiniones': '/en/reviews', '/aviso-legal': '/en/legal-notice', '/privacidad': '/en/privacy', '/cookies': '/en/cookies', '/empresas': '/en/business', '/empresas/salud': '/en/business/health-insurance', '/empresas/ciberseguridad': '/en/business/cybersecurity', '/autonomos': '/en/for/self-employed', '/para/autonomos': '/en/for/self-employed', '/para/familias': '/en/for/families', '/para/jovenes-profesionales': '/en/for/young-professionals', '/para/seniors': '/en/for/seniors', '/extranjeros/alquileres': '/en/foreigners/rentals' } as Record<string, string>)[href] ?? href : href;
  const linkHref = (href: string) => withBlueprintReferral(partner && href === '/contacto' ? getForeignersIntakePath(isEnglish ? 'en' : 'es') : baseLinkHref(href), partner);
  const footerLabel = (label: string) => isEnglish ? ({ Inicio: 'Home', Internacional: 'International', Seguros: 'Insurance', 'Cómo te ayudamos': 'How we help', 'Sobre nosotros': 'About us', Opiniones: 'Reviews', Zonas: 'Areas', Contacto: 'Contact' } as Record<string, string>)[label] ?? label : label;
  const productLabel = (label: string) => isEnglish ? ({ SALUD: 'HEALTH', MASCOTAS: 'PETS', DENTAL: 'DENTAL', ACCIDENTES: 'ACCIDENTS', VIAJE: 'TRAVEL', DECESOS: 'FUNERAL' } as Record<string, string>)[label] ?? label : label;
  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-white/92">
      <div className="container-shell py-14">
        {toolsPublicationDate() && <p className="mb-6"><Link className="font-semibold underline" href={withBlueprintReferral(toolsPath(isEnglish ? "en" : "es"), partner)}>{isEnglish ? "Tools: calculate, compare and plan" : "Herramientas: calcula, compara y planifica"}</Link></p>}
        <div className="grid gap-8 xl:grid-cols-[1.35fr_1fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="space-y-3">
              <VpiBrandLockup href={linkHref('/')} size="footer" />
              <p className="text-[var(--muted)]">{isEnglish ? 'Insurance explained clearly' : healthVariant ? 'Seguros explicados con claridad' : site.brandLine}</p>
            </div>
            <p className="max-w-xl text-base leading-8 text-[var(--muted)]">{isEnglish ? 'Valentín Protección Integral offers clear insurance guidance and support before and after you buy.' : healthVariant ? 'Te ayudamos a entender qué contratas y seguimos a tu lado cuando necesitas utilizar tu seguro.' : 'Valentín Protección Integral ofrece orientación cercana en seguros y acompañamiento antes y después de contratar.'}</p>
            <div className="flex flex-wrap gap-3">
              <WhatsAppButton href={buildWhatsAppHref(partner ? blueprintWhatsAppMessage(isEnglish ? 'en' : 'es', partner) : isEnglish ? 'Hello, I would like to speak with Valentín Protección Integral on WhatsApp.' : 'Hola, quiero hablar por WhatsApp con Valentín Protección Integral.')} location="footer-cta" className="btn-whatsapp !px-5 !py-3">WhatsApp</WhatsAppButton>
              <ProductContactLink href={linkHref('/contacto')} className="btn-ghost !px-5 !py-3">{isEnglish ? 'Contact form' : 'Formulario'}</ProductContactLink>
            </div>
          </div>
          <div>
            <p className="font-heading text-lg font-semibold text-[var(--blue-deep)]">{isEnglish ? 'Who are you?' : '¿Quién eres tú?'}</p>
            <div className="mt-4 space-y-3 text-[var(--muted)]">
              <Link className="block hover:text-[var(--blue)]" href={linkHref('/para/jovenes-profesionales')}>{isEnglish ? 'I am a young professional' : 'Soy joven profesional'}</Link>
              <Link className="block hover:text-[var(--blue)]" href={linkHref('/para/familias')}>{isEnglish ? 'I have a family to protect' : 'Tengo familia que proteger'}</Link>
              <Link className="block hover:text-[var(--blue)]" href={linkHref('/para/seniors')}>{isEnglish ? 'I am a senior or retiring' : 'Soy senior o prejubilado'}</Link>
              <Link className="block hover:text-[var(--blue)]" href={linkHref('/autonomos')}>{isEnglish ? 'Self-employed solutions' : 'Soluciones para autónomos'}</Link>
            </div>
          </div>
          <div>
            <p className="font-heading text-lg font-semibold text-[var(--blue-deep)]">{isEnglish ? 'Insurance' : 'Seguros'}</p>
            <div className="mt-4 space-y-3 text-[var(--muted)]">
              <Link className="block tracking-wide hover:text-[var(--blue)]" href={linkHref('/extranjeros')}>{isEnglish ? 'FOREIGNERS' : 'EXTRANJEROS'}</Link>
              {products.map((product) => <Link className="block tracking-wide hover:text-[var(--blue)]" key={product.slug} href={product.slug === 'salud' ? linkHref('/seguros/salud') : localizedProductPath(product.slug, isEnglish ? 'en' : 'es')}>{productLabel(product.label)}</Link>)}
              <Link className="block tracking-wide hover:text-[var(--blue)]" href={linkHref('/empresas/salud')}>{isEnglish ? 'HEALTH FOR BUSINESSES & SELF-EMPLOYED' : 'SALUD PARA EMPRESAS Y AUTÓNOMOS'}</Link>
              <Link className="block tracking-wide hover:text-[var(--blue)]" href={linkHref('/empresas/ciberseguridad')}>{isEnglish ? 'CYBERSECURITY FOR BUSINESSES' : 'CIBERSEGURIDAD PARA EMPRESAS'}</Link>
            </div>
          </div>
          <div>
            <p className="font-heading text-lg font-semibold text-[var(--blue-deep)]">{isEnglish ? 'Navigation' : 'Navegación'}</p>
            <div className="mt-4 space-y-3 text-[var(--muted)]">
              <Link className="block tracking-wide hover:text-[var(--blue)]" href={linkHref('/empresas/salud')}>{isEnglish ? 'HEALTH FOR BUSINESSES & SELF-EMPLOYED' : 'SALUD PARA EMPRESAS Y AUTÓNOMOS'}</Link>
              <Link className="block tracking-wide hover:text-[var(--blue)]" href={linkHref('/empresas/ciberseguridad')}>{isEnglish ? 'CYBERSECURITY FOR BUSINESSES' : 'CIBERSEGURIDAD PARA EMPRESAS'}</Link>
              <Link className="block hover:text-[var(--blue)]" href="/zonas">{isEnglish ? 'Areas we cover' : 'Zonas que atendemos'}</Link>
              {mainNav.filter((item) => item.label !== 'Empresas').map((item) => <ProductContactLink className="block hover:text-[var(--blue)]" key={item.href} href={linkHref(item.href)}>{footerLabel(item.label)}</ProductContactLink>)}
              <Link className="block hover:text-[var(--blue)]" href={linkHref('/privacidad')}>{isEnglish ? 'Privacy' : 'Privacidad'}</Link>
              <Link className="block hover:text-[var(--blue)]" href={linkHref('/cookies')}>Cookies</Link>
              <CookiePreferencesButton english={isEnglish} />
              <Link className="block hover:text-[var(--blue)]" href={linkHref('/aviso-legal')}>{isEnglish ? 'Legal notice' : 'Aviso legal'}</Link>
            </div>
          </div>
          <div>
            <p className="font-heading text-lg font-semibold text-[var(--blue-deep)]">{isEnglish ? 'Contact' : 'Contacto'}</p>
            <div className="mt-4 space-y-3 text-[var(--muted)]">
              <a href={partner === 'gottalovespain' ? undefined : 'tel:+34603448765'} aria-disabled={partner === 'gottalovespain' ? true : undefined} className="block hover:text-[var(--blue)] text-sm">+34 603 448 765</a>
              <EmailContact locale={isEnglish ? 'en' : 'es'} partner={partner} className="text-sm" />
              <p className="font-medium text-[var(--blue-deep)] text-sm">Boadilla del Monte, Madrid</p>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="block hover:text-[var(--blue)] text-sm">@segurosvalentin</a>
              <WhatsAppButton href={buildWhatsAppHref(partner ? blueprintWhatsAppMessage(isEnglish ? 'en' : 'es', partner) : isEnglish ? 'Hello, I would like clear insurance guidance.' : 'Hola, quiero una orientación sobre seguros.')} location="footer-contacto" className="block hover:text-[var(--blue)] text-sm">{isEnglish ? 'Open WhatsApp' : 'Abrir WhatsApp'}</WhatsAppButton>
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] shadow-sm">
              <CookieAwareMap />
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-4 border-t border-[var(--border)] pt-6 text-sm leading-7 text-[var(--muted)] md:grid-cols-3">
          <p>{isEnglish ? 'The information shown is for guidance and does not replace the final contractual documentation from each insurer.' : 'La información mostrada es orientativa y no sustituye a la documentación contractual final de cada aseguradora.'}</p>
          <p>{isEnglish ? 'Cover, limits, premiums and conditions may vary by product, age, province and underwriting.' : 'Las coberturas, límites, primas y condiciones pueden variar según modalidad, edad, provincia y aceptación del riesgo.'}</p>
          <p>{isEnglish ? 'Valentín Protección Integral offers clear insurance guidance and support before and after you buy.' : 'Valentín Protección Integral ofrece orientación cercana en seguros y acompañamiento antes y después de contratar.'}</p>
        </div>
        <div className="mt-6 border-t border-[var(--border)] pt-6 text-sm leading-7 text-[var(--muted)]">
          <p>
            <strong>{siteConfig.brand.name}</strong>{' '}
            {isEnglish ? (
              <>is a commercial insurance mediation brand; it is not an insurance company. The persons responsible for the activity are <strong>{rosaActivityResponsible.fullName}</strong>, an exclusive insurance agent for SegurCaixa Adeslas, with tax ID {rosaActivityResponsible.nif} and DGSFP registration no. {rosaActivityResponsible.dgsfpCode}, and <strong>{sebastianActivityResponsible.fullName}</strong>, an exclusive insurance agent for ASISA, with tax ID {sebastianActivityResponsible.nif} and DGSFP registration no. {sebastianActivityResponsible.dgsfpCode}. Insurers are third parties; risk acceptance, cover and benefit payments are governed by each insurer according to the policy conditions, limits, exclusions and waiting periods.</>
            ) : (
              <>es una marca comercial de mediación de seguros; no es una compañía aseguradora. Responsables de la actividad: <strong>{rosaActivityResponsible.fullName}</strong>, {rosaActivityResponsible.insurerRelationship}, con NIF {rosaActivityResponsible.nif} e inscripción en la DGSFP nº {rosaActivityResponsible.dgsfpCode}, y <strong>{sebastianActivityResponsible.fullName}</strong>, {sebastianActivityResponsible.insurerRelationship}, con NIF {sebastianActivityResponsible.nif} e inscripción en la DGSFP nº {sebastianActivityResponsible.dgsfpCode}. Las aseguradoras son entidades terceras; la aceptación del riesgo, las coberturas y el pago de prestaciones corresponden a cada aseguradora según las condiciones, límites, exclusiones y carencias de la póliza.</>
            )}
          </p>
          <p className="mt-4 text-center">
            © {new Date().getFullYear()} {site.name}. {isEnglish ? 'All rights reserved.' : 'Todos los derechos reservados.'}
          </p>
        </div>
      </div>
    </footer>
  );
}

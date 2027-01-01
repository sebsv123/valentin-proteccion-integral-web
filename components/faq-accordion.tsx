"use client";
import { ProductContactLink } from '@/components/product-contact-link';
import { referralPartnerName } from '@/lib/blueprint-referral';

import Link from 'next/link';
import { useBlueprintPartner } from '@/components/extranjeros/blueprint-referral';
import { withBlueprintReferral } from '@/lib/blueprint-referral';
import { useId, useState } from 'react';
import { ChevronDown, CircleHelp } from 'lucide-react';
import { buildWhatsAppHref } from '@/lib/products';
import { WhatsAppIcon } from './ui/whatsapp-icon';
import { getHomeContent, type HomeLocale } from './home-content';

export function FAQAccordion({ items, contextualLinks = false, locale = 'es', preserveReferral = false }: { items: readonly { q: string; a: string }[]; contextualLinks?: boolean; locale?: HomeLocale; preserveReferral?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const contextPartner = useBlueprintPartner();
  const partner = preserveReferral ? contextPartner : undefined;
  const referralHref = (href: string) => withBlueprintReferral(href, partner);
  const whatsAppHref = (message: string) => buildWhatsAppHref(
    (partner ? (locale === 'en' ? `${referralPartnerName(partner)} referred me to VPI. ` : `Vengo de ${referralPartnerName(partner)}. `) : '') + message,
  );
  const baseId = useId();
  const copy = getHomeContent(locale).faq;

  return (
    <div className="grid gap-4">
      {items.map((item, index) => {
        const active = open === index;
        return (
          <div key={item.q} className="soft-card overflow-hidden">
            <button id={`${baseId}-trigger-${index}`} type="button" aria-expanded={active} aria-controls={`${baseId}-panel-${index}`} onClick={() => setOpen(active ? null : index)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8 md:py-6">
              <div className="flex items-start gap-4">
                <span className={`mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full ${active ? 'bg-[rgba(79,175,78,0.14)] text-[var(--green)]' : 'bg-[rgba(15,94,156,0.08)] text-[var(--blue)]'}`}>
                  <CircleHelp className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-heading text-lg font-semibold text-[var(--text)] md:text-xl">{item.q}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{copy.expand}</p>
                </div>
              </div>
              <ChevronDown className={`h-5 w-5 shrink-0 text-[var(--blue)] transition ${active ? 'rotate-180' : ''}`} />
            </button>
            {/* SEO-friendly: texto siempre en DOM, colapsado visualmente con max-height */}
            <div
              id={`${baseId}-panel-${index}`}
              role="region"
              aria-labelledby={`${baseId}-trigger-${index}`}
              aria-hidden={!active}
              inert={!active}
              className="overflow-hidden transition-all duration-300 ease-in-out"
              style={{ maxHeight: active ? '1000px' : '0', opacity: active ? 1 : 0 }}
            >
              <div className="border-t border-[var(--border)] px-6 pb-6 pt-1 md:px-8 md:pb-8">
                <div className="rounded-[24px] bg-[linear-gradient(180deg,rgba(248,250,252,0.92),rgba(238,242,247,0.72))] p-5 text-base leading-8 text-[var(--muted)]">
                  <p>{item.a}</p>
                </div>
                {contextualLinks ? (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a href={whatsAppHref(locale === 'en' ? `Hello, I have a question about: ${item.q}` : `Hola, tengo una duda sobre: ${item.q}`)} className="btn-whatsapp !px-4 !py-3 text-sm"><WhatsAppIcon className="h-4 w-4" /> {locale === 'en' ? 'Chat on WhatsApp' : 'Hablar por WhatsApp'}</a>
                    <ProductContactLink href={referralHref(locale === 'en' ? '/en/contact' : '/contacto')} className="btn-ghost !px-4 !py-3 text-sm">{copy.ask}</ProductContactLink>
                    <Link href={referralHref(locale === 'en' ? '/en/insurance/health' : '/seguros/salud')} className="btn-ghost !px-4 !py-3 text-sm">{copy.productLinks[0]}</Link>
                    
                    <Link href={referralHref(locale === 'en' ? '/en/insurance/pet-insurance' : '/seguros/mascotas')} className="btn-ghost !px-4 !py-3 text-sm">{copy.productLinks[1]}</Link>
                    <Link href={referralHref(locale === 'en' ? '/en/insurance/travel-insurance' : '/seguros/viaje')} className="btn-ghost !px-4 !py-3 text-sm">{copy.productLinks[2]}</Link>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

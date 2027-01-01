'use client';

import { useLocale } from 'next-intl';
import { useBlueprintPartner } from '@/components/extranjeros/blueprint-referral';
import { blueprintWhatsAppMessage } from '@/lib/blueprint-referral';
import { buildWhatsAppHref } from '@/lib/products';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { StickyWhatsApp } from '@/components/sticky-whatsapp';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { CheckCircle } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';

export default function GraciasClientPage() {
  const en = useLocale() === 'en';
  const partner = useBlueprintPartner();
  return (
    <div lang={en ? 'en' : 'es'}>
      <Header variant="solid" />
      <main className="section-pad min-h-[60vh] pt-10">
        <div className="container-shell">
          <div className="soft-card mx-auto max-w-2xl p-8 text-center md:p-12">
            <div className="mb-6 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle className="h-8 w-8" />
              </div>
            </div>
            <h1 className="font-heading text-3xl font-bold text-[var(--blue-deep)] md:text-4xl">
              {en ? 'Thank you. We have received your enquiry.' : 'Gracias. Hemos recibido tu consulta.'}
            </h1>
            <p className="mt-4 text-lg text-[var(--muted)]">
              {en ? 'Rosa or Sebastián Valentín will contact you during opening hours.' : 'Rosa o Sebastián Valentín te contactarán en horario de atención.'}
            </p>
            <p className="mt-3 text-base text-[var(--muted)]">
              {en ? 'You can also contact us directly.' : 'También puedes escribirnos directamente.'}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row justify-center">
              <WhatsAppLink
                href={partner === 'gottalovespain' ? buildWhatsAppHref(blueprintWhatsAppMessage(en ? 'en' : 'es', partner)) : buildWhatsAppHref(en ? 'Hello, I am following up on my enquiry.' : 'Hola, quisiera hacer un seguimiento de mi consulta.')}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp inline-flex justify-center"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {en ? 'Message us on WhatsApp' : 'Escribir por WhatsApp'}
              </WhatsAppLink>
              <Link href={en ? '/en/insurance' : '/seguros'} className="btn-secondary inline-flex justify-center">
                {en ? 'Explore insurance' : 'Ver seguros'}
              </Link>
              <Link href={en ? '/en/reviews' : '/opiniones'} className="btn-ghost inline-flex justify-center">
                {en ? 'Customer reviews' : 'Opiniones de clientes'}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer partner={partner === 'gottalovespain' ? partner : undefined} />
      <StickyWhatsApp />
    </div>
  );
}

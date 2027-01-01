import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { EmailContact } from "@/components/email-contact";
import { explicitArticle } from "@/lib/blog-explicit";
import { editorialSocialImage } from '@/lib/editorial-photography';
import { corporateSocialImage } from "@/lib/social-image";
import {
  BlueprintReferralProvider,
  ReferralLink,
} from "@/components/extranjeros/blueprint-referral";
import {
  getBlueprintPartner,
  blueprintWhatsAppMessage,
  withBlueprintReferral,
} from "@/lib/blueprint-referral";
import { buildWhatsAppHref } from "@/lib/products";
export function ReviewedLegacyArticle({
  slug,
  partner: input,
}: {
  slug: string;
  partner?: string | string[];
}) {
  const p = explicitArticle(slug),
    partner = getBlueprintPartner(input),
    url = `https://valentinproteccionintegral.com/blog/${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.metaDescription,
    url,
    datePublished: p.date,
    dateModified: p.dateModified,
    inLanguage: "es",
    image: new URL(editorialSocialImage(slug, 'es', corporateSocialImage.url), url).href,
    author: {
      "@type": "Organization", '@id': 'https://valentinproteccionintegral.com/#organization',
      name: "Valentín Protección Integral",
      url: "https://valentinproteccionintegral.com",
    },
  };
  return (
    <BlueprintReferralProvider partner={partner}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main>
        <article className="container-shell py-8 md:py-12">
          <div className="mx-auto max-w-3xl">
            <ReferralLink href="/blog" className="text-[var(--blue)] underline">
              ← Blog VPI
            </ReferralLink>
            <p className="kicker mt-6">Guía práctica</p>
            <h1 className="mt-3 font-heading text-3xl leading-tight text-[var(--blue-deep)] md:text-5xl">
              {p.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
              {p.excerpt}
            </p>
            <p className="mt-4 text-sm text-[var(--muted)]">
              Redacción VPI · Publicado{" "}
              <time dateTime={p.date}>23 de abril de 2026</time> · Fuentes
              comprobadas{" "}
              <time dateTime={p.dateModified}>11 de diciembre de 2026</time>
            </p>
            <Image
              src={p.image}
              alt={p.imageAlt}
              width={1600}
              height={1067}
              className="my-7 h-auto w-full rounded-xl"
              priority
              sizes="(max-width: 768px) 100vw, 768px"
            />
            {p.imageCredit && <p className="text-xs text-slate-600">{p.imageCredit}</p>}
            <nav
              aria-label="En esta guía"
              className="my-8 border-y border-[var(--border)] py-5"
            >
              <ul className="grid gap-3 md:grid-cols-2">
                {p.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a
                      href={`#section-${i}`}
                      className="text-[var(--blue)] underline"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            {p.sections.map((s, i) => (
              <section
                id={`section-${i}`}
                key={s.heading}
                className="my-10 scroll-mt-24"
              >
                <h2 className="font-heading text-2xl text-[var(--blue-deep)] md:text-3xl">
                  {s.heading}
                </h2>
                {s.content.map((t) => (
                  <p
                    key={t}
                    className="mt-5 text-base leading-8 text-[var(--muted)]"
                  >
                    {t}
                  </p>
                ))}
              </section>
            ))}
            <aside
              aria-label="Recursos relacionados"
              className="my-10 border-l-4 border-[var(--orange)] bg-[var(--bg-soft)] p-6"
            >
              <h2 className="font-heading text-2xl">Ponlo en práctica</h2>
              <ul className="mt-4 space-y-4">
                {p.links.map((a) => (
                  <li key={a.href}>
                    <ReferralLink
                      className="text-[var(--blue)] underline"
                      href={a.href}
                    >
                      {a.title} →
                    </ReferralLink>
                  </li>
                ))}
              </ul>
            </aside>
            <section className="my-10">
              <h2 className="font-heading text-2xl">Fuentes y comprobación</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Comprobación de fuentes: {p.dateModified}. Las condiciones
                individuales se verifican en la póliza aplicable.
              </p>
              <ul className="mt-4 space-y-3">
                {p.sources.map((s) => (
                  <li key={s.href}>
                    <a
                      className="text-[var(--blue)] underline"
                      href={s.href}
                      rel="noopener noreferrer"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            <section className="my-10 rounded-xl bg-[var(--bg-soft)] p-6">
              <h2 className="font-heading text-2xl">
                Revisa tu protección con VPI
              </h2>
              <p className="my-4 leading-7">
                Te ayudamos a ordenar la documentación y estudiar una propuesta
                adecuada a tu situación.
              </p>
              <a
                className="text-[var(--blue)] underline"
                href={buildWhatsAppHref(
                  partner
                    ? blueprintWhatsAppMessage("es", partner)
                    : "Hola, me gustaría recibir orientación sobre mis seguros.",
                )}
              >
                Consultar por WhatsApp
              </a>
              <div className="my-5">
                <EmailContact locale="es" context="insurance" />
              </div>
              <ReferralLink
                className="text-[var(--blue)] underline"
                href={withBlueprintReferral("/contacto", partner)}
              >
                Solicitar orientación
              </ReferralLink>
            </section>
          </div>
        </article>
      </main>
      <Footer partner={partner === 'gottalovespain' ? partner : undefined} />
      <StickyWhatsApp />
    </BlueprintReferralProvider>
  );
}

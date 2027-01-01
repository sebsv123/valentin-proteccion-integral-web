import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import { EmailContact } from "@/components/email-contact";
import { buildWhatsAppHref } from "@/lib/products";
import {
  blueprintWhatsAppMessage,
  getBlueprintPartner as partnerForContact,
} from "@/lib/blueprint-referral";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BlogGrid } from "@/components/blog-grid";
import {
  BlueprintReferralProvider,
  ReferralLink,
} from "@/components/extranjeros/blueprint-referral";
import { getBlueprintPartner } from "@/lib/blueprint-referral";
import { getBlogIndexPosts } from "@/lib/blog-index";
import { toolsPublicationDate } from "@/lib/tools-centre/release";
import { corporateSocialImage } from "@/lib/social-image";
export function BlogIndex({
  locale,
  partner: input,
}: {
  locale: "es" | "en";
  partner?: string | string[];
}) {
  const en = locale === "en",
    posts = getBlogIndexPosts(locale),
    path = en ? "/en/blog" : "/blog";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: en
      ? "Insurance Blog · Valentín Protección Integral"
      : "Blog de Seguros · Valentín Protección Integral",
    inLanguage: locale,
    url: "https://valentinproteccionintegral.com" + path,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      url: "https://valentinproteccionintegral.com" + path + "/" + p.slug,
      datePublished: p.date,
      ...(p.dateModified ? { dateModified: p.dateModified } : {}),
      image: p.image.startsWith("http")
        ? p.image
        : "https://valentinproteccionintegral.com" + p.image,
      author: p.organizationalAuthor
        ? { "@type": "Organization", '@id': 'https://valentinproteccionintegral.com/#organization', name: "Valentín Protección Integral" }
        : { "@type": "Person", name: "Rosa Valentín" },
    })),
  };
  return (
    <BlueprintReferralProvider partner={getBlueprintPartner(input)}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main>
        <section className="container-shell pt-8 pb-6 md:pt-12">
          <p className="kicker">Blog VPI</p>
          <h1 className="mt-3 max-w-4xl font-heading text-3xl leading-tight text-[var(--blue-deep)] md:text-5xl">
            {en
              ? "Useful content to help you decide with confidence"
              : "Contenido útil para decidir con más criterio"}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--muted)]">
            {en
              ? "Find a clear explanation, compare your options and take the next step at your own pace."
              : "Encuentra una explicación clara, compara tus opciones y prepara el siguiente paso a tu ritmo."}
          </p>
          {toolsPublicationDate() && (
            <aside className="mt-5 border-l-4 border-[var(--orange)] bg-[var(--bg-soft)] px-5 py-4">
              <ReferralLink
                href={en ? "/en/tools" : "/herramientas"}
                className="font-semibold text-[var(--blue)] underline"
              >
                {en
                  ? "Calculate, compare and plan: explore VPI tools →"
                  : "Calcula, compara y planifica: visita el Centro de Herramientas →"}
              </ReferralLink>
              <p className="mt-2 text-sm leading-6">
                {en
                  ? "Free tools and printable checklists. No registration required."
                  : "Herramientas gratuitas y checklists imprimibles. Sin registro."}
              </p>
            </aside>
          )}
        </section>
        <BlogGrid posts={posts} locale={locale} />
        {!en && (
          <GoogleReviewsWidget title="Opiniones sobre nuestro asesoramiento" />
        )}
        <section className="container-shell my-10">
          <div className="soft-card p-6">
            <h2 className="font-heading text-2xl">
              {en
                ? "Apply a guide to your situation"
                : "Podemos pasar de la guía a tu caso concreto"}
            </h2>
            <p className="my-4 leading-7">
              {en
                ? "Ask VPI for guidance through the channel you prefer."
                : "Puedes escribirnos o pedir orientación sin compromiso por el canal que prefieras."}
            </p>
            <a
              className="text-[var(--blue)] underline"
              href={buildWhatsAppHref(
                partnerForContact(input)
                  ? blueprintWhatsAppMessage(locale, getBlueprintPartner(input))
                  : en
                    ? "Hello, I have read your blog and would like insurance guidance."
                    : "Hola, vengo del blog y quiero una orientación sobre seguros.",
              )}
            >
              WhatsApp
            </a>
            <div className="my-4">
              <EmailContact locale={locale} />
            </div>
            <ReferralLink
              className="text-[var(--blue)] underline"
              href={en ? "/en/contact" : "/contacto"}
            >
              {en ? "Contact VPI" : "Ir a contacto"}
            </ReferralLink>
          </div>
        </section>
      </main>
      <Footer />
      <StickyWhatsApp />
    </BlueprintReferralProvider>
  );
}
export const blogIndexSocialImage = corporateSocialImage;

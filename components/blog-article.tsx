"use client";
import { referralPartnerName } from '@/lib/blueprint-referral';

import styles from './blog-article.module.css';

import { EditorialDiscoveryLinks } from '@/components/editorial-pilot/discovery-links';
import Image from 'next/image';
import { ReferralLink as Link, useBlueprintPartner } from '@/components/extranjeros/blueprint-referral';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle, Clock, FileText, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import type { BlogPost } from '@/lib/blog';
import { pilotPath, pilotRegistry, type PilotId } from '@/lib/editorial-pilot/registry';
import { isPilotPublished } from '@/lib/editorial-pilot/release';
import type { BlogLocale } from '@/lib/blog-catalog';
import { buildWhatsAppHref } from '@/lib/products';
import { FAQAccordion } from '@/components/faq-accordion';
import RevealLight from '@/components/ui/reveal-light';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';

function ArticleLinks({ links, locale }: {
  links: BlogPost['sections'][number]['links'];
  locale: BlogLocale;
}) {
  const available = links?.filter(({ href }) => {
    const path = href.split('#')[0];
    const pilot = (Object.keys(pilotRegistry) as PilotId[]).find(id => pilotPath(id, locale) === path);
    return !pilot || isPilotPublished(pilot);
  });
  if (!available?.length) return null;
  return (
    <ul className="my-5 flex flex-wrap gap-4 font-semibold text-[var(--blue-deep)]">
      {available.map(({ href, label }) => (
        <li key={href}>
          {href.startsWith('#')
            ? <a href={href} className="underline underline-offset-4">{label}</a>
            : <Link href={href} className="underline underline-offset-4">{label}</Link>}
        </li>
      ))}
    </ul>
  );
}

export function BlogArticle({ post, locale = 'es', relatedPosts, resources }: { post: BlogPost; locale?: BlogLocale; relatedPosts?: Pick<BlogPost, 'slug'|'title'|'excerpt'>[]; resources?: ReactNode }) {
  const partner = useBlueprintPartner();
  const whatsAppHref = (message: string) => buildWhatsAppHref(
    (partner ? (locale === 'en' ? `${referralPartnerName(partner)} referred me to VPI. ` : `Vengo de ${referralPartnerName(partner)}. `) : '') + message,
  );
  const related = relatedPosts ?? [];
  const copy = locale === 'en' ? {
    back: 'Back to the blog', read: 'reading', faq: 'Frequently asked questions', faqTitle: 'We answer your questions on this topic', useful: 'Was this useful?', readMore: 'Read more',
    ctaTitle: 'Apply this information to your situation', ctaCopy: 'Everyone’s situation is different. This is a general guide, but we can help you apply it to your case without obligation.',
    bullets: ['Personalised guidance with no obligation', 'We explain the options that best fit you', 'Get your questions answered on WhatsApp with clear, practical guidance'], speak: 'Talk on WhatsApp', consultation: 'Request a consultation', more: 'More articles', quick: 'Quick tips', inPerson: 'Would you rather solve it in person?', inPersonCopy: 'Write to us on WhatsApp and we will help you apply this information to your situation.', form: 'Form'
  } : {
    back: 'Volver al blog', read: 'lectura', faq: 'Preguntas frecuentes', faqTitle: 'Resolvemos tus dudas sobre este tema', useful: '¿Te ha resultado útil?',
    ctaTitle: 'Aterriza esta información a tu caso concreto', ctaCopy: 'Cada persona tiene una situación distinta. Lo que has leído es una guía general, pero si quieres saber cómo aplicarlo a tu caso, podemos ayudarte sin compromiso.', readMore: 'Leer más',
    bullets: ['Orientación personalizada y sin compromiso', 'Te explicamos las opciones que pueden adaptarse a ti', 'Resolvemos tus dudas por WhatsApp con una explicación clara y práctica'], speak: 'Hablar por WhatsApp', consultation: 'Solicitar consulta', more: 'Más artículos', quick: 'Consejos rápidos', inPerson: '¿Prefieres resolverlo en persona?', inPersonCopy: 'Puedes escribirnos por WhatsApp y te ayudamos a aterrizar cualquier información a tu caso concreto.', form: 'Formulario'
  };

  return (
    <article id="blog-post" className={styles.article}>
      {/* Hero */}
      <header className="section-pad pt-6 md:pt-10">
        <div className="container-shell">
          <Link href={locale === 'en' ? '/en/blog' : '/blog'} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--blue)] hover:text-[var(--blue-deep)]">
            <ArrowLeft className="h-4 w-4" /> {copy.back}
          </Link>
          <div className="mt-4 glass-card-premium overflow-hidden border-none shadow-2xl">
            <div className="relative min-h-[30rem] md:min-h-[34rem]">
              <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width: 1280px) 100vw, 1200px" className="object-cover transition-transform duration-1000 group-hover:scale-105" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,34,68,0.95)] via-[rgba(0,34,68,0.4)] to-transparent" />
              <div className="relative px-6 pb-8 pt-32 md:p-12 md:pt-40">
                <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-white/90 uppercase tracking-widest">
                    <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20"><Calendar className="h-4 w-4 text-[var(--orange)]" /> {new Date(post.date).toLocaleDateString(locale === 'en' ? 'en-GB' : 'es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20"><Clock className="h-4 w-4 text-[var(--orange)]" /> {post.readTime} {copy.read}</span>
                </div>
                {post.dateModified && post.dateModified !== post.date && <p className="mt-3 text-sm text-white/90">{locale === 'en' ? 'Updated' : 'Actualizado'}: <time dateTime={post.dateModified}>{post.dateModified}</time></p>}
                <h1 className="mt-6 max-w-4xl font-heading text-4xl font-extrabold tracking-tight text-white md:text-6xl leading-[1.1]">{post.title}</h1>
              </div>
            </div>
          </div>
          {post.imageCredit && <p className="mt-3 text-xs text-slate-600">{post.imageCredit}</p>}
        </div>
      </header>

      {post.sections[0]?.showExcerpt && (
        <div className="container-shell">
          <p className="my-6 max-w-3xl text-lg leading-relaxed text-[var(--blue-deep)]">{post.excerpt}</p>
        </div>
      )}
      {post.sections[0]?.openingLinks && (
        <div className="container-shell">
          <ArticleLinks links={post.sections[0].openingLinks} locale={locale} />
        </div>
      )}
      <EditorialDiscoveryLinks slug={post.slug} locale={locale} />
      {/* Content */}
      <section aria-label={locale === 'en' ? 'Article content' : 'Contenido del artículo'} className="section-pad pt-0">
        <div className="container-shell">
          <div className="grid gap-8 xl:grid-cols-[1fr_340px]">
            {/* Article body */}
            <div className="space-y-8">
              {post.sections.map((section, idx) => (
                <RevealLight key={section.heading} delay={idx * 0.03}>
                  <div id={section.anchor} className="glass-card-premium p-8 md:p-12 hover:translate-y-0" style={section.anchor ? { scrollMarginTop: '8rem' } : undefined}>
                    <h2 className="font-heading text-3xl font-extrabold text-[var(--blue-deep)] md:text-4xl leading-tight">{section.heading}</h2>
                    <div className="mt-7 space-y-6">
                      {section.content.map((paragraph, pIdx) => (
                        <p key={pIdx} className="text-lg leading-relaxed text-[var(--muted)] md:text-xl font-medium opacity-90">{paragraph}</p>
                      ))}
                      {section.links && <ArticleLinks links={section.links} locale={locale} />}
                      {section.source && (
                        <a className="inline-block underline" href={section.source.href}>
                          {section.source.label}
                        </a>
                      )}
                    </div>
                  </div>
                </RevealLight>
              ))}

              {resources}
              {/* ── FAQ con acordeón ── */}
              {post.faqs && post.faqs.length > 0 && (
                <RevealLight>
                  <div className="glass-card-premium p-8 md:p-12 hover:translate-y-0">
                    <p className="kicker !text-[var(--blue)]">{copy.faq}</p>
                    <h2 className="font-heading mt-3 mb-8 text-3xl font-extrabold text-[var(--blue-deep)] md:text-4xl leading-tight">
                      {copy.faqTitle}
                    </h2>
                    <div className="bg-white/40 rounded-[24px] p-2 border border-white/60">
                      <FAQAccordion
                        preserveReferral
                        items={post.faqs.map(f => ({ q: f.question, a: f.answer }))}
                        contextualLinks={true}
                        locale={locale}
                      />
                    </div>
                  </div>
                </RevealLight>
              )}

              {/* CTA - Editorial premium */}
              <RevealLight>
                <div className="relative overflow-hidden rounded-[32px] bg-[var(--blue-deep)] p-8 md:p-12 lg:p-14">
                  {/* Decorative gradient orbs */}
                  <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[var(--blue)]/20 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[var(--orange)]/10 blur-3xl" />
                  
                  <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
                    {/* Left column: text content */}
                    <div className="max-w-2xl">
                      <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-white/80 backdrop-blur-sm">
                        <ChevronRight className="h-3 w-3 text-[var(--orange)]" />
                        {copy.useful}
                      </p>
                      <h3 className="mt-6 font-heading text-3xl font-extrabold leading-tight text-white md:text-4xl lg:text-5xl">
                        {copy.ctaTitle}
                      </h3>
                      <p className="mt-4 text-lg leading-relaxed text-white/70 md:text-xl">
                        {copy.ctaCopy}
                      </p>
                      
                      {/* Bullet list */}
                      <ul className="mt-6 space-y-3">
                        {[
                          ...copy.bullets,
                        ].map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-white/80">
                            <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--orange)]" />
                            <span className="text-base font-medium leading-relaxed md:text-lg">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right column: buttons */}
                    <div className="flex shrink-0 flex-col gap-4 lg:min-w-[260px]">
                      <a
                        href={whatsAppHref(locale === 'en' ? `Hello, I have read the article "${post.title}" and would like personalised guidance.` : `Hola, vengo del artículo "${post.title}" y quiero una orientación personalizada.`)}
                        className="inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 text-base font-bold text-[var(--blue-deep)] shadow-lg transition-all hover:bg-white/90 hover:shadow-xl active:scale-[0.98]"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                        {copy.speak}
                      </a>
                        <Link
                        href={locale === 'en' ? '/en/contact' : '/contacto'}
                        className="inline-flex items-center justify-center gap-3 rounded-2xl border-2 border-white/25 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10 active:scale-[0.98]"
                      >
                        <FileText className="h-5 w-5" />
                        {
                          post.slug === 'seguros-salud-cubren-recien-nacidos' || post.slug === 'health-insurance-newborn-cover'
                            ? locale === 'en' ? 'Ask how to add my baby to my policy' : 'Consultar cómo incluir a mi bebé en el seguro'
                            : copy.consultation
                        }
                      </Link>
                        <Link
                          href={locale === 'en' ? '/en/blog' : '/blog'}
                        className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white/60 transition-all hover:text-white"
                      >
                        {copy.more} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </RevealLight>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Mascot tips */}
              <div className="soft-card overflow-hidden">
                <div className="relative h-48 bg-[linear-gradient(180deg,rgba(76,175,80,0.15),rgba(0,51,102,0.05))]">
                  <Image
                    src="/images/home/mascota-vpi.webp"
                    alt="Mascota de ayuda VPI"
                    fill
                    className="object-contain p-4"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <p className="font-heading text-xl font-bold text-[var(--blue-deep)]">{copy.quick}</p>
                  <div className="mt-4 space-y-3">
                    {post.tips.map((tip, idx) => (
                      <div key={idx} className="rounded-[18px] bg-[var(--bg)] px-4 py-3 text-sm leading-7 text-[var(--text)]">
                        💡 {tip}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick contact */}
              <div className="soft-card p-5">
                <p className="font-heading text-xl font-bold text-[var(--blue-deep)]">{copy.inPerson}</p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{copy.inPersonCopy}</p>
                <div className="mt-4 grid gap-3">
                  <a href={whatsAppHref(locale === 'en' ? 'Hello, I have read the blog and would like guidance.' : 'Hola, vengo del blog y quiero una orientación.')} className="btn-whatsapp w-full justify-center"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
                  <Link href={locale === 'en' ? '/en/contact' : '/contacto'} className="btn-ghost w-full justify-center">{copy.form}</Link>
                </div>
              </div>

              {/* Related posts */}
              {related.length > 0 && (
                <div className="soft-card p-5">
                  <p className="font-heading text-xl font-bold text-[var(--blue-deep)]">{copy.more}</p>
                  <div className="mt-4 space-y-4">
                    {related.map((relPost) => (
                      <Link key={relPost.slug} href={locale === 'en' ? `/en/blog/${relPost.slug}` : `/blog/${relPost.slug}`} className="group block">
                        <div className="rounded-[18px] border border-[var(--border)] bg-white p-4 transition-all hover:border-[var(--blue)] hover:shadow-sm">
                          <p className="font-heading text-lg font-semibold text-[var(--blue-deep)] group-hover:text-[var(--blue)]">{relPost.title}</p>
                          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{relPost.excerpt}</p>
                        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--blue)]">{copy.readMore} <ArrowRight className="h-3.5 w-3.5" /></span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </article>
  );
}

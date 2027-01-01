import { FamilyFuneralGuidance, LiabilityGuidance } from '@/components/pet-funeral-guidance';
import { spanishProductGuidance } from '@/lib/pet-funeral-subpages';
import { seniorHealthEs } from '@/lib/senior-health-es';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { StickyWhatsApp } from '@/components/sticky-whatsapp';
import { ProductCTASection, ProductDecisionGrid, ProductFaqSection, RelatedProducts, SubpageHero } from '@/components/product-sections';
import { HealthSeniorGuidance } from '@/components/health-senior-guidance';
import { HealthComprehensiveGuidance } from '@/components/health-comprehensive-guidance';
import { HealthFamiliesGuidance } from '@/components/health-families-guidance';
import { HealthReimbursementGuidance } from '@/components/health-reimbursement-guidance';
import { getProduct, getProductSubpage, site, subpages } from '@/lib/products';
import SchemaFAQ from '@/components/seo/schema-faq';
import SchemaBreadcrumb from '@/components/seo/schema-breadcrumb';
import GoogleReviewsWidget from '@/components/GoogleReviewsWidget';
import { getLocalizedProduct, getLocalizedSubpage, localizedProductPath, localizedSubpagePath } from '@/lib/product-locales';
import { ProductEarlyFitSummary } from '@/components/product-early-fit-summary';

export function generateStaticParams() {
  return subpages.map((subpage) => ({ slug: subpage.parent, subslug: subpage.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; subslug: string }> }): Promise<Metadata> {
  const { slug, subslug } = await params;
  const base = slug === 'salud' && subslug === 'senior' ? seniorHealthEs : getProductSubpage(slug, subslug);
  if (!base) return {};
  const subpage = spanishProductGuidance(base);
  
  return {
    title: subpage.metaTitle,
    description: subpage.metaDescription,
    alternates: {
      canonical: `${site.domain}${localizedSubpagePath(subpage.parent, subpage.slug, 'es')}`,
      languages: { es: `${site.domain}${localizedSubpagePath(subpage.parent, subpage.slug, 'es')}`, en: `${site.domain}${localizedSubpagePath(subpage.parent, subpage.slug, 'en')}`, 'x-default': `${site.domain}${localizedSubpagePath(subpage.parent, subpage.slug, 'es')}` },
    },
    openGraph: {
      url: `${site.domain}${localizedSubpagePath(subpage.parent, subpage.slug, 'es')}`,
      title: subpage.metaTitle,
      description: subpage.metaDescription,
      images: [{ url: `${site.domain}${subpage.heroImage}`, alt: subpage.heroAlt, width: 640, height: 640 }],
    },
  };
}

export const dynamic = 'force-static';

export async function ProductSubpagePageView({ parent, subpage: originalSubpage, locale = 'es' }: { parent: string; subpage: NonNullable<ReturnType<typeof getProductSubpage>>; locale?: 'es'|'en' }) {
  const originalProduct = getProduct(parent);
  const product = originalProduct ? getLocalizedProduct(originalProduct, locale) : undefined;
  const subpage = locale === 'es' && parent === 'salud' && originalSubpage.slug === 'senior'
    ? seniorHealthEs
    : locale === 'es' ? spanishProductGuidance(originalSubpage) : getLocalizedSubpage(originalSubpage, locale);
  if (!product || !subpage) notFound();

  const isSeniorEs = locale === 'es' && parent === 'salud' && subpage.slug === 'senior';
  const isFuneralFamily = parent === 'decesos' && subpage.slug === 'familias';
  const isPetLiability = parent === 'mascotas' && subpage.slug === 'responsabilidad-civil';
  const isComprehensive = parent === 'salud' && subpage.slug === 'completa';
  const isFamilies = parent === 'salud' && subpage.slug === 'familias';
  const isReimbursement = parent === 'salud' && subpage.slug === 'reembolso';
  const faqProduct = { ...product, ...(isFamilies ? { name: subpage.name, label: subpage.label } : {}), faqs: subpage.faqs };

  return (
    <>
      <SchemaBreadcrumb 
        locale={locale}
        items={[
          { name: locale === 'en' ? 'Home' : 'Inicio', item: locale === 'en' ? `${site.domain}/en` : site.domain, position: 1 },
          { name: locale === 'en' ? 'Insurance' : 'Seguros', item: locale === 'en' ? `${site.domain}/en/insurance` : `${site.domain}/seguros`, position: 2 },
          { name: product.name, item: `${site.domain}${locale === 'en' ? localizedProductPath(product.slug, 'en') : `/seguros/${product.slug}`}`, position: 3 },
          { name: subpage.name, item: `${site.domain}${locale === 'en' ? localizedSubpagePath(product.slug, subpage.slug, 'en') : `/seguros/${product.slug}/${subpage.slug}`}`, position: 4 }
        ]} 
      />
      <SchemaFAQ locale={locale} faqs={subpage.faqs.map(f => ({ question: f.q, answer: f.a }))} />
      <Header />
      <main className={isSeniorEs ? 'overflow-x-clip [&_.btn-primary]:!bg-[var(--blue-deep)] [&_.btn-whatsapp]:!bg-emerald-800 [&_.btn-whatsapp]:!text-white' : 'overflow-x-clip'}>
        <div className="container-shell pt-6 md:pt-8">
          <Breadcrumbs items={[{ label: locale === 'en' ? 'Home' : 'Inicio', href: locale === 'en' ? '/en' : '/' }, { label: locale === 'en' ? 'Insurance' : 'Seguros', href: locale === 'en' ? '/en/insurance' : '/seguros' }, { label: product.label, href: locale === 'en' ? localizedProductPath(product.slug, 'en') : `/seguros/${product.slug}` }, { label: subpage.label }]} />
        </div>
        <SubpageHero
          subpage={subpage}
          showActions={!isComprehensive && !isReimbursement && !isFamilies}
          earlyAction={isFamilies ? (locale === 'en' ? 'Review my family situation' : 'Revisar mi caso familiar') : isComprehensive ? (locale === 'en' ? 'Review whether I need hospital cover' : 'Revisar si necesito hospitalización') : isReimbursement ? (locale === 'en' ? 'Review whether reimbursement fits me' : 'Revisar si el reembolso encaja conmigo') : undefined}
        />
        {isFamilies ? <ProductEarlyFitSummary kind="families" locale={locale} /> : null}
        {isComprehensive ? <ProductEarlyFitSummary kind="comprehensive" locale={locale} /> : null}
        {isReimbursement ? <ProductEarlyFitSummary kind="reimbursement" locale={locale} /> : null}
        {isFuneralFamily ? <FamilyFuneralGuidance en={locale === 'en'} /> :
          isPetLiability ? <LiabilityGuidance en={locale === 'en'} /> :
          isSeniorEs ? <HealthSeniorGuidance /> : isComprehensive ? <HealthComprehensiveGuidance locale={locale} /> : isReimbursement ? <HealthReimbursementGuidance locale={locale} /> : isFamilies ? <HealthFamiliesGuidance locale={locale} /> : <ProductDecisionGrid product={product} locale={locale} />}
        <ProductFaqSection product={faqProduct} locale={locale} contextualLinks={!isSeniorEs && !isComprehensive && !isFamilies && !isReimbursement} />
        <GoogleReviewsWidget locale={locale} title={locale === 'en' ? `Reviews of our ${subpage.name.toLowerCase()} advice` : `Opiniones sobre nuestro asesoramiento en ${isFamilies ? subpage.label : product.label}`} />
        {isSeniorEs ? (
          <ProductCTASection
            product={product}
            locale={locale}
            suppressPriceGuarantee
            suppressTrustMetrics
            title="Consultar opciones de salud para mayores"
            text="Dinos si buscas una nueva alta o quieres revisar tu póliza. Para esta primera consulta no hace falta enviar información médica."
            trustTitle="Antes de tomar una decisión"
            trustText="Te ayudamos a comprobar qué centros puedes utilizar, qué pagarías en cada visita y cuándo podrías acceder a los servicios incluidos."
            message={subpage.whatsappMessage}
          />
        ) : (
          <ProductCTASection product={product} locale={locale} suppressPriceGuarantee={isComprehensive || isFamilies || isReimbursement} suppressTrustMetrics={isComprehensive || isFamilies || isReimbursement} trustTitle={isComprehensive ? (locale === 'en' ? 'A clearer hospital-cover decision' : 'Una decisión más clara sobre hospitalización') : isFamilies ? (locale === 'en' ? 'A clearer family health decision' : 'Una decisión de salud familiar más clara') : isReimbursement ? (locale === 'en' ? 'A clearer reimbursement decision' : 'Una decisión más clara sobre el reembolso') : undefined} trustText={isComprehensive ? (locale === 'en' ? 'We help you clarify how you expect to use private healthcare and what to verify in the hospital-cover policy before deciding.' : 'Te ayudamos a aclarar cómo esperas usar la sanidad privada y qué comprobar en la póliza con hospitalización antes de decidir.') : isFamilies ? (locale === 'en' ? 'We help you review household use, paediatric access and the policy conditions that matter before deciding.' : 'Te ayudamos a revisar el uso en casa, el acceso pediátrico y las condiciones de la póliza que conviene comprobar antes de decidir.') : isReimbursement ? (locale === 'en' ? 'We help you connect your preferred provider, expected use and the policy conditions you need to check.' : 'Te ayudamos a relacionar tu profesional de confianza, el uso que prevés y las condiciones de la póliza que conviene comprobar.') : undefined} title={isComprehensive ? (locale === 'en' ? 'I want to review whether I need hospital cover' : 'Quiero revisar si necesito hospitalización') : isFamilies ? (locale === 'en' ? 'I want to review which option fits my family' : 'Quiero revisar qué opción encaja con mi familia') : isReimbursement ? (locale === 'en' ? 'I want to review whether reimbursement fits my doctor and how I use health insurance' : 'Quiero revisar si el reembolso encaja con mi médico y mi forma de usar el seguro') : (locale === 'en' ? `Would you like us to review ${product.label} in more detail?` : `¿Quieres que revisemos ${product.label} con más calma?`)} text={isComprehensive ? (locale === 'en' ? 'We can help you clarify how you expect to use private healthcare and what to verify in the hospital-cover policy before deciding.' : 'Te ayudamos a aclarar cómo esperas usar la sanidad privada y qué comprobar en la póliza con hospitalización antes de decidir.') : isFamilies ? (locale === 'en' ? 'We can help you organise the expected use for each household member and the questions to check in the policy.' : 'Te ayudamos a ordenar el uso previsto de cada persona y las preguntas que conviene comprobar en la póliza.') : isReimbursement ? (locale === 'en' ? 'We can help you review the provider, cash-flow effect and policy conditions before deciding whether reimbursement fits your situation.' : 'Te ayudamos a revisar el profesional, el efecto sobre tu liquidez y las condiciones de la póliza antes de decidir si el reembolso encaja contigo.') : (locale === 'en' ? 'If this profile or plan fits you, we can clarify the details, answer your questions and help you decide with greater confidence.' : 'Si este perfil o modalidad encaja contigo, te ayudamos a aterrizar matices, resolver dudas y decidir con más tranquilidad.')} message={subpage.whatsappMessage} />
        )}
        {!isSeniorEs && !isComprehensive && !isFamilies && !isReimbursement && <RelatedProducts product={product} locale={locale} />}
      </main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}

export default async function ProductSubpagePage({ params }: { params: Promise<{ slug: string; subslug: string }> }) { const { slug, subslug } = await params; const subpage = getProductSubpage(slug, subslug); if (!subpage) notFound(); return <ProductSubpagePageView parent={slug} subpage={subpage} />; }

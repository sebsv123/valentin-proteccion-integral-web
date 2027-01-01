import { StudyInsuranceLink } from '@/components/editorial-pilot/study-insurance-link';
import { referralPartnerName } from '@/lib/blueprint-referral';
import { editorialPhotograph } from '@/lib/editorial-photography';
import { SixthTool } from '@/components/editorial-pilot/sixth-tools';
import { SixthContact } from '@/components/editorial-pilot/sixth-contact';
import { SixthRelated } from '@/components/editorial-pilot/sixth-related';
import { isSixthArticle } from './release';
import { FifthTool } from '@/components/editorial-pilot/fifth-tools';
import { FifthContact } from '@/components/editorial-pilot/fifth-contact';
import { isFifthArticle } from './release';
import { FourthTool } from '@/components/editorial-pilot/fourth-tools';
import { FourthContact } from '@/components/editorial-pilot/fourth-contact';
import {
  FourthRelated,
  FourthPublishedLinks,
} from '@/components/editorial-pilot/fourth-related';
import { isFourthArticle } from './release';
import { CopayComparator } from '@/components/editorial-pilot/copay-comparator';
import { LifeCalculator } from '@/components/editorial-pilot/life-calculator';
import { RenewalPlanner } from '@/components/editorial-pilot/renewal-planner';
import {
  ProtectionDiagram,
  RenewalTimeline,
} from '@/components/editorial-pilot/decision-editorial';
import { batchQuestions } from './batch-questions';
import { BusinessBudgetCalculator } from '@/components/editorial-pilot/business-budget-calculator';
import { EmailContact } from '@/components/email-contact';
import {
  isPilotPublished,
  articlePublicationDate,
  editorialAuthor,
} from './release';
import 'server-only';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import {
  BlueprintReferralProvider,
  ReferralLink as Link,
} from '@/components/extranjeros/blueprint-referral';
import {
  getBlueprintPartner,
  withBlueprintReferral,
} from '@/lib/blueprint-referral';
import { PilotTrackedLink } from '@/components/editorial-pilot/tracked-link';
import { PracticalTool } from '@/components/editorial-pilot/practical-tool';
import { PilotChecklist } from '@/components/editorial-pilot/checklist';
import { EvidenceTable } from '@/components/editorial-pilot/editorial-blocks';
import { buildWhatsAppHref } from '@/lib/products';
import { educationProgrammes } from './programmes';
import { practicalResources } from './resources';
import { ProgrammeList } from '@/components/editorial-pilot/programme-list';
import { BudgetCalculator } from '@/components/editorial-pilot/budget-calculator';
import { CopyQuestions } from '@/components/editorial-pilot/copy-questions';
import { educationPartners } from './partners';
import { getPilotArticle, pilotSources } from './content';
import {
  pilotPath,
  pilotAsset,
  pilotRegistry,
  pilotReviewedFor,
  type PilotId,
  type PilotLocale,
} from './registry';
import { pilotPreviewEnabled } from './preview';
import styles from '@/components/editorial-pilot/pilot.module.css';
const domain = 'https://valentinproteccionintegral.com';
const fifthTableSections = {
  mortgage: 'comparar', return: 'poliza', job: 'opciones',
  international: 'modalidades', single: 'conceptos', landlord: 'intereses',
} as const;
const decisionIds = ['copays', 'life', 'renewal'];
export type PilotRouteProps = {
  params: Promise<{ locale?: string }>;
  searchParams: Promise<{ partner?: string | string[] }>;
};
function guard(id: PilotId) {
  if (!isPilotPublished(id) && !pilotPreviewEnabled()) notFound();
}
export function pilotMetadata(id: PilotId, locale: PilotLocale): Metadata {
  guard(id);
  const reviewed = pilotReviewedFor(id);
  const p = getPilotArticle(id, locale),
    url = domain + pilotPath(id, locale);
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    robots: { index: isPilotPublished(id), follow: isPilotPublished(id) },
    alternates: {
      canonical: url,
      languages: {
        es: domain + pilotPath(id, 'es'),
        en: domain + pilotPath(id, 'en'),
        'x-default': domain + pilotPath(id, 'es'),
      },
    },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDescription,
      type: 'article',
      ...(isPilotPublished(id)
        ? { publishedTime: articlePublicationDate(id)! }
        : {}),
      url,
      locale: locale === 'en' ? 'en_GB' : 'es_ES',
      modifiedTime: isPilotPublished(id)
        ? articlePublicationDate(id)!
        : reviewed,
      images: [
        {
          url: domain + (editorialPhotograph(`blog-pilot-${id}`)?.social[locale] ?? pilotAsset(`${id}-${locale}-social.jpg`)),
          width: 1200,
          height: 630,
          alt: p.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: p.metaTitle,
      description: p.metaDescription,
      images: [domain + (editorialPhotograph(`blog-pilot-${id}`)?.social[locale] ?? pilotAsset(`${id}-${locale}-social.jpg`))],
    },
  };
}
export async function renderPilot(
  id: PilotId,
  locale: PilotLocale,
  props: PilotRouteProps,
) {
  guard(id);
  const reviewed = pilotReviewedFor(id);
  if (locale === 'en' && (await props.params).locale !== 'en') notFound();
  const partner = getBlueprintPartner((await props.searchParams).partner),
    p = getPilotArticle(id, locale),
    en = locale === 'en';
  const studyRequirements = en ? 'Health insurance requirements for study applications' : 'Requisitos del seguro para estudios';
  const sources = pilotSources.filter((source) =>
    p.sections.some((section) => section.sources.includes(source.id)),
  );
  const date = new Intl.DateTimeFormat(en ? 'en-GB' : 'es-ES', {
    dateStyle: 'long',
    timeZone: 'Europe/Madrid',
  }).format(new Date(reviewed));
  const published = isPilotPublished(id) ? articlePublicationDate(id) : null;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.metaDescription,
    inLanguage: locale,
    creativeWorkStatus: published ? 'Published' : 'Draft',
    ...(published ? { datePublished: published } : {}),
    dateModified: isPilotPublished(id) ? articlePublicationDate(id)! : reviewed,
    mainEntityOfPage: domain + pilotPath(id, locale),
    image: domain + (editorialPhotograph(`blog-pilot-${id}`)?.social[locale] ?? pilotAsset(`${id}-${locale}-social.jpg`)),
    author: { '@type': 'Organization', ...editorialAuthor },
    publisher: {
      '@type': 'Organization',
      name: 'Valentín Protección Integral',
      logo: {
        '@type': 'ImageObject',
        url: domain + '/brand/vpi/logo-horizontal.png',
      },
    },
    citation: sources.map((source) => source.url),
  };
  return (
    <BlueprintReferralProvider partner={partner}>
      <Header />
      <main>
        <article className={`${styles.article} ${styles[id]}`}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
            }}
          />
          <header className={styles.hero}>
            <div className={styles.topline}>
              <Link href={en ? '/en/blog' : '/blog'}>
                ← {en ? 'VPI journal' : 'Revista VPI'}
              </Link>
              <a
                href={withBlueprintReferral(
                  pilotPath(id, en ? 'es' : 'en'),
                  partner,
                )}
                hrefLang={en ? 'es' : 'en'}
              >
                {en ? 'Leer en español' : 'Read in English'} →
              </a>
            </div>
            <div className={styles.heroGrid}>
              <div>
                <p className={styles.eyebrow}>{p.category}</p>
                <h1>{p.title}</h1>
                <p className={styles.subtitle}>{p.subtitle}</p>
                <div className={styles.byline}>
                  <span>{en ? 'VPI editorial team' : 'Redacción VPI'}</span>
                  <span>
                    {en ? 'Sources reviewed' : 'Fuentes revisadas'}{' '}
                    <time dateTime={reviewed}>{date}</time>
                  </span>
                  {published ? (
                    <span>
                      {en ? 'Published' : 'Publicado'}{' '}
                      <time dateTime={published}>
                        {new Intl.DateTimeFormat(en ? 'en-GB' : 'es-ES', {
                          dateStyle: 'long',
                          timeZone: 'Europe/Madrid',
                        }).format(new Date(published))}
                      </time>
                    </span>
                  ) : (
                    <span>
                      {en
                        ? 'Draft · professional review pending'
                        : 'Borrador · revisión profesional pendiente'}
                    </span>
                  )}
                </div>
                <p className={styles.currencyNote}>{p.note}</p>
              </div>
              <figure>
                <Image
                  unoptimized={!editorialPhotograph(`blog-pilot-${id}`)}
                  src={editorialPhotograph(`blog-pilot-${id}`)?.src ?? pilotAsset(`${id}-hero.webp`)}
                  width={!editorialPhotograph(`blog-pilot-${id}`) && (isFourthArticle(id) || isSixthArticle(id)) ? 1440 : 1600}
                  height={!editorialPhotograph(`blog-pilot-${id}`) && (isFourthArticle(id) || isSixthArticle(id)) ? 810 : 1067}
                  priority
                  sizes="(max-width:760px) 100vw, 48vw"
                  alt={p.imageAlt}
                  className={styles.heroImage}
                />
                <figcaption>{p.imageCredit}</figcaption>
              </figure>
            </div>
          </header>
          <div className={styles.overview}>
            <span className={styles.eyebrow}>
              {en ? 'The useful starting point' : 'Por dónde empezar'}
            </span>
            {id === 'study' || id === 'latam' ? (
              <div>
                <p>{p.quick}</p>
                <StudyInsuranceLink article={id} placement="intro" locale={locale} />
              </div>
            ) : id === 'passport' ? (
              <div>
                <p>{p.quick}</p>
                <a href="#contratar">
                  {en ? 'What to have ready for a quote' : 'Qué preparar antes de pedir un presupuesto'}
                </a>
              </div>
            ) : p.quickLinks?.length ? (
              <div>
                <p>{p.quick}</p>
                <ul className="mt-4 space-y-3">
                  {p.quickLinks.map(({ href, label }) => (
                    <li key={href}><a className="font-bold underline" href={href}>{label}</a></li>
                  ))}
                </ul>
              </div>
            ) : <p>{p.quick}</p>}
          </div>
          {isSixthArticle(id) && id !== "nomad" && <SixthContact id={id} locale={locale} />}
          {id === 'passport' && <FourthContact id={id} locale={locale} />}
          <div className={styles.reading}>
            <aside className={styles.sidebar}>
              <nav aria-label={en ? 'On this page' : 'En este artículo'}>
                <p className={styles.eyebrow}>
                  {en ? 'In this guide' : 'En esta guía'}
                </p>
                <ol>
                  {p.sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.title}</a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={
                        isSixthArticle(id) ? '#sixth-tool'
                          : isFifthArticle(id) ? '#fifth-tool'
                          : isFourthArticle(id)
                          ? '#fourth-tool'
                          : decisionIds.includes(id)
                            ? '#decision-tool'
                            : id === 'corporate'
                              ? '#presupuesto'
                              : '#orientador'
                      }
                    >
                      {id === 'corporate'
                        ? en
                          ? 'Your budget'
                          : 'Tu presupuesto'
                        : en
                          ? 'Your planning tool'
                          : 'Tu orientador'}
                    </a>
                  </li>
                  <li>
                    <a href="#checklist">
                      {en ? 'Free checklist' : 'Checklist gratuita'}
                    </a>
                  </li>
                  <li>
                    <a href="#sources">
                      {en ? 'Sources and review' : 'Fuentes y revisión'}
                    </a>
                  </li>
                </ol>
              </nav>
            </aside>
            <div className={styles.body}>
              {p.sections.map((section, index) => (
                <section
                  className={styles.section}
                  id={section.id}
                  key={section.id}
                >
                  <p className={styles.eyebrow}>0{index + 1}</p>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                  {id === 'switch' && !en && section.id === 'fechas' && (
                    <p><a href="#herramienta">Preparar mi calendario de cambio de seguro</a></p>
                  )}
                  {en && id === 'funeral' && section.id === 'modalidades' && isPilotPublished('single') && (
                    <p>
                      <Link href={pilotPath('single', locale)}>
                        Compare single-premium funeral insurance with regular payments
                      </Link>
                    </p>
                  )}
                  {section.links?.filter(({ href }) => {
                    const target = (Object.keys(pilotRegistry) as PilotId[]).find(
                      (key) => pilotPath(key, locale) === href,
                    );
                    return !target || isPilotPublished(target);
                  }).map(({ href, label }) => (
                    <p key={href}>
                      {href.startsWith('#') ? (
                        <a className="font-bold underline" href={href}>{label}</a>
                      ) : (
                        <Link className="font-bold underline" href={href}>{label}</Link>
                      )}
                    </p>
                  ))}
                  {id === 'job' && section.id === 'familia' && (
                    <p>
                      <Link href={en ? '/en/blog/health-insurance-newborn-cover' : '/blog/seguros-salud-cubren-recien-nacidos'}>
                        {en ? "If you’ve just had a baby, check how to add your newborn to the policy." : "Si acabáis de tener un bebé, comprobad también cómo incluir al recién nacido en la póliza."}
                      </Link>
                    </p>
                  )}
                  {id === 'renewal' && section.id === 'cobertura' && (
                    <p>
                      <Link href={pilotPath('senior', locale)}>
                        {en ? "If you’re over 70 and considering a switch, check the joining age before cancelling your policy." : "Si tienes más de 70 años y estás pensando en cambiar, revisa la edad de entrada antes de cancelar tu seguro."}
                      </Link>
                    </p>
                  )}
                  {id === 'international' && section.id === 'mapa' && (
                    <p>
                      <Link href={pilotPath('passport', locale)}>
                        {en ? "If you already live in Spain without a NIE, find out what you can prepare with your passport." : "Si ya vives en España y aún no tienes NIE, consulta qué puedes preparar con tu pasaporte."}
                      </Link>
                    </p>
                  )}
                  {section.sources.length > 0 && (
                    <p className={styles.sourceRefs}>
                      {en ? 'Evidence' : 'Fuentes'}:{' '}
                      {section.sources.map((key, i) => (
                        <span key={key}>
                          {i > 0 ? ' · ' : ''}
                          <a href={`#source-${key}`}>
                            {pilotSources.find((s) => s.id === key)?.[locale]}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                  {isSixthArticle(id) && section.id === 'herramienta' && <SixthTool id={id} locale={locale}/>}
                  {isSixthArticle(id) && section.id === 'preguntas' && p.copyQuestions && <CopyQuestions locale={locale} title={en?'Questions you can copy':'Preguntas que puedes copiar'} items={p.copyQuestions}/>}
                  {isFifthArticle(id) && section.id === 'herramienta' && <FifthTool id={id} locale={locale}/>}
                  {isFifthArticle(id) && section.id === 'preguntas' && p.copyQuestions && <CopyQuestions locale={locale} title={en?'Questions you can copy':'Preguntas que puedes copiar'} items={p.copyQuestions}/>}
                  {isFourthArticle(id) && section.id === 'herramienta' && (
                    <FourthTool id={id} locale={locale} />
                  )}
                  {isFourthArticle(id) &&
                    section.id === 'preguntas' &&
                    p.copyQuestions && (
                      <CopyQuestions
                        locale={locale}
                        title={
                          en
                            ? 'Questions you can copy'
                            : 'Preguntas que puedes copiar'
                        }
                        items={p.copyQuestions}
                      />
                    )}
                  {id === 'latam' && section.id === 'centros' && (
                    <>
                      <ProgrammeList
                        articleId={id}
                        checkedAt="2026-12-09"
                        programmes={educationProgrammes.filter(
                          (p) =>
                            p.id === 'kors-logistica' ||
                            p.id === 'albali-electricidad',
                        )}
                        locale={locale}
                      />
                      <FourthContact id={id} locale={locale} />
                    </>
                  )}
                  {((isFifthArticle(id) && section.id === fifthTableSections[id]) ||
                    ((isSixthArticle(id) || isFourthArticle(id)) && section.id === 'comparar') ||
                    (id === 'study' && index === 0) ||
                    (id === 'insurance' && section.id === 'viaje-o-salud') ||
                    ([
                      'senior',
                      'property',
                      'corporate',
                      'copays',
                      'life',
                      'renewal',
                    ].includes(id) &&
                      section.id === 'comparar')) &&
                    p.tableRows &&
                    p.tableHeaders &&
                    p.tableTitle && (
                      <EvidenceTable
                        title={p.tableTitle}
                        headers={p.tableHeaders}
                        rows={p.tableRows}
                      />
                    )}
                  {id === 'life' && section.id === 'necesidades' && (
                    <ProtectionDiagram locale={locale} />
                  )}
                  {id === 'renewal' && section.id === 'tramite' && (
                    <RenewalTimeline locale={locale} />
                  )}
                  {((id === 'copays' && section.id === 'simulador') ||
                    (id === 'life' && section.id === 'calculadora') ||
                    (id === 'renewal' && section.id === 'planificador')) && (
                    <div id="decision-tool">
                      {id === 'copays' ? (
                        <CopayComparator locale={locale} />
                      ) : id === 'life' ? (
                        <LifeCalculator locale={locale} />
                      ) : (
                        <RenewalPlanner locale={locale} />
                      )}
                    </div>
                  )}
                  {p.copyQuestions &&
                    ((id === 'copays' && section.id === 'proteccion') ||
                      (id === 'life' && section.id === 'revisar') ||
                      (id === 'renewal' && section.id === 'documentos')) && (
                      <CopyQuestions
                        locale={locale}
                        title={
                          en
                            ? 'Questions to copy before discussing your options'
                            : 'Preguntas para copiar antes de consultar opciones'
                        }
                        items={p.copyQuestions}
                      />
                    )}
                  {id === 'study' && section.id === 'centros' && (
                    <div className={styles.partnerGrid}>
                      {educationPartners.map((centre) => (
                        <section
                          className={styles.partner}
                          key={centre.id}
                          data-centre={centre.id}
                        >
                          <p className={styles.eyebrow}>
                            {en ? 'VPI collaborator' : 'Colaborador de VPI'}
                          </p>
                          <h3>{centre.name}</h3>
                          <p>{centre.location[locale]}</p>
                          <p>{centre.description[locale]}</p>
                          <PilotTrackedLink
                            id={id}
                            locale={locale}
                            event={`partner_${centre.id}`}
                            href={centre.url}
                            sponsored
                          >
                            {en
                              ? 'Visit the official website'
                              : 'Visitar la web oficial'}{' '}
                            →
                          </PilotTrackedLink>
                          <PilotTrackedLink
                            id="study"
                            locale={locale}
                            event="contact_training"
                            className={styles.partnerCta}
                            href={buildWhatsAppHref(
                              (en
                                ? `Hello, I am reading VPI’s study choices in Spain guide. I would like guidance on ${centre.name} programmes and help contacting the provider.`
                                : `Hola, estoy leyendo la guía de formación en España de VPI. Me gustaría recibir orientación sobre programas de ${centre.name} y que me ayudéis a contactar con el centro.`) +
                                (partner ? ` ${referralPartnerName(partner)}.` : ''),
                            )}
                          >
                            {en
                              ? 'Ask VPI about this collaborator'
                              : 'Consultar este colaborador con VPI'}{' '}
                            →
                          </PilotTrackedLink>
                          <ProgrammeList
                            programmes={educationProgrammes.filter(
                              (p) => p.partner === centre.id,
                            )}
                            locale={locale}
                          />
                          <p className={styles.small}>
                            {en
                              ? 'You choose whether to contact the centre. VPI does not send your data automatically.'
                              : 'Tú decides si contactas con el centro. VPI no envía tus datos automáticamente.'}
                          </p>
                        </section>
                      ))}
                    </div>
                  )}
                  {id === 'insurance' && section.id === 'antes-de-viajar' && (
                    <section
                      className={styles.timeline}
                      aria-label={practicalResources[locale].timelineTitle}
                    >
                      <h3>{practicalResources[locale].timelineTitle}</h3>
                      <ol>
                        {practicalResources[locale].timeline.map(
                          ([title, text]) => (
                            <li key={title}>
                              <strong>{title}</strong>
                              <p>{text}</p>
                            </li>
                          ),
                        )}
                      </ol>
                    </section>
                  )}
                  {((id === 'insurance' && section.id === 'perfiles') ||
                    (id === 'study' && section.id === 'elegir') ||
                    ((id === 'senior' || id === 'property') &&
                      section.id === 'comparar')) && (
                    <PracticalTool id={id} locale={locale} />
                  )}
                  {id === 'corporate' && section.id === 'presupuesto' && (
                    <BusinessBudgetCalculator locale={locale} />
                  )}
                  {((id === 'senior' && section.id === 'continuidad') ||
                    (id === 'property' && section.id === 'hipoteca') ||
                    (id === 'corporate' && section.id === 'propuesta')) && (
                    <CopyQuestions
                      locale={locale}
                      title={
                        en
                          ? 'Questions to copy before requesting a proposal'
                          : 'Preguntas para copiar antes de pedir propuesta'
                      }
                      items={[...batchQuestions[id][locale]]}
                    />
                  )}
                  {id === 'study' && section.id === 'presupuesto' && (
                    <BudgetCalculator locale={locale} />
                  )}
                  {((id === 'insurance' && section.id === 'fechas') ||
                    (id === 'study' && section.id === 'antes-de-pagar')) && (
                    <CopyQuestions
                      locale={locale}
                      title={
                        id === 'insurance'
                          ? practicalResources[locale].insuranceTitle
                          : practicalResources[locale].studyTitle
                      }
                      items={[
                        ...(id === 'insurance'
                          ? practicalResources[locale].insuranceQuestions
                          : practicalResources[locale].studyQuestions),
                      ]}
                    />
                  )}
                </section>
              ))}
              <PilotChecklist
                id={id}
                locale={locale}
                title={p.checklistTitle}
                items={p.checklist}
                download={pilotAsset(`${id}-${locale}.pdf`)}
              />
              <section className={styles.faq}>
                <h2>
                  {en
                    ? 'Questions before your next step'
                    : 'Antes de dar el siguiente paso'}
                </h2>
                {p.faq.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </section>
              <section className={styles.closing}>
                <h2>{p.closingTitle}</h2>
                <p>{p.closing}</p>
                {isSixthArticle(id) ? <SixthContact id={id} locale={locale}/> : isFifthArticle(id) ? <FifthContact id={id} locale={locale}/> : isFourthArticle(id) ? (
                  <FourthContact id={id} locale={locale} />
                ) : (
                  <>
                    {[
                      'senior',
                      'property',
                      'corporate',
                      'copays',
                      'life',
                      'renewal',
                    ].includes(id) && (
                      <>
                        <EmailContact
                          locale={locale}
                          context={
                            id === 'corporate'
                              ? 'business'
                              : id === 'property'
                                ? 'home'
                                : 'insurance'
                          }
                          partner={partner}
                        />
                        <PilotTrackedLink
                          id={id}
                          locale={locale}
                          event="contact_insurance"
                          href={buildWhatsAppHref(
                            (en
                              ? `Hello, I am reading VPI’s guide: ${p.title}. I would like personalised guidance.`
                              : `Hola, estoy leyendo la guía de VPI: ${p.title}. Me gustaría recibir asesoramiento.`) +
                              (partner ? ` ${referralPartnerName(partner)}.` : ''),
                          )}
                        >
                          {en
                            ? 'Discuss this with VPI on WhatsApp'
                            : 'Consultar esta guía con VPI por WhatsApp'}{' '}
                          →
                        </PilotTrackedLink>
                      </>
                    )}
                    <PilotTrackedLink
                      id={id}
                      locale={locale}
                      event="contact_insurance"
                      className={styles.primary}
                      href={
                        id === 'copays'
                          ? en
                            ? '/en/insurance/health'
                            : '/seguros/salud'
                          : id === 'life'
                            ? en
                              ? '/en/contact'
                              : '/contacto'
                            : id === 'corporate'
                              ? en
                                ? '/en/business/health-insurance'
                                : '/empresas/salud'
                              : id === 'property'
                                ? en
                                  ? '/en/contact'
                                  : '/contacto'
                                : en
                                  ? '/en/foreigners'
                                  : '/extranjeros'
                      }
                    >
                      {id === 'copays'
                        ? en
                          ? 'Explore health insurance options'
                          : 'Consultar mis presupuestos de salud'
                        : id === 'life'
                          ? en
                            ? 'Ask about family protection'
                            : 'Consultar protección familiar'
                          : id === 'corporate'
                            ? en
                              ? 'Request a company proposal'
                              : 'Solicitar propuesta empresarial'
                            : id === 'property'
                              ? en
                                ? 'Ask about home insurance'
                                : 'Consultar seguro de hogar'
                              : en
                                ? 'Prepare an insurance enquiry'
                                : 'Preparar mi consulta de seguro'}{' '}
                      →
                    </PilotTrackedLink>
                  </>
                )}
              </section>
              <section id="sources" className={styles.sources}>
                <h2>{en ? 'Sources and review' : 'Fuentes y revisión'}</h2>
                <p>
                  {en ? 'Sources checked on' : 'Fuentes consultadas el'} {date}.{' '}
                  {isSixthArticle(id) || isFourthArticle(id) ||
                  [
                    'senior',
                    'property',
                    'corporate',
                    'copays',
                    'life',
                    'renewal',
                  ].includes(id)
                    ? en
                      ? 'Public information and terms can change. Compare the applicable offer, contract and official rules before making a decision.'
                      : 'La información pública y las condiciones pueden cambiar. Contrasta la oferta, el contrato y las normas aplicables antes de decidir.'
                    : en
                      ? 'Provider catalogues may change. Check the current programme and official instructions before acting.'
                      : 'Los catálogos pueden cambiar. Confirma la ficha actual del programa y las instrucciones oficiales antes de actuar.'}
                </p>
                <ul>
                  {sources.map((source) => (
                    <li key={source.id} id={`source-${source.id}`}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {source[locale]}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
              <nav
                className={styles.related}
                aria-label={en ? 'Related reading' : 'Lecturas relacionadas'}
              >
                <h3>
                  {en ? 'Keep preparing' : 'Sigue preparando tu decisión'}
                </h3>
                {isSixthArticle(id) ? <SixthRelated id={id} locale={locale}/> : isFifthArticle(id) ? <Link href={pilotPath(id==='mortgage'?'life':id==='single'?'funeral':id==='landlord'?'property':'insurance',locale)}>{en?'Explore the related practical guide':'Consultar la guía práctica relacionada'} →</Link> : isFourthArticle(id) ? (
                  <FourthRelated id={id} locale={locale} />
                ) : id === 'life' ? (
                  <>
                    <Link
                      href={
                        en
                          ? '/en/blog/types-of-life-insurance'
                          : '/blog/tipos-de-seguros-de-vida'
                      }
                    >
                      {en
                        ? 'Types of life insurance: risk, savings and purpose'
                        : 'Tipos de seguros de vida: riesgo, ahorro y finalidad'}{' '}
                      →
                    </Link>
                    {!en && (
                      <Link href="/blog/seguro-de-vida-riesgo-que-es">
                        Qué es un seguro de vida riesgo →
                      </Link>
                    )}
                  </>
                ) : (
                  <>
                    <Link
                      href={pilotPath(
                        id === 'insurance' ? 'study' : 'insurance',
                        locale,
                      )}
                    >
                      {
                        getPilotArticle(
                          id === 'insurance' ? 'study' : 'insurance',
                          locale,
                        ).title
                      }{' '}
                      →
                    </Link>
                    {id === 'study' ? (
                      <StudyInsuranceLink article="study" placement="related" locale={locale}>
                        {studyRequirements} →
                      </StudyInsuranceLink>
                    ) : (
                      <Link href={en ? '/en/visa-health-insurance/student-visa' : '/visados/seguro-medico/estudios'}>
                        {studyRequirements} →
                      </Link>
                    )}
                    <Link
                      href={
                        en
                          ? '/en/visa-health-insurance/non-lucrative-residence'
                          : '/visados/seguro-medico/residencia-no-lucrativa'
                      }
                    >
                      {en
                        ? 'Health insurance for non-lucrative residence'
                        : 'Seguro para residencia no lucrativa'}{' '}
                      →
                    </Link>
                  </>
                )}
                {!isSixthArticle(id) && !isFourthArticle(id) && (
                  <FourthPublishedLinks id={id} locale={locale} />
                )}
                {(['copays', 'life', 'renewal'] as const)
                  .filter(
                    (related) => !isSixthArticle(id) && related !== id && isPilotPublished(related),
                  )
                  .map((related) => (
                    <Link key={related} href={pilotPath(related, locale)}>
                      {getPilotArticle(related, locale).title} →
                    </Link>
                  ))}
                {en && !isSixthArticle(id) && id !== 'life' && (
                  <Link href="/en/blog/moving-usa-spain-documents-insurance">
                    Moving from the USA: organising the document sequence →
                  </Link>
                )}
              </nav>
            </div>
          </div>
        </article>
      </main>
      <Footer partner={partner === 'gottalovespain' ? partner : undefined} />
    </BlueprintReferralProvider>
  );
}

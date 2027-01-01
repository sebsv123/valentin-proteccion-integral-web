import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Heart, HandHeart, Phone } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { StickyWhatsApp } from '@/components/sticky-whatsapp';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { buildWhatsAppHref } from '@/lib/products';
import { siteConfig } from '@/lib/site-config';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import FaqSchema from '@/components/FaqSchema';
import GoogleReviewsWidget from '@/components/GoogleReviewsWidget';

const title = 'Seguros para personas mayores en Madrid | Salud y decesos';
const description = '¿Buscas atención médica o quieres prever los gastos del funeral? Revisa por separado el seguro de salud, el de decesos y la asistencia en casa.';
const canonical = 'https://valentinproteccionintegral.com/para/seniors';
const photo = '/images/products/salud-senior.webp';
const alt = 'Dos personas mayores caminando con bastones';
const image = { url: new URL(photo, canonical).href, alt, width: 640, height: 640 };

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: siteConfig.legalOwner.displayName }],
  publisher: siteConfig.brand.name,
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: siteConfig.brand.name,
    locale: 'es_ES',
    type: 'website',
    images: [image],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
  alternates: {
    canonical,
    languages: { es: canonical, en: 'https://valentinproteccionintegral.com/en/for/seniors', 'x-default': canonical },
  },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Orientación sobre seguros para personas mayores en Madrid',
  provider: { '@id': 'https://valentinproteccionintegral.com/#organization' },
  areaServed: ['Madrid', 'Boadilla del Monte', 'Majadahonda', 'Pozuelo de Alarcón', 'Las Rozas'],
  description,
};

const options = [
  {
    icon: Heart,
    short: 'Ver salud',
    title: 'Quiero acceder a atención médica',
    copy: 'Comprueba si tus médicos y centros están en el cuadro de la modalidad. Compara los copagos y pregunta si incluye pruebas, cirugía u hospitalización.',
    href: '/seguros/salud/senior',
    action: 'Revisar el seguro de salud para mayores',
  },
  {
    icon: HandHeart,
    short: 'Ver decesos',
    title: 'Quiero prever los gastos del funeral',
    copy: 'Compara el capital asegurado con los servicios funerarios previstos en tu localidad. Revisa cómo se paga la prima y si incluye traslado o repatriación.',
    href: '/seguros/decesos',
    action: 'Revisar el seguro de decesos',
  },
];

const faqs = [
  {
    q: '¿Puedo consultar opciones para un familiar?',
    a: 'Sí. Para empezar basta con indicar qué necesitas resolver. Evita enviar informes médicos, documentos de identidad o datos de otra persona por WhatsApp.',
  },
  {
    q: '¿Qué pasa si ya tengo un seguro?',
    a: 'Comprueba primero qué servicios tienes contratados. Si quieres cambiar, revisa el vencimiento y el plazo de aviso de tu póliza actual. Confirma la aceptación, las exclusiones y la fecha de inicio de la nueva antes de tomar una decisión.',
  },
  {
    q: '¿La asistencia en casa incluye cuidados personales?',
    a: 'Una visita médica, la ayuda doméstica y los cuidados personales son servicios distintos. Comprueba qué tareas recoge la póliza, quién las presta, durante cuánto tiempo y si requieren autorización.',
  },
  {
    q: '¿El seguro de decesos paga cualquier gasto del funeral?',
    a: 'La aseguradora presta los servicios pactados dentro de los límites del contrato. Revisa el capital y pide un desglose de las partidas incluidas y de los extras que podrían quedar a cargo de la familia.',
  },
];

export const dynamic = 'force-static';

export default function SeniorsPage() {
  const wCotiza = buildWhatsAppHref('Hola, me gustaría recibir orientación sobre seguros para personas mayores.');
  const { contact } = siteConfig;
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Inicio', url: '/' }, { name: 'Mayores', url: '/para/seniors' }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <FaqSchema faqs={faqs} locale="es" />
      <Header />
      <main className="bg-white">
        <section className="bg-stone-50 pt-12 pb-12">
          <div className="container-shell grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="kicker">Orientación para familias</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-stone-800 sm:text-5xl">
                Seguros para personas mayores en Madrid
              </h1>
              <p className="mt-5 text-xl leading-relaxed text-stone-700">
                ¿Buscas atención médica o quieres dejar previsto el funeral? Puedes consultar las opciones para ti o para un familiar.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                {options.map(option => (
                  <Link key={option.href} href={option.href} className="btn-secondary">
                    {option.short}
                    <ArrowRight aria-hidden="true" className="h-5 w-5" />
                  </Link>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a href={`tel:${contact.phoneHref}`} className="inline-flex items-center gap-2 text-lg font-semibold text-emerald-800 underline">
                  <Phone aria-hidden="true" className="h-5 w-5" /> {contact.phone}
                </a>
                <WhatsAppButton href={wCotiza} location="seniors-hero" className="btn-whatsapp !bg-emerald-800">
                  Consultar por WhatsApp
                </WhatsAppButton>
              </div>
            </div>
            <Image src={photo} alt={alt} width={640} height={640} priority className="h-auto w-full rounded-2xl object-cover shadow-lg" />
          </div>
        </section>

        <section className="container-shell py-14" aria-labelledby="senior-options">
          <h2 id="senior-options" className="section-title">Qué comprobar en cada seguro</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {options.map(option => (
              <article key={option.href} className="flex flex-col items-start rounded-2xl bg-stone-50 p-7">
                <option.icon aria-hidden="true" className="h-9 w-9 text-emerald-700" />
                <h3 className="mt-4 text-2xl font-bold text-stone-800">{option.title}</h3>
                <p className="my-4 flex-1 text-lg leading-relaxed text-stone-700">{option.copy}</p>
                <Link href={option.href} className="text-lg font-semibold text-emerald-800 underline">{option.action}</Link>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            Si lo que quieres es dejar dinero a tus beneficiarios, revisa el <Link href="/blog/tipos-de-seguros-de-vida" className="font-semibold underline">seguro de vida</Link>.
            Comprueba qué capital se pagaría y en qué supuestos.
          </p>
        </section>

        <section className="bg-stone-50 py-14" aria-labelledby="senior-questions">
          <div className="container-shell">
            <h2 id="senior-questions" className="section-title">Preguntas antes de decidir</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {faqs.map(item => (
                <div key={item.q} className="rounded-xl border border-stone-200 bg-white p-6">
                  <h3 className="mb-2 text-xl font-bold text-stone-800">{item.q}</h3>
                  <p className="text-lg leading-relaxed text-stone-700">{item.a}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-stone-700">
              Consulta el alcance del servicio funerario en el <a href="https://www.boe.es/buscar/act.php?id=BOE-A-1980-22501#acientoseisbis" className="underline">artículo 106 bis de la Ley de Contrato de Seguro</a>.
            </p>
          </div>
        </section>

        <section className="container-shell grid items-center gap-10 py-14 lg:grid-cols-2">
          <Image src="/images/rosa_y_sebastian.jpeg" alt="Rosa Valentín y Sebastián Sifontes Valentín" width={896} height={1195} className="w-full rounded-2xl object-cover" />
          <div>
            <h2 className="section-title">Consulta con Rosa y Sebastián</h2>
            <p className="mt-4 text-lg leading-relaxed text-stone-700">
              Cuéntanos qué quieres resolver. Te explicaremos qué opciones podemos ofrecerte y qué condiciones conviene comprobar en la propuesta.
            </p>
            <ul className="my-6 space-y-3 text-stone-700">
              {siteConfig.coFounders.map(person => (
                <li key={person.dgsfpCode}>
                  <strong>{person.displayName}</strong> · {person.insurerRelationship} · DGSFP {person.dgsfpCode}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <WhatsAppButton href={wCotiza} location="seniors-cta-final" className="btn-whatsapp !bg-emerald-800">Hablar con Rosa</WhatsAppButton>
              <a href={`tel:${contact.phoneHref}`} className="btn-secondary">Llamar al {contact.phone}</a>
            </div>
            <p className="mt-5 text-stone-700">
              También puedes <WhatsAppLink href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="underline">escribirnos sin mensaje previo</WhatsAppLink> o
              {' '}consultar las <Link href="/garantias" className="underline">garantías de atención de VPI</Link>.
            </p>
          </div>
        </section>
        <GoogleReviewsWidget title="Opiniones de clientes de VPI" />
      </main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}

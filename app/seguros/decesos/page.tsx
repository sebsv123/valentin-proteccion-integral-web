import { corporateSocialImage } from '@/lib/social-image';
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import { buildWhatsAppHref } from "@/lib/products";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { FAQChat } from "@/components/faq-chat";
import GuaranteeBadge from "@/components/GuaranteeBadge";
import GarantiasSection from "@/components/GarantiasSection";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";
import { Sparkles, CheckCircle2, Clock, Shield, Heart, Users, Umbrella, FileCheck, Award, TrendingUp, Phone, HandHeart } from "lucide-react";
import { AnswerFirstSection } from "@/components/answer-first-section";

const searchCopy = {
  title: "Seguro de decesos en Madrid y gestión del sepelio | VPI",
  description:
    "Consulta qué gestiones del sepelio puede cubrir un seguro de decesos en Madrid y revisa con VPI las carencias y condiciones de cada póliza.",
};

export const metadata: Metadata = {
  ...searchCopy,
  keywords: [
    "seguro decesos Madrid",
    "seguro gastos sepelio Madrid",
    "seguro fallecimiento Madrid",
    "protección familiar decesos",
    "capital de sepelio Madrid",
    "seguro entierro Madrid",
  ],
  authors: [{ name: "Rosa Valentín" }],
  publisher: "Valentín Protección Integral",
  openGraph: {
    images: [corporateSocialImage],
    ...searchCopy,
    url: "https://valentinproteccionintegral.com/seguros/decesos",
    siteName: "Valentín Protección Integral",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    images: [corporateSocialImage],
    card: "summary_large_image",
    ...searchCopy,
  },
  alternates: {
    canonical: "https://valentinproteccionintegral.com/seguros/decesos",
    languages: { es: "https://valentinproteccionintegral.com/seguros/decesos", en: "https://valentinproteccionintegral.com/en/insurance/funeral-insurance", 'x-default': "https://valentinproteccionintegral.com/seguros/decesos" },
  },
};


const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Seguro de Decesos Madrid - Valentín Protección Integral",
  "provider": { "@id": "https://valentinproteccionintegral.com/#organization" },
  "areaServed": ["Madrid", "Boadilla del Monte", "Majadahonda", "Pozuelo de Alarcón", "Las Rozas"],
  "description": "Seguro de decesos con servicio funerario y gestión según el capital y las coberturas de la póliza."
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Qué es exactamente un seguro de decesos?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Es un seguro que puede cubrir el servicio funerario y la gestión administrativa cuando fallece una persona, según el capital y las coberturas de la póliza. Tu familia debe contactar con la aseguradora para activar el servicio."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto cuesta?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "El precio depende de la edad, el capital, la modalidad y las coberturas contratadas. Te facilitamos un presupuesto sujeto a las condiciones de la aseguradora."
      }
    },
    {
      "@type": "Question",
      "name": "¿Tengo que rellenar un cuestionario de salud?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "La contratación y cualquier cuestionario o requisito de salud dependen del producto y de la aceptación de la aseguradora. Te explicamos las condiciones antes de contratar."
      }
    },
    {
      "@type": "Question",
      "name": "¿Y si fallezco fuera de Madrid?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "El traslado o la repatriación dependen de la modalidad y de las garantías contratadas; revisamos sus límites y condiciones antes de contratar."
      }
    },
    {
      "@type": "Question",
      "name": "¿Puedo contratarlo para mis padres?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Puede contratarse para familiares cuando cumplen las condiciones del producto y de aceptación de la aseguradora. Revisamos la edad, residencia y capital antes de confirmar la solicitud."
      }
    }
  ]
};

export const dynamic = "force-static";

export default function DecesosPage() {
  const wCotiza = buildWhatsAppHref("Hola, me gustaría consultar el servicio funerario, el capital y las modalidades del seguro de decesos.");

  return (
    <>
      <BreadcrumbSchema items={[{name:"Inicio",url:"/"},{name:"Seguros",url:"/seguros"},{name:"Decesos",url:"/seguros/decesos"}]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}} />
      <Header />
      <main className="min-h-screen bg-white">
        
        {/* HERO — Limpio, elegante, sobrio */}
        <section className="relative pt-8 sm:pt-24 pb-20 bg-slate-50/50 overflow-hidden">
          {/* Halo sutil */}
          <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-gradient-radial from-indigo-100/40 via-slate-100/20 to-transparent blur-3xl pointer-events-none" />
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-6xl relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left: Content */}
              <div>
                {/* Guarantee Badge */}
                <div className="mb-5 sm:mb-8">
                  <GuaranteeBadge type="decesos" />
                </div>
                
                {/* H1 claro */}
                <h1 className="text-[48px] sm:text-[56px] lg:text-[64px] font-bold text-slate-900 leading-[0.95] tracking-tight mb-6">
                  Seguro de decesos en Madrid
                </h1>
                
                {/* Subheadline emocional */}
                <p className="text-lg sm:text-2xl text-slate-600 leading-relaxed mb-6 sm:mb-10 max-w-lg">
                  ¿Qué servicio funerario quieres prever y qué capital necesitas? Te ayudamos a revisar los servicios incluidos, la forma de pago y la asistencia que podría recibir tu familia.
                </p>
                
                <nav aria-label="Asistencia o contratación" className="mb-6 grid gap-3">
                  <a href="#asistencia-fallecimiento" className="rounded-xl border border-slate-300 bg-white p-4 font-semibold text-slate-900 !underline underline-offset-4">
                    Necesito asistencia por un fallecimiento
                  </a>
                  <Link href="/seguros/decesos/familias" className="rounded-xl bg-indigo-50 p-4 font-semibold text-indigo-900 !underline underline-offset-4">
                    Quiero solicitar un presupuesto para mi familia
                  </Link>
                </nav>
                <p className="mb-3 text-sm text-slate-700">Para consultas comerciales con VPI</p>
                {/* CTAs */}
                <div className="flex flex-wrap gap-4 mb-10">
                  <WhatsAppButton 
                    href={wCotiza}
                    location="decesos-hero"
                    className="group inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:shadow-indigo-600/30 hover:-translate-y-0.5"
                  >
                    Hablar por WhatsApp
                  </WhatsAppButton>
                  <a 
                    href="tel:603448765"
                    className="inline-flex items-center gap-2 bg-white text-slate-700 px-8 py-4 rounded-xl text-lg font-medium border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all"
                  >
                    <Phone className="w-5 h-5" />
                    603 44 87 65
                  </a>
                </div>
                
                {/* Trust pills */}
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                    Gastos y capital según póliza
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm">
                    <HandHeart className="w-4 h-4 text-indigo-500" />
                    Trámites según contrato
                  </span>
                </div>
              </div>
              
              {/* Right: Imagen serena */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/40 to-slate-100/20 rounded-3xl blur-2xl transform scale-95" />
                <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100">
                  <Image
                    src="/images/products/decesos-hero.webp"
                    alt="Acompañamiento familiar con dignidad y previsión"
                    width={600}
                    height={500}
                    className="w-full h-auto object-cover object-[center_30%]"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <AnswerFirstSection
          eyebrow="Respuesta rápida"
          title="Qué cubre un seguro de decesos"
          answer="La aseguradora presta los servicios funerarios pactados cuando fallece la persona asegurada, dentro de los límites del contrato. Revisa qué incluye el servicio en tu localidad y qué gastos quedarían a cargo de la familia."
          facts={[
            'Pide el desglose del sepelio y comprueba si incluye el velatorio, la inhumación o la incineración que prefieres.',
            'Compara el coste previsto con la suma asegurada y pregunta cómo se actualiza el capital.',
            'Comprueba desde qué fecha empieza cada garantía y si se aplica alguna carencia.',
            'Si necesitas repatriación, confirma por escrito si está incluida, a qué destino y con qué límites.',
          ]}
          links={[
            { label: 'Revisar un presupuesto funerario', href: '/blog/cuanto-cuesta-funeral-espana' },
            { label: 'Comparar accidentes y decesos', href: '/seguros/accidentes-decesos' },
            { label: 'Ver opciones para mayores', href: '/para/seniors' },
          ]}
        />

        {/* MENSAJE PRINCIPAL — Qué resuelve */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-4xl text-center">
            <h2 className="text-[32px] sm:text-[40px] font-bold text-slate-900 leading-tight mb-6">
              ¿Qué ocurre si el servicio cuesta menos que el capital asegurado?
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Si la aseguradora presta el servicio y su coste es inferior a la suma asegurada, la diferencia corresponde
              al tomador del seguro o, en su defecto, a los herederos. Pide el detalle de los gastos para comprobarlo.{' '}
              <a href="https://www.boe.es/buscar/act.php?id=BOE-A-1980-22501#acientoseisbis" className="text-indigo-700 !underline underline-offset-4">
                Artículo 106 bis de la Ley de Contrato de Seguro
              </a>.
            </p>
          </div>
        </section>

        {/* BENEFICIOS — 4 cards claras */}
        <section className="py-24 bg-slate-50/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-[36px] sm:text-[40px] font-bold text-slate-900 leading-tight mb-4">
                Cómo comparar las modalidades de pago
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  icon: Umbrella, 
                  title: "Prima periódica",
                  desc: "Pregunta cada cuánto pagarías y cómo puede cambiar el importe de los próximos recibos."
                },
                { 
                  icon: HandHeart, 
                  title: "Prima única",
                  desc: "Si prefieres un pago inicial, confirma qué servicio cubre y si podrían exigirse aportaciones adicionales."
                },
                { 
                  icon: Shield, 
                  title: "Capital equivalente",
                  desc: "Para comparar dos propuestas, utiliza la misma localidad, el mismo capital y servicios equivalentes."
                },
                { 
                  icon: FileCheck, 
                  title: "Coste total",
                  desc: "Compara los pagos durante el mismo periodo. Distingue los importes garantizados de las estimaciones."
                },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center mb-6">
                    <item.icon className="w-7 h-7 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COBERTURAS — Sección ordenada */}
        <section id="asistencia-fallecimiento" tabIndex={-1} className="scroll-mt-24 py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-[36px] sm:text-[40px] font-bold text-slate-900 leading-tight mb-4">
                Si ya tienes seguro, ¿a quién debes llamar?
              </h2>
              <p className="text-lg text-slate-600">
                Ante un fallecimiento, llama al teléfono de asistencia de tu aseguradora que figura en la póliza. Antes de encargar servicios, pregunta qué puede organizar y qué documentación necesita. El equipo comercial de VPI no es una central de asistencia funeraria.
              </p>
            </div>
            
            <div className="grid min-[520px]:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { icon: Heart, title: "Sepelio", desc: "¿Qué servicios puede organizar la aseguradora en tu localidad?" },
                { icon: Umbrella, title: "Repatriación", desc: "Si está incluida, ¿quién coordina el traslado internacional?" },
                { icon: Users, title: "Traslado funerario", desc: "¿Qué trayectos dentro de España están previstos?" },
                { icon: FileCheck, title: "Trámites", desc: "¿Qué gestiones realiza la aseguradora y cuáles corresponden a la familia?" },
                { icon: Shield, title: "Prestador", desc: "¿Qué funerarias puedes elegir según el contrato?" },
                { icon: Clock, title: "Asistencia", desc: "¿Cómo se solicita ayuda si el fallecimiento ocurre durante un viaje?" },
              ].map((item, i) => (
                <div key={i} className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                  <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center mb-4 shadow-sm">
                    <item.icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EQUIPO — Foto protagonista, acompañamiento */}
        <section className="py-24 bg-slate-50/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/40 to-transparent rounded-3xl blur-2xl transform scale-95" />
                <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100">
                  <Image
                    src="/images/rosa_y_sebastian.jpeg"
                    alt="Rosa y Sebastián - Tu apoyo en momentos difíciles"
                    width={500}
                    height={500}
                    className="w-full h-auto object-cover object-[center_20%]"
                    priority
                    style={{ aspectRatio: '1/1' }}
                  />
                </div>
              </div>
              
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium mb-6">
                  <HandHeart className="w-4 h-4" />
                  Acompañamiento real
                </div>
                
                <h2 className="text-[36px] sm:text-[40px] font-bold text-slate-900 leading-tight mb-6">
                  Rosa y Sebastián
                </h2>
                
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  Como agente exclusivo de seguros, VPI te ayuda a entender el presupuesto y las condiciones.
                  La aseguradora coordina los servicios contratados. Si estás valorando pagar de una vez, puedes{' '}
                  <Link href="/blog/seguro-decesos-prima-unica" className="text-indigo-700 !underline underline-offset-4">
                    comparar dos propuestas de prima única
                  </Link>.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                    </div>
                    <span className="text-slate-700">Orientación para familias</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-indigo-600" />
                    </div>
                    <span className="text-slate-700">DGSFP: C012479234434D</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-indigo-600" />
                    </div>
                    <span className="text-slate-700">Gestión y asistencia según garantías contratadas</span>
                  </div>
                </div>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm">
                  <span className="font-semibold text-slate-900">NIF:</span> 79234434D
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GARANTÍAS — Honestidad y transparencia */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-[36px] sm:text-[40px] font-bold text-slate-900 leading-tight mb-4">
                Cómo te ayudamos en VPI
              </h2>
              <p className="text-lg text-slate-600">
                Revisamos contigo las condiciones de la propuesta antes de contratar.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  icon: Award, 
                  title: "Honestidad", 
                  desc: "Identificamos las exclusiones y los límites que pueden afectar al servicio."
                },
                { 
                  icon: Users, 
                  title: "Transparencia", 
                  desc: "Distinguimos el precio de la prima del capital disponible para el sepelio."
                },
                { 
                  icon: HandHeart, 
                  title: "Acompañamiento humano", 
                  desc: "Te indicamos dónde encontrar el teléfono de asistencia para compartirlo con tu familia."
                },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6 mx-auto">
                    <item.icon className="w-8 h-8 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL — Suave, claro, directo */}
        <section className="relative py-24 bg-slate-50/50 overflow-hidden">
          {/* Halo sutil */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-radial from-indigo-100/40 via-slate-100/20 to-transparent blur-3xl pointer-events-none" />
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-4xl relative z-10 text-center">
            <h2 className="text-[40px] sm:text-[48px] font-bold text-slate-900 leading-tight mb-6">
              ¿Quieres revisar una propuesta de decesos?
            </h2>
            
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Indícanos la localidad del sepelio y los servicios que quieres comparar.
              <br />
              No envíes documentos personales ni información médica por WhatsApp.
            </p>
            
            <WhatsAppButton 
              href={wCotiza}
              location="decesos-cta-final"
              className="group inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-xl text-xl font-semibold transition-all shadow-xl shadow-indigo-600/20 hover:shadow-2xl hover:shadow-indigo-600/30 hover:-translate-y-1"
            >
              Hablar por WhatsApp
            </WhatsAppButton>
            
            {/* Badges finales */}
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                Gastos y capital según póliza
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm shadow-sm">
                <HandHeart className="w-4 h-4 text-indigo-500" />
                Trámites según contrato
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm shadow-sm">
                <Shield className="w-4 h-4 text-indigo-500" />
                DGSFP verificado
              </div>
            </div>
            
            <p className="text-sm text-slate-600 mt-8">
              DGSFP: C012479234434D
            </p>
          </div>
        </section>

        {/* RESEÑAS GOOGLE */}
        <GoogleReviewsWidget title="Opiniones de clientes de VPI" />

        {/* GARANTÍAS PREMIUM */}
        <GarantiasSection brandColor="#6366f1" />

        {/* FAQ CHAT */}
        <FAQChat 
          brandColor="indigo"
          title="¿Tienes dudas sobre el seguro de decesos?"
          subtitle="Preguntas frecuentes"
          items={[
            { 
              q: "¿Qué es exactamente un seguro de decesos?", 
              a: "Es un seguro que puede cubrir el servicio funerario y la gestión administrativa cuando fallece una persona, según el capital y las coberturas de la póliza. Tu familia debe contactar con la aseguradora para activar el servicio."
            },
            { 
              q: "¿Cuánto cuesta?", 
              a: "El precio depende de la edad, el capital, la modalidad y las coberturas contratadas. Te facilitamos un presupuesto sujeto a las condiciones de la aseguradora."
            },
            { 
              q: "¿Tengo que rellenar un cuestionario de salud?",
              a: "La contratación y cualquier cuestionario o requisito de salud dependen del producto y de la aceptación de la aseguradora. Te explicamos las condiciones antes de contratar."
            },
            { 
              q: "¿Y si fallezco fuera de Madrid?", 
              a: "El traslado o la repatriación dependen de la modalidad y de las garantías contratadas; revisamos sus límites y condiciones antes de contratar."
            },
            { 
              q: "¿Puedo contratarlo para mis padres?", 
              a: "Puede contratarse para familiares cuando cumplen las condiciones del producto y de aceptación de la aseguradora. Revisamos la edad, residencia y capital antes de confirmar la solicitud."
            },
          ]}
        />

      </main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}

import { corporateSocialImage } from '@/lib/social-image';
import { ProductContactLink } from '@/components/product-contact-link';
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
import GarantiasSection from "@/components/GarantiasSection";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";
import { Sparkles, CheckCircle2, Clock, Shield, Heart, Stethoscope, Syringe, Pill, Home, PawPrint, Award, TrendingUp } from "lucide-react";
import { WhatsAppLink } from '@/components/whatsapp-link';

const title = "Seguro para perros y gatos en Madrid | VPI";
const description = "Distingue la atención veterinaria de la responsabilidad civil por daños a terceros. Revisa la red de clínicas, los costes y las condiciones de cada modalidad.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "seguro mascotas Madrid",
    "seguro perro Madrid",
    "seguro gato Madrid",
    "seguro veterinario perros Madrid",
    "seguro veterinario gatos Madrid",
  ],
  authors: [{ name: "Rosa Valentín" }],
  publisher: "Valentín Protección Integral",
  openGraph: {
    images: [corporateSocialImage],
    title,
    description,
    url: "https://valentinproteccionintegral.com/seguros/mascotas",
    siteName: "Valentín Protección Integral",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    images: [corporateSocialImage],
    card: "summary_large_image",
    title,
    description,
  },
  alternates: {
    canonical: "https://valentinproteccionintegral.com/seguros/mascotas",
    languages: { es: "https://valentinproteccionintegral.com/seguros/mascotas", en: "https://valentinproteccionintegral.com/en/insurance/pet-insurance", 'x-default': "https://valentinproteccionintegral.com/seguros/mascotas" },
  },
};


const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Seguro Mascotas Madrid - Valentín Protección Integral",
  "provider": { "@id": "https://valentinproteccionintegral.com/#organization" },
  "areaServed": ["Madrid", "Boadilla del Monte", "Majadahonda", "Pozuelo de Alarcón", "Las Rozas"],
  description,
};

const questions = [
  {
    q: "¿Cuándo empieza la cobertura?",
    a: "Comprueba la fecha de efecto en la póliza. Si hay carencia, tendrás que esperar el plazo indicado para utilizar esa prestación, aunque el seguro ya esté en vigor."
  },
  {
    q: "¿Puedo seguir con mi veterinario?",
    a: "Busca tu clínica en la red de la modalidad elegida y confirma qué servicios ofrece. Si quieres acudir fuera de la red, comprueba por escrito si existe reembolso, su límite y qué facturas debes presentar."
  },
  {
    q: "¿Qué ocurre si mi mascota ya tiene una enfermedad?",
    a: "Antes de contratar, pide que te aclaren los criterios de admisión por edad y las exclusiones por enfermedades previas. Una exclusión no desaparece simplemente porque termine una carencia."
  },
  {
    q: "¿Incluye las vacunas?",
    a: "Pregunta por la vacuna concreta y por el coste de la consulta. Un servicio con tarifa reducida puede requerir un pago en la clínica."
  },
  {
    q: "¿La asistencia veterinaria incluye responsabilidad civil?",
    a: "Compruébalo por separado. La responsabilidad civil se refiere a los daños que tu mascota pueda causar a terceros. Revisa quién figura como asegurado, el límite de indemnización y las exclusiones."
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": questions.map(({ q, a }) => ({
    "@type": "Question",
    "name": q,
    "acceptedAnswer": { "@type": "Answer", "text": a },
  })),
};

export const dynamic = "force-static";

export default function MascotasPage() {
  const wCotiza = buildWhatsAppHref("Hola, quiero información sobre seguro para mi mascota en Madrid.");

  return (
    <>
      <BreadcrumbSchema items={[{name:"Inicio",url:"/"},{name:"Seguros",url:"/seguros"},{name:"Mascotas",url:"/seguros/mascotas"}]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}} />
      <Header />
      <main className="min-h-screen bg-white">
        
        {/* HERO — escena completa de Mascotas */}
        <section className="pets-hero relative isolate overflow-hidden bg-[#fffaf2] lg:min-h-[660px]">
          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-5 pb-0 pt-5 sm:px-8 lg:min-h-[660px] lg:justify-center lg:px-12 lg:py-8">
            <nav aria-label="Ruta de navegación" className="mb-7 flex flex-wrap items-center gap-2 text-xs text-[#526476] sm:text-sm lg:mb-8">
              <Link href="/" className="transition-colors hover:text-[#102b45]">Inicio</Link>
              <span aria-hidden="true" className="opacity-55">/</span>
              <Link href="/seguros" className="transition-colors hover:text-[#102b45]">Seguros</Link>
              <span aria-hidden="true" className="opacity-55">/</span>
              <span aria-current="page" className="font-medium text-[#33485c]">Mascotas</span>
            </nav>

            <div className="max-w-[600px] pb-0 lg:max-w-[410px] lg:pb-8 xl:max-w-[530px]">
              <p className="mb-4 text-xs font-bold tracking-[0.17em] text-[#90410f] sm:text-sm">SEGURO DE MASCOTAS</p>
              <h1 className="mb-5 max-w-[590px] font-serif text-[42px] font-semibold leading-[0.99] tracking-[-0.035em] text-[#102b45] sm:text-[54px] lg:text-[48px] xl:text-[64px]">
                Seguro para perros y gatos <span className="text-[#a14d16]">en Madrid</span>
              </h1>
              <p className="mb-7 max-w-[540px] text-base leading-7 text-[#435467] sm:text-lg sm:leading-8">
                Te ayudamos a elegir entre atención veterinaria y responsabilidad civil según lo que necesites proteger.
              </p>
              <ProductContactLink
                href="/contacto"
                className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[#a14d16] px-7 py-4 text-base font-semibold text-white shadow-[0_8px_22px_rgba(192,94,37,0.2)] transition-colors hover:bg-[#843e12] sm:w-auto sm:min-w-[230px]"
              >
                Solicitar orientación
              </ProductContactLink>
              <p className="mt-5 max-w-[540px] text-[13px] leading-6 text-[#586777] sm:text-sm xl:text-[15px]">
                Perros y gatos <span aria-hidden="true" className="px-1.5 text-[#bd7441]">·</span> Asistencia veterinaria <span aria-hidden="true" className="px-1.5 text-[#bd7441]">·</span> Daños a terceros
              </p>
            </div>
          </div>

          <div className="relative mx-[-20px] mt-5 aspect-[1672/941] overflow-hidden sm:mx-[-32px] lg:absolute lg:inset-0 lg:z-0 lg:m-0 lg:aspect-auto">
            <Image
              src="/images/pets/vpi-pets-hero.webp"
              alt="Una pareja disfruta en casa con su perro, su gato y Valentín, la mascota de VPI"
              fill
              priority
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 1440px"
              className="object-cover object-center lg:object-contain lg:object-left xl:object-cover"
            />
          </div>
        </section>

        {/* RAZONES — Por qué asegurar */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="text-center mb-14">
              <h2 className="text-[36px] sm:text-[42px] font-bold text-stone-800 leading-tight mb-4">
                ¿Qué necesitas para tu mascota?
              </h2>
              <p className="text-xl text-stone-600">
                Cada cobertura responde a una necesidad distinta.
              </p>
            </div>
            
            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <a className="flex items-center rounded-2xl bg-amber-100 p-5 font-semibold text-amber-950 !underline underline-offset-4" href="#atencion-veterinaria">
                Busco atención veterinaria para mi perro o gato
              </a>
              <Link className="flex items-center rounded-2xl bg-slate-900 p-5 font-semibold text-white !underline underline-offset-4" href="/seguros/mascotas/responsabilidad-civil">
                Quiero cubrir los daños que pueda causar mi mascota a terceros
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  icon: Heart, 
                  title: "Daños a terceros",
                  desc: "Si tu perro causa una caída, la responsabilidad civil puede cubrir la indemnización por las lesiones, dentro de los límites pactados."
                },
                { 
                  icon: Stethoscope, 
                  title: "Atención veterinaria",
                  desc: "Acceso a servicios veterinarios según la modalidad, la red disponible y las condiciones de la póliza."
                },
                { 
                  icon: Shield, 
                  title: "Garantías opcionales",
                  desc: "Si te interesa la protección por robo o fallecimiento accidental, comprueba si puedes añadirla y qué requisitos tiene."
                },
              ].map((item, i) => (
                <div key={i} className="bg-orange-50/50 rounded-2xl p-8 border border-orange-100">
                  <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-6 shadow-sm">
                    <item.icon className="w-7 h-7 text-amber-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-stone-800 mb-3">{item.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COBERTURAS — Cards limpias */}
        <section id="atencion-veterinaria" tabIndex={-1} className="scroll-mt-24 py-20 bg-stone-50/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="text-center mb-14">
              <h2 className="text-[36px] sm:text-[42px] font-bold text-stone-800 leading-tight mb-4">
                Atención veterinaria y red de clínicas
              </h2>
              <p className="text-xl text-stone-600">
                Confirma qué está incluido y qué pagarías en cada visita.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Stethoscope, title: "Veterinario", desc: "¿Está mi clínica en la red?" },
                { icon: Syringe, title: "Vacunas", desc: "¿Qué vacunas se incluyen?" },
                { icon: Pill, title: "Medicación", desc: "¿Qué medicamentos pagaría aparte?" },
                { icon: Home, title: "Hospital", desc: "¿Se cubre el ingreso? ¿Con qué límites?" },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-stone-100 text-center">
                  <div className="w-12 h-12 rounded-lg bg-amber-50 flex items-center justify-center mb-4 mx-auto">
                    <item.icon className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="text-lg font-bold text-stone-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-stone-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EQUIPO Y CONFIANZA */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-100/40 to-stone-100/20 rounded-3xl blur-2xl transform scale-95" />
                <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-stone-200/50 border border-stone-100">
                  <Image
                    src="/images/rosa_y_sebastian_mascotas.png"
                    alt="Rosa y Sebastián - Amantes de los animales"
                    width={500}
                    height={500}
                    className="w-full h-auto object-cover object-[center_20%]"
                    priority
                    style={{ aspectRatio: '1/1' }}
                  />
                </div>
              </div>
              
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-700 text-sm font-medium mb-6">
                  <PawPrint className="w-4 h-4" />
                  Amantes de los animales
                </div>
                
                <h2 className="text-[36px] sm:text-[42px] font-bold text-stone-800 leading-tight mb-6">
                  Rosa y Sebastián
                </h2>
                
                <p className="text-lg text-stone-600 leading-relaxed mb-6">
                  Tenemos mascotas y sabemos lo que significan. Por eso entendemos 
                  lo importante que es protegerlas. Te ayudamos a encontrar el seguro 
                  que mejor cuida a tu compañero de 4 patas.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="text-stone-700">Orientación para perros y gatos</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <Award className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="text-stone-700">DGSFP: C012479234434D</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="text-stone-700">Revisión de tu propuesta</span>
                  </div>
                </div>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-100 text-stone-700 text-sm">
                  <span className="font-semibold text-stone-900">NIF:</span> 79234434D
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESO — Simple */}
        <section className="py-20 bg-orange-50/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="text-center mb-14">
              <h2 className="text-[36px] sm:text-[42px] font-bold text-stone-800 leading-tight mb-4">
                Cómo funciona
              </h2>
              <p className="text-xl text-stone-600">
                Tres pasos simples
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  num: "1", 
                  title: "Nos cuentas", 
                  desc: "Nos dices qué mascota tienes y qué necesitas."
                },
                { 
                  num: "2", 
                  title: "Te asesoramos", 
                  desc: "Revisamos contigo las garantías, los límites y las exclusiones."
                },
                { 
                  num: "3", 
                  title: "Compruebas las fechas",
                  desc: "Antes de contratar, confirma la fecha de efecto de cada garantía y si tiene carencia."
                },
              ].map((step, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-amber-500/20">
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold text-stone-800 mb-3">{step.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        
        {/* SEGURO PARA GATOS */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="text-center mb-14">
              <h2 className="text-[36px] sm:text-[42px] font-bold text-stone-800 leading-tight mb-4">
                Seguro para Gatos en Madrid
              </h2>
              <p className="text-xl text-stone-600">
                Porque ellos también son familia
              </p>
            </div>

            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-bold text-stone-800 mb-4">¿Qué cubre el seguro para gatos?</h3>
                <p className="text-lg text-stone-600 leading-relaxed mb-4">
                  Si llevas a tu gato a consulta y necesita una analítica, pregunta cuánto te costaría cada acto. La visita y la prueba pueden tener condiciones distintas.
                </p>
                <p className="text-lg text-stone-600 leading-relaxed">
                  Confirma qué clínica de la red atiende urgencias y si debes solicitar autorización para alguna prueba. Antes de acudir fuera de la red, comprueba si existe reembolso y qué límites se aplican.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-stone-800 mb-4">¿Y si mi gato causa daños a otra persona?</h3>
                <p className="text-lg text-stone-600 leading-relaxed mb-4">
                  Si araña a una visita o rompe un objeto de un vecino, revisa las condiciones de responsabilidad civil. Comprueba qué daños y qué personas están cubiertos.
                </p>
                <p className="text-lg text-stone-600 leading-relaxed">
                  Si ya tienes seguro de hogar, consulta si incluye a tu gato y qué límites y exclusiones aplica antes de contratar otra póliza.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-stone-800 mb-4">Cómo comparar presupuestos para tu gato</h3>
                <p className="text-lg text-stone-600 leading-relaxed mb-4">
                  Compara la prima anual, la red veterinaria y lo que pagarías en la clínica por los servicios que más utilizas.
                </p>
                <p className="text-lg text-stone-600 leading-relaxed mb-4">
                  Revisa también cuándo empieza la cobertura, las carencias y cómo se tratan las enfermedades previas.
                </p>
                <p className="text-lg text-stone-600 leading-relaxed">
                  Si quieres saber qué opciones hay para tu gato, escríbenos por WhatsApp al{' '}
                  <WhatsAppLink href="https://wa.me/34603448765" target="_blank" rel="noopener noreferrer" className="text-amber-900 font-semibold hover:text-amber-950 !underline">603 44 87 65</WhatsAppLink>.
                  Te respondemos en nuestro horario de atención, sin compromiso.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="relative py-24 bg-amber-500 overflow-hidden">
          {/* Halo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-radial from-amber-400/50 to-transparent blur-3xl pointer-events-none" />
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-4xl relative z-10 text-center">
            <h2 className="text-[40px] sm:text-[48px] font-bold text-stone-950 leading-tight mb-6">
              Protege a tu compañero
            </h2>
            
            <p className="text-xl text-stone-950 mb-10 max-w-2xl mx-auto">
              Un WhatsApp y te orientamos, sin compromiso.
              <br />
              Tu mascota lo merece.
            </p>
            
            <WhatsAppButton 
              href={wCotiza}
              location="mascotas-cta-final"
              className="group inline-flex items-center gap-3 bg-white text-amber-900 px-10 py-5 rounded-xl text-xl font-semibold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              Pedir presupuesto
            </WhatsAppButton>
            
            {/* Badges finales */}
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-stone-950 text-sm">
                <CheckCircle2 className="w-4 h-4" />
                Perros y gatos
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-stone-950 text-sm">
                <Heart className="w-4 h-4" />
                Condiciones según modalidad
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-stone-950 text-sm">
                <Shield className="w-4 h-4" />
                DGSFP verificado
              </div>
            </div>
            
            <p className="text-lg text-stone-950 mt-8">
              DGSFP: C012479234434D
            </p>
          </div>
        </section>

        {/* RESEÑAS GOOGLE */}
        <GoogleReviewsWidget title="Opiniones de clientes sobre seguro de mascotas" />

        {/* GARANTÍAS PREMIUM */}
        <GarantiasSection brandColor="#92400e" />

        {/* INFO LEGAL — Enlace al blog */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl text-center">
            <p className="text-lg text-stone-600">
              Más información sobre la normativa:{' '}
              <Link href="/blog/seguro-perros-madrid-ley-bienestar-2026" className="text-amber-900 font-semibold hover:text-amber-950 !underline">
                Guía sobre el seguro de responsabilidad civil para perros en Madrid
              </Link>
            </p>
          </div>
        </section>

        {/* FAQ CHAT */}
        <FAQChat 
          brandColor="amber"
          title="¿Tienes dudas sobre el seguro de mascotas?"
          subtitle="Preguntas frecuentes"
          items={questions}
        />

      </main>
      <Footer />
      <StickyWhatsApp mobileAvoidSelector=".pets-hero" />
    </>
  );
}

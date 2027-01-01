import { corporateSocialImage } from '@/lib/social-image';
import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import { buildWhatsAppHref } from "@/lib/products";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import Link from "next/link";
import GarantiasSection from "@/components/GarantiasSection";
import GoogleReviewsWidget from "@/components/GoogleReviewsWidget";
import { Sparkles, CheckCircle2, Clock, Shield, Heart, AlertTriangle, Users, Umbrella, Activity, Award, TrendingUp, Phone, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Seguro de Accidentes y Decesos en Madrid | Valentín",
  description: "Seguro de accidentes y decesos en Madrid, con capitales, garantías y condiciones según la modalidad.",
  keywords: ["accidentes y decesos Madrid", "seguro de accidentes", "servicio funerario"],
  alternates: { canonical: "https://valentinproteccionintegral.com/seguros/accidentes-decesos" },
  openGraph: {
    images: [corporateSocialImage],
    title: "Seguro de Accidentes y Decesos en Madrid | Valentín",
    description: "Seguro de accidentes y decesos en Madrid, con capitales, garantías y condiciones según la modalidad.",
    url: "https://valentinproteccionintegral.com/seguros/accidentes-decesos",
    siteName: "Valentín Protección Integral",
    locale: "es_ES",
    type: "website",
  },
};


const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Seguro Accidentes + Decesos Madrid - Valentín Protección Integral",
  "provider": { "@id": "https://valentinproteccionintegral.com/#organization" },
  "areaServed": ["Madrid", "Boadilla del Monte", "Majadahonda", "Pozuelo de Alarcón", "Las Rozas"],
  "description": "Orientación sobre opciones combinadas de accidentes y decesos, con capitales, garantías y condiciones según modalidad."
};

export const dynamic = "force-static";

export default function AccidentesDecesosPage() {
  const wCotiza = buildWhatsAppHref("Hola, quisiera revisar las coberturas de accidentes y decesos y saber qué opciones hay para ambas necesidades.");

  return (
    <>
      <BreadcrumbSchema items={[{name:"Inicio",url:"/"},{name:"Seguros",url:"/seguros"},{name:"Accidentes y Decesos",url:"/seguros/accidentes-decesos"}]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(serviceSchema)}} />
      <Header />
      <main className="min-h-screen bg-white">
        
        {/* HERO OSCURO — Impactante, elegante, profesional */}
        <section className="relative bg-slate-950 min-h-[85vh] flex items-center overflow-hidden">
          {/* Background image with overlay */}
          <div className="absolute inset-0">
            <Image
              src="https://images.pexels.com/photos/7642200/pexels-photo-7642200.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Familia en casa"
              fill
              className="object-cover opacity-30"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-900/80" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60" />
          </div>
          
          {/* Content */}
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-6xl relative z-10 py-24">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left: Content */}
              <div>
                {/* Guarantee Badge */}
                <div className="mb-8">
                  <span className="font-semibold text-amber-300">Dos necesidades de protección</span>
                </div>
                
                {/* H1 potente */}
                <h1 className="text-[42px] sm:text-[56px] lg:text-[64px] font-bold text-white leading-[0.95] tracking-tight mb-6">
                  Seguro de accidentes y decesos en Madrid
                </h1>
                
                {/* Subheadline clara */}
                <p className="text-xl sm:text-2xl text-white/80 leading-relaxed mb-10 max-w-lg">
                  ¿Buscas una indemnización por accidente y también quieres prever el sepelio?
                  Revisa qué activa cada garantía, quién recibe la prestación y qué capital se aplica.
                </p>
                
                {/* CTAs con alto contraste */}
                <div className="flex flex-wrap gap-4 mb-10">
                  <a 
                    href={wCotiza}
                    className="group inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-8 py-4 rounded-xl text-lg font-semibold transition-all shadow-lg shadow-amber-500/20 hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5"
                  >
                    Pedir orientación
                  </a>
                  <a 
                    href="#pack"
                    className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-lg font-medium border border-white/20 hover:bg-white/20 transition-all"
                  >
                    Comparar coberturas
                  </a>
                </div>
                
                {/* Trust pills oscuros */}
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-white/80 text-sm border border-white/10">
                    <CheckCircle2 className="w-4 h-4 text-amber-400" />
                    Capitales y límites
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-white/80 text-sm border border-white/10">
                    <Clock className="w-4 h-4 text-amber-400" />
                    Respuesta en horario
                  </span>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 text-white/80 text-sm border border-white/10">
                    <Shield className="w-4 h-4 text-amber-400" />
                    Condiciones claras
                  </span>
                </div>
              </div>
              
              {/* Right: Hero image */}
              <div className="hidden lg:block relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-amber-500/20 border border-white/10">
                  <Image
                    src="https://images.pexels.com/photos/4609037/pexels-photo-4609037.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Familia reunida"
                    width={600}
                    height={500}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BLOQUE DEL PACK — Explicación clara */}
        <section id="pack" tabIndex={-1} className="scroll-mt-24 py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-sm mb-6">
                <Package className="w-4 h-4" />
                Dos coberturas distintas
              </div>
              <h2 className="text-[40px] sm:text-[48px] font-bold text-slate-900 leading-tight mb-4">
                ¿Qué diferencia hay entre accidentes y decesos?
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Por ejemplo, si una caída causa una invalidez sin fallecimiento, revisa la garantía de invalidez por accidente.
                Si la persona fallece por enfermedad, consulta el seguro de decesos. La garantía de muerte por accidente
                exige una causa accidental cubierta.
              </p>
              <p className="mt-4 text-sm text-slate-700">
                Ley de Contrato de Seguro, artículos{' '}
                <a className="underline" href="https://www.boe.es/buscar/act.php?id=BOE-A-1980-22501#aciento">100 sobre accidentes</a> y{' '}
                <a className="underline" href="https://www.boe.es/buscar/act.php?id=BOE-A-1980-22501#acientoseisbis">106 bis sobre decesos</a>.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Card Accidentes */}
              <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                <div className="w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center mb-6">
                  <AlertTriangle className="w-7 h-7 text-amber-500" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Accidentes</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Si una lesión se debe a un accidente cubierto, la prestación depende de sus consecuencias
                  y de las garantías contratadas. Comprueba en la póliza los siguientes puntos.
                </p>
                <ul className="space-y-3">
                  {[
                    "Beneficiarios en caso de fallecimiento accidental",
                    "Grados de invalidez cubiertos",
                    "Gastos sanitarios expresamente cubiertos",
                    "Condiciones de hospitalización, si se incluye"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Card Decesos */}
              <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
                <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center mb-6">
                  <Heart className="w-7 h-7 text-slate-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Decesos</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Ante el fallecimiento de la persona asegurada, la aseguradora presta los servicios funerarios
                  pactados dentro de los límites del contrato. Revisa estos aspectos.
                </p>
                <ul className="space-y-3">
                  {[
                    "Capital para el sepelio",
                    "Servicios funerarios pactados",
                    "Repatriación cuando esté incluida",
                    "Trámites incluidos y teléfono de asistencia"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-slate-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ACCIDENTES — Sección propia */}
        <section className="py-24 bg-slate-50/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-sm mb-6">
                <AlertTriangle className="w-4 h-4" />
                Activación según póliza
              </div>
              <h2 className="text-[40px] sm:text-[48px] font-bold text-slate-900 leading-tight mb-4">
                Cómo valorar la protección por accidente
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Pregunta qué actividades y desplazamientos cubre la póliza y qué exclusiones se aplican.
              </p>
            </div>
            
            <div className="grid min-[520px]:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Activity, title: "Fallecimiento", desc: "¿Qué capital recibirían los beneficiarios si la muerte se debe a un accidente cubierto?" },
                { icon: Shield, title: "Invalidez", desc: "¿Qué baremo determina la indemnización por una lesión permanente?" },
                { icon: Umbrella, title: "Gastos médicos", desc: "¿Se incluye asistencia sanitaria por accidente y con qué límites?" },
                { icon: Clock, title: "Hospitalización", desc: "Si existe una indemnización por ingreso, ¿desde qué día se aplica?" },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-slate-100 text-center">
                  <div className="w-12 h-12 rounded-lg bg-amber-50 flex items-center justify-center mb-4 mx-auto">
                    <item.icon className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DECESOS — Sección propia */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-sm mb-6">
                <Heart className="w-4 h-4" />
                Tranquilidad familiar
              </div>
              <h2 className="text-[40px] sm:text-[48px] font-bold text-slate-900 leading-tight mb-4">
                Si ya tienes un seguro de decesos
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Antes de añadir otra cobertura, comprueba qué servicios tienes contratados y si ya figura alguna
                garantía por accidente. Si solo buscas organizar el sepelio, consulta el{' '}
                <Link href="/seguros/decesos" className="font-semibold text-slate-900 !underline underline-offset-4">seguro de decesos en Madrid</Link>.
              </p>
            </div>
            
            <div className="grid min-[520px]:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Users, title: "Capital", desc: "¿Está actualizado para tu localidad?" },
                { icon: Heart, title: "Funeral", desc: "¿Qué servicios están incluidos en el sepelio?" },
                { icon: Umbrella, title: "Repatriación", desc: "¿Está incluida para el destino que necesitas?" },
                { icon: CheckCircle2, title: "Asistencia", desc: "¿A quién debe llamar la familia en caso de fallecimiento?" },
              ].map((item, i) => (
                <div key={i} className="bg-slate-50 rounded-xl p-6 border border-slate-100 text-center">
                  <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center mb-4 mx-auto shadow-sm">
                    <item.icon className="w-6 h-6 text-slate-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EQUIPO Y GARANTÍA — Fondo blanco */}
        <section className="py-24 bg-slate-50/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-100/50 to-slate-100/30 rounded-3xl blur-2xl transform scale-95" />
                <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100">
                  <Image
                    src="/images/rosa_y_sebastian.jpeg"
                    alt="Rosa y Sebastián - Tu equipo de confianza"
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
                  <Award className="w-4 h-4" />
                  Orientación de seguros con registro oficial
                </div>
                
                <h2 className="text-[40px] sm:text-[48px] font-bold text-slate-900 leading-tight mb-6">
                  Rosa y Sebastián
                </h2>
                
                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  En VPI te ayudamos a distinguir el capital por fallecimiento accidental del capital destinado
                  al sepelio. Si te interesan ambas protecciones, confirma si la propuesta las reúne en un contrato
                  o si necesitas pólizas separadas.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="text-slate-700">Revisión de garantías</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="text-slate-700">DGSFP: C012479234434D</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="text-slate-700">Orientación para familias</span>
                  </div>
                </div>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm">
                  <span className="font-semibold text-slate-900">NIF:</span> 79234434D
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA FINAL — Fondo blanco con acento */}
        <section className="relative py-24 bg-white overflow-hidden">
          {/* Acento visual sutil */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-radial from-amber-100/40 via-amber-50/20 to-transparent blur-3xl pointer-events-none" />
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-4xl relative z-10 text-center">
            <h2 className="text-[40px] sm:text-[48px] font-bold text-slate-900 leading-tight mb-6">
              ¿Necesitas ambas coberturas?
            </h2>
            
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Podemos ayudarte a revisar qué cubre cada propuesta y qué protecciones ya tienes.
              <br />
              No envíes documentos personales ni información médica por WhatsApp.
            </p>
            
            <a 
              href={wCotiza}
              className="group inline-flex items-center gap-3 bg-amber-500 hover:bg-amber-400 text-slate-950 px-10 py-5 rounded-xl text-xl font-semibold transition-all shadow-xl shadow-amber-500/20 hover:shadow-2xl hover:shadow-amber-500/30 hover:-translate-y-1"
            >
              Consultar ambas coberturas
            </a>
            
            {/* Badges finales */}
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-500" />
                Accidentes + Decesos
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm shadow-sm">
                <Clock className="w-4 h-4 text-amber-500" />
                En horario
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm shadow-sm">
                <Shield className="w-4 h-4 text-amber-500" />
                Condiciones según póliza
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
        <GarantiasSection brandColor="#92400e" />

      </main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}

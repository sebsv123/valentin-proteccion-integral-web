import { corporateSocialImage } from '@/lib/social-image';
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { StickyWhatsApp } from "@/components/sticky-whatsapp";
import { buildWhatsAppHref } from "@/lib/products";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { WhatsAppLink } from '@/components/whatsapp-link';
import { CheckCircle2, Shield, Heart, Stethoscope, Wallet, Home, PawPrint, Plane, Globe, Briefcase } from "lucide-react";

export const metadata: Metadata = {
  title: "Seguros en Boadilla del Monte y Madrid Oeste | Valentín Protección Integral",
  description: "Atención personalizada en seguros en Boadilla del Monte, Las Rozas, Majadahonda, Pozuelo de Alarcón y Madrid. Orientación clara para familias, autónomos y extranjeros. Consulta por WhatsApp.",
  keywords: ["seguros Boadilla del Monte", "seguros Majadahonda", "seguros Pozuelo de Alarcón", "seguros Madrid Oeste", "agente seguros DGSFP"],
  alternates: { canonical: "https://valentinproteccionintegral.com/zonas" },
  openGraph: {
    images: [corporateSocialImage],
    title: "Seguros en Boadilla del Monte y Madrid Oeste | Valentín Protección Integral",
    description: "Atención personalizada en seguros en Boadilla del Monte, Las Rozas, Majadahonda, Pozuelo de Alarcón y Madrid. Orientación clara para familias, autónomos y extranjeros.",
    url: "https://valentinproteccionintegral.com/zonas",
    siteName: "Valentín Protección Integral",
    locale: "es_ES",
    type: "website",
  },
};

const wCotiza = buildWhatsAppHref("Hola, quiero recibir orientación sobre seguros en mi zona.");

const zonas = [
  {
    slug: "boadilla-del-monte",
    nombre: "Boadilla del Monte",
    imagen: "/images/zonas/boadilla-del-monte.webp",
    desc: "Asesoramiento personalizado en el corazón de Madrid Oeste.",
  },
  {
    slug: "majadahonda",
    nombre: "Majadahonda",
    imagen: "/images/zonas/majadahonda.webp",
    desc: "Seguros a medida para familias y autónomos de Majadahonda.",
  },
  {
    slug: "pozuelo-de-alarcon",
    nombre: "Pozuelo de Alarcón",
    imagen: "/images/zonas/pozuelo-de-alarcon.webp",
    desc: "Protección premium para los vecinos de Pozuelo.",
  },
  {
    slug: "las-rozas",
    nombre: "Las Rozas",
    imagen: "/images/zonas/las-rozas.webp",
    desc: "Orientación sobre seguros de salud, vida y mascotas para familias de Las Rozas.",
  },
  {
    slug: "madrid",
    nombre: "Madrid",
    imagen: "/images/zonas/madrid.webp",
    desc: "Cobertura en toda la capital y área metropolitana.",
  },
];

export const dynamic = "force-static";

export default function ZonasPage() {
  return (
    <>
      <BreadcrumbSchema items={[{name:"Inicio",url:"/"},{name:"Zonas",url:"/zonas"}]} />
      <Header />
      <main className="min-h-screen bg-white">
        
        {/* HERO */}
        <section className="bg-slate-900 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                  Atención personalizada en seguros en Boadilla del Monte y alrededores
                </h1>
                <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                  Rosa y Sebastián te ayudan a revisar tus coberturas.
                  Atendemos a familias, autónomos y personas que buscan entender mejor 
                  sus opciones en salud, vida, decesos, dental, mascotas, viaje y extranjería.
                </p>
                <WhatsAppLink 
                  href={wCotiza}
                  className="inline-flex items-center gap-3 bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg shadow-emerald-600/20"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Escríbenos por WhatsApp
                </WhatsAppLink>
                <p className="text-sm text-slate-300 mt-4">Respuesta en nuestro horario de atención</p>
              </div>
              
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/rosa_y_sebastian.jpeg"
                    alt="Rosa y Sebastián - Asesores de seguros en Madrid Oeste"
                    width={600}
                    height={500}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-emerald-800 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg">
                  Atención personalizada
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GRID DE ZONAS */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-6xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 text-center mb-4">
              Zonas que atendemos
            </h2>
            <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
              Desde Boadilla del Monte atendemos por teléfono y WhatsApp a familias y autónomos de estos municipios. Elige tu zona para consultar las opciones de seguro.
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {zonas.map((zona) => (
                <div key={zona.slug} className="group bg-slate-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={zona.imagen}
                      alt=""
                      width={400}
                      height={300}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300 w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white">{zona.nombre}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-600 text-sm mb-4">{zona.desc}</p>
                    <Link 
                      href={`/zonas/${zona.slug}`}
                      className="inline-flex items-center text-emerald-800 font-semibold hover:text-emerald-900 transition-colors"
                    >
                      Ver seguros en {zona.nombre}
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUÉ PUEDES REVISAR */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-6xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 text-center mb-4">
              Qué puedes revisar con nosotros
            </h2>
            <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
              Te orientamos con claridad en las principales áreas de protección, según tu situación y tu zona.
            </p>
            <div className="grid grid-cols-1 min-[440px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                { icon: Stethoscope, label: "Salud", href: "/seguros/salud" },
                { icon: Shield, label: "Accidentes", href: "/seguros/accidentes-decesos" },
                { icon: Heart, label: "Decesos", href: "/seguros/decesos" },
                { icon: Wallet, label: "Dental", href: "/seguros/dental" },
                { icon: PawPrint, label: "Mascotas", href: "/seguros/mascotas" },
                { icon: Plane, label: "Viaje", href: "/seguros/viaje" },
                { icon: Globe, label: "Extranjería", href: "/extranjeros" },
                { icon: Briefcase, label: "Autónomos", href: "/autonomos" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-100 hover:border-emerald-200 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-emerald-800" />
                  </div>
                  <span className="text-slate-700 font-medium">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FOTO DEL EQUIPO + CONFIANZA */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/rosa_y_sebastian.jpeg"
                  alt="Rosa y Sebastián Valentín - Tus asesores de confianza"
                  width={600}
                  height={500}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                  Tu equipo de confianza
                </h2>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Somos Rosa y Sebastián, agentes exclusivos de seguros. Consulta nuestra{' '}
                  <Link href="/sobre-nosotros" className="font-semibold text-emerald-800 !underline underline-offset-4">identificación profesional</Link>.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <span className="text-slate-700">Te explicamos copagos, carencias y exclusiones</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <span className="text-slate-700">Asesoría gratuita en horario de atención</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <span className="text-slate-700">Te acompañamos en todo el proceso</span>
                  </div>
                </div>
                <p className="text-slate-600 mb-8">
                  <span className="font-semibold text-slate-700">Dirección de referencia:</span> C. de los Reyes Católicos, 1, Boadilla del Monte, Madrid<br/>
                  <span className="font-semibold text-slate-700">WhatsApp:</span> 603 44 87 65
                </p>
              </div>
            </div>
          </div>
        </section>


      </main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}

import { referralPartnerName } from '@/lib/blueprint-referral';
import "server-only";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { toolsPath, toolsPublicationDate } from "./release";
import { pilotPreviewEnabled } from "../editorial-pilot/preview";
import { publishedTools, toolCategories } from "./registry";
import {
  ToolCatalogue,
  ToolContactTracking,
} from "@/components/tools-centre/catalogue";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { EmailContact } from "@/components/email-contact";
import { BlueprintReferralProvider } from "@/components/extranjeros/blueprint-referral";
import {
  getBlueprintPartner,
  withBlueprintReferral,
} from "@/lib/blueprint-referral";
import { buildWhatsAppHref } from "@/lib/products";
import styles from "@/components/tools-centre/centre.module.css";
const domain = "https://valentinproteccionintegral.com";
function guard() {
  if (!toolsPublicationDate() && !pilotPreviewEnabled()) notFound();
}
export function toolsMetadata(locale: "es" | "en"): Metadata {
  guard();
  const en = locale === "en",
    title = en
      ? "VPI Tools: Calculate, Compare and Plan"
      : "Herramientas VPI: calcula, compara y planifica",
    description = en
      ? "Free tools for insurance, family protection, housing and moving to Spain. No registration. Your answers stay in your browser."
      : "Herramientas gratuitas para seguros, familia, vivienda y traslado a España. Sin registro. Tus respuestas permanecen en el navegador.";
  return {
    title,
    description,
    robots: {
      index: !!toolsPublicationDate(),
      follow: !!toolsPublicationDate(),
    },
    alternates: {
      canonical: domain + toolsPath(locale),
      languages: {
        es: domain + toolsPath("es"),
        en: domain + toolsPath("en"),
        "x-default": domain + toolsPath("es"),
      },
    },
    openGraph: {
      title,
      description,
      url: domain + toolsPath(locale),
      type: "website",
      images: [
        {
          url: domain + "/brand/social/vpi-social-v1.png",
          width: 1200,
          height: 630, alt: "Valentín Protección Integral",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [domain + "/brand/social/vpi-social-v1.png"],
    },
  };
}
export async function renderTools(
  locale: "es" | "en",
  searchParams: Promise<{ partner?: string | string[] }>,
) {
  guard();
  const en = locale === "en",
    partner = getBlueprintPartner((await searchParams).partner),
    tools = publishedTools(locale);
  return (
    <BlueprintReferralProvider partner={partner}>
      <Header />
      <main className={styles.main}>
        <div className={styles.wrap}>
          <header className={styles.hero}>
            {!toolsPublicationDate() && (
              <p className={styles.review}>
                {en
                  ? "Private review · not published"
                  : "Revisión privada · sin publicar"}
              </p>
            )}
            <p className={styles.eyebrow}>
              {en
                ? "VPI · Tools for informed decisions"
                : "VPI · Centro de Herramientas"}
            </p>
            <h1>
              {en
                ? "Decide with confidence. Calculate, compare and plan."
                : "Decide con conocimiento. Calcula, compara y planifica tu protección."}
            </h1>
            <p>
              {en
                ? "Make sense of your options before choosing insurance. Start with a question, use your own figures and keep the result."
                : "Entiende tus opciones antes de elegir un seguro. Parte de una pregunta, utiliza tus propias cifras y conserva el resultado."}
            </p>
            <p>
              {en
                ? "Free access. No registration. Calculations stay in your browser."
                : "Acceso gratuito. Sin registro. Los cálculos permanecen en tu navegador."}
            </p>
          </header>
          <ToolCatalogue
            locale={locale}
            tools={tools}
            categories={Object.entries(toolCategories).map(([id, label]) => [
              id,
              label[en ? 1 : 0],
            ])}
          />
          <section className={styles.contact}>
            <h2>
              {en
                ? "Turn the comparison into a clear next step"
                : "Convierte tu comparación en un siguiente paso claro"}
            </h2>
            <p>
              {en
                ? "We can help you read the terms and prepare a proposal for your situation. A tool supports the conversation; it does not confirm acceptance or cover."
                : "Te ayudamos a leer las condiciones y preparar una propuesta para tu situación. La herramienta apoya la conversación; no confirma admisión ni cobertura."}
            </p>
            <ToolContactTracking locale={locale}>
              <div className={styles.contactLinks}>
                <a
                  href={buildWhatsAppHref(
                    (en
                      ? "Hello, I would like guidance after using the VPI Tools Centre."
                      : "Hola, me gustaría recibir orientación después de utilizar el Centro de Herramientas VPI.") +
                      (partner ? ` · ${referralPartnerName(partner)}` : ""),
                  )}
                >
                  WhatsApp
                </a>
                <EmailContact locale={locale} partner={partner} />
                <a
                  href={withBlueprintReferral(
                    en ? "/en/contact" : "/contacto",
                    partner,
                  )}
                >
                  {en ? "Contact VPI" : "Consultar con VPI"}
                </a>
              </div>
            </ToolContactTracking>
          </section>
        </div>
      </main>
      <Footer partner={partner} />
    </BlueprintReferralProvider>
  );
}

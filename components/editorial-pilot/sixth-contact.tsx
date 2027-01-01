"use client";
import { referralPartnerName } from '@/lib/blueprint-referral';
import { EmailContact } from "@/components/email-contact";
import {
  useBlueprintPartner,
  ReferralLink as Link,
} from "@/components/extranjeros/blueprint-referral";
import { buildWhatsAppHref } from "@/lib/products";
import { PilotTrackedLink } from "./tracked-link";
import type { SixthId, SixthLocale } from "@/lib/editorial-pilot/sixth-fields";
/** The article and selected answers never become contact-message content. */
export function SixthContact({
  id,
  locale,
}: {
  id: SixthId;
  locale: SixthLocale;
}) {
  const en = locale === "en",
    partner = useBlueprintPartner(),
    business = id === "business" || id === "income";
  const message =
    (en
      ? "Hello, I would like guidance on "
      : "Hola, me gustaría recibir orientación sobre ") +
    (business
      ? en
        ? "insurance protection for my activity."
        : "la protección aseguradora de mi actividad."
      : en
        ? "private health insurance."
        : "un seguro médico privado.") +
    (partner ? ` ${referralPartnerName(partner)}.` : "");
  const path =
    id === "nomad"
      ? en
        ? "/en/visa-health-insurance/digital-nomad"
        : "/visados/seguro-medico/teletrabajo-internacional"
      : business
        ? en
          ? "/en/contact"
          : "/contacto"
        : en
          ? "/en/insurance/health"
          : "/seguros/salud";
  return (
    <div data-sixth-contact>
      <p>
        {id === "nomad"
          ? en
            ? "You can ask VPI about cover without sharing documents or your answers to the tool."
            : "Puedes consultar a VPI sin enviar documentos ni las respuestas del orientador."
          : en
            ? "VPI can help you review options and confirm the appropriate channel. Contact is voluntary; messages contain no tool answers."
            : "VPI puede ayudarte a revisar opciones y confirmar el canal adecuado. El contacto es voluntario y los mensajes no incluyen respuestas."}
      </p>
      <p>
        <PilotTrackedLink
          id={id}
          locale={locale}
          event="contact_insurance"
          href={buildWhatsAppHref(message)}
        >
          {en ? "Ask VPI on WhatsApp" : "Consultar a VPI por WhatsApp"} →
        </PilotTrackedLink>
      </p>
      <EmailContact
        locale={locale}
        partner={partner}
        context={business ? "business" : "insurance"}
      />
      <p>
        <Link href={path}>
          {id === "nomad"
            ? en
              ? "Need cover for a remote-work application? Review your insurance options in Spain."
              : "¿Ya sabes qué documento necesitas para tu trámite? Consulta las opciones de seguro para teletrabajar desde España."
            : business
              ? en
                ? "Discuss business protection"
                : "Consultar protección de actividad"
              : en
                ? "Request health insurance guidance"
                : "Solicitar orientación y presupuesto de salud"}{" "}
          →
        </Link>
      </p>
    </div>
  );
}

"use client";
import { referralPartnerName } from '@/lib/blueprint-referral';
import { PilotTrackedLink } from "./tracked-link";
import { EmailContact } from "@/components/email-contact";
import {
  useBlueprintPartner,
  ReferralLink as Link,
} from "@/components/extranjeros/blueprint-referral";
import { buildWhatsAppHref } from "@/lib/products";
import type { FifthId, FifthLocale } from "@/lib/editorial-pilot/fifth-models";
const guideContact: Partial<Record<FifthId, [string, string]>> = {
  job: ["Ver opciones de seguro médico individual", "Explore individual health insurance options"],
  landlord: ["Consultar mi seguro como propietario", "Ask about cover for my rental property"],
  mortgage: ["Consultar cómo comparar mis dos pólizas", "Ask how to compare my two policies"],
  international: ["Ver opciones de seguro de salud", "Explore health insurance options"],
};
const purpose = {
  mortgage: ["protección de vida e hipoteca", "life and mortgage protection"],
  return: ["salud individual y familiar", "individual and family health cover"],
  international: [
    "cobertura médica internacional",
    "international health cover",
  ],
  job: ["continuidad del seguro médico", "continuity of health insurance"],
  single: ["decesos de prima única", "single-premium funeral insurance"],
  landlord: ["hogar para arrendadores", "landlord insurance"],
} as const;
export function FifthContact({
  id,
  locale,
}: {
  id: FifthId;
  locale: FifthLocale;
}) {
  const en = locale === "en",
    partner = useBlueprintPartner(),
    subject = purpose[id][en ? 1 : 0];
  return (
    <div data-fifth-contact>
      <p>
        {en
          ? "Discuss your next step with VPI. Contact messages do not include your tool entries."
          : "Consulta tu siguiente paso con VPI. Los mensajes no incluyen tus respuestas de la herramienta."}
      </p>
      <p>
        <PilotTrackedLink
          id={id}
          locale={locale}
          event="contact_insurance"
          href={buildWhatsAppHref(
            (en
              ? "Hello, I would like guidance on "
              : "Hola, me gustaría recibir orientación sobre ") +
              subject +
              "." +
              (partner ? ` ${referralPartnerName(partner)}.` : ""),
          )}
        >
          {en ? "Ask VPI on WhatsApp" : "Consultar a VPI por WhatsApp"} →
        </PilotTrackedLink>
      </p>
      <EmailContact
        locale={locale}
        partner={partner}
        context={id === "landlord" ? "home" : "insurance"}
      />
      <p>
        <Link
          href={
            id === "landlord"
              ? en
                ? "/en/contact"
                : "/contacto"
              : id === "mortgage" || id === "single"
                ? en
                  ? "/en/contact"
                  : "/contacto"
                : en
                  ? "/en/insurance/health"
                  : "/seguros/salud"
          }
        >
          {guideContact[id]?.[en ? 1 : 0] ?? (en ? "Explore insurance with VPI" : "Consultar opciones con VPI")} →
        </Link>
      </p>
    </div>
  );
}

import { publishedTools } from "@/lib/tools-centre/registry";
import { pilotPath } from "@/lib/editorial-pilot/registry";
import {
  legacyResourceTargets,
  legacySources,
  legacyReviewDateFor,
} from "@/lib/legacy-editorial-relations";
import { ReferralLink } from "@/components/extranjeros/blueprint-referral";
export function LegacyEditorialResources({
  id,
  locale,
}: {
  id: string;
  locale: "es" | "en";
}) {
  const legacyReviewDate = legacyReviewDateFor(id);
  const en = locale === "en",
    // The English term guide links to the calculator next to its example.
    // The general policy guide needs no immigration renewal planner.
    paths = en && (id === "blog-term-life-insurance" || id === "blog-policy-cover-details")
      ? []
      : (legacyResourceTargets[id] ?? []).map((p) => pilotPath(p, locale));
  const tools = publishedTools(locale)
      .filter((t) => paths.includes(t.article))
      .slice(0, 2),
    sources = legacySources(id);
  if (!tools.length && !sources.length) return null;
  return (
    <aside
      aria-label={
        en ? "Resources for this decision" : "Recursos para esta decisión"
      }
      className="my-8 rounded-xl border-l-4 border-[var(--orange)] bg-[var(--bg-soft)] p-6"
    >
      {tools.length > 0 && (
        <>
          <h2 className="font-heading text-2xl">
            {en
              ? "Put the advice into practice"
              : "Lleva la guía a tu decisión"}
          </h2>
          <ul className="mt-4 space-y-4">
            {tools.map((t) => (
              <li key={t.id}>
                <ReferralLink
                  className="text-[var(--blue)] underline"
                  href={t.href}
                >
                  {!en && id === "blog-health-insurance-cost-madrid" && t.article === pilotPath("copays", "es")
                    ? "Repetir el cálculo con mis dos ofertas"
                    : t.name} →
                </ReferralLink>
                <p className="mt-1 text-sm leading-6">{t.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6">
            {en
              ? "Your entries stay in your browser. Contacting VPI is voluntary; results are not added to a message automatically."
              : "Tus datos permanecen en el navegador. El contacto es voluntario y no incorpora resultados automáticamente."}
          </p>
        </>
      )}
      {sources.length > 0 && (
        <div className="mt-5">
          <p className="text-sm font-semibold">
            {en ? "Sources checked" : "Fuentes comprobadas"}:{" "}
            <time dateTime={legacyReviewDate}>{legacyReviewDate}</time>
          </p>
          <ul className="mt-2 space-y-2">
            {sources.map((s) => (
              <li key={s.href}>
                <a
                  className="text-sm text-[var(--blue)] underline"
                  href={s.href}
                  rel="noopener noreferrer"
                >
                  {s.title.split(" · ")[en ? 1 : 0] ?? s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}

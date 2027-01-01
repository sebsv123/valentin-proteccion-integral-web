import { blogCatalog } from "@/lib/blog-catalog";
import { ReferralLink as Link } from "@/components/extranjeros/blueprint-referral";
import { pilotPath, type PilotId } from "@/lib/editorial-pilot/registry";
import { getPilotArticle } from "@/lib/editorial-pilot/content";
import type { SixthId, SixthLocale } from "@/lib/editorial-pilot/sixth-fields";
const related: Record<SixthId, PilotId[]> = {
  switch: ["copays", "job", "renewal"],
  underwriting: ["passport", "insurance", "senior"],
  nomad: ["international", "renewal", "return"],
  income: ["life", "corporate"],
  parents: ["senior", "insurance", "passport"],
  business: ["corporate", "income"],
};
export function SixthRelated({
  id,
  locale,
}: {
  id: SixthId;
  locale: SixthLocale;
}) {
  const agreement =
    id === "business"
      ? blogCatalog.find(
          (p) => p.id === "blog-employer-accident-insurance-madrid",
        )
      : undefined;
  const agreementSlug = agreement?.slug[locale];
  return (
    <>
      {related[id].map((other) => (
        <Link key={other} href={pilotPath(other, locale)}>
          {getPilotArticle(other, locale).title} →
        </Link>
      ))}
      {agreement && agreementSlug && (
        <Link href={(locale === "en" ? "/en/blog/" : "/blog/") + agreementSlug}>
          {locale === "en" && "If you employ staff, check whether an agreement applies. "}
          {agreement.content[locale]?.title} →
        </Link>
      )}
      <Link href={locale === "en" ? "/en/tools" : "/herramientas"}>
        {locale === "en"
          ? "Explore VPI’s published decision tools"
          : "Explorar las herramientas de decisión publicadas de VPI"}{" "}
        →
      </Link>
    </>
  );
}

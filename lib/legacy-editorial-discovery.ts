import "server-only";
import {
  getBlogPosts,
  getLocalizedRelatedPosts,
  type BlogLocale,
} from "./blog-catalog";
import {
  legacyCuratedRelated,
  legacyResourceTargets,
} from "./legacy-editorial-relations";
export function getIntentRelatedPosts(id: string, locale: BlogLocale) {
  const preferred = id === "blog-policy-cover-details" && locale === "en"
    ? ["blog-insurance-reviews", "blog-insurance-agent-benefits"]
    : [
    ...(legacyResourceTargets[id] ?? []).map((id) => "blog-pilot-" + id),
    ...(legacyCuratedRelated[id] ?? []),
  ];
  const all = getBlogPosts(locale),
    picked = preferred.flatMap((key) =>
      all.find((p) => p.id === key) ? [all.find((p) => p.id === key)!] : [],
    );
  return [...picked, ...getLocalizedRelatedPosts(id, locale, 4)]
    .filter((p, i, a) => p.id !== id && a.findIndex((x) => x.id === p.id) === i)
    .slice(0, 2);
}

import "server-only";
import existing from "./existing-tools.json" with { type: "json" };
import {
  getPilotArticle,
  type EditorialToolDescriptor,
} from "../editorial-pilot/content.ts";
import { isPilotPublished } from "../editorial-pilot/release.ts";
import {
  pilotPath,
  pilotAsset,
  pilotRegistry,
  type PilotId,
  type PilotLocale,
} from "../editorial-pilot/registry.ts";
export const toolCategories = {
  health: ["Salud", "Health"],
  life: ["Vida", "Life"],
  mortgage: ["Hipoteca", "Mortgage"],
  home: ["Hogar", "Home"],
  business: ["Empresas", "Business"],
  foreigners: ["Extranjería", "Moving to Spain"],
  education: ["Educación", "Education"],
  accidents: ["Accidentes", "Accidents"],
  funeral: ["Decesos", "Funeral planning"],
} as const;
export type ToolCategory = keyof typeof toolCategories;
export type PublishedTool = EditorialToolDescriptor & {
  article: string;
  articleTitle: string;
  href: string;
  pdf: string;
};
/** Discovery follows article publication, independently of the centre's own release.
 * New cohorts supply descriptors on their articles; never infer publication from registration. */
export function publishedTools(locale: PilotLocale): PublishedTool[] {
  return (Object.keys(pilotRegistry) as PilotId[]).flatMap((id) => {
    if (!isPilotPublished(id)) return [];
    const article = getPilotArticle(id, locale);
    const descriptors =
      article.tools ??
      (
        existing as Record<
          string,
          Record<PilotLocale, EditorialToolDescriptor[]>
        >
      )[id]?.[locale] ??
      [];
    return descriptors.map((tool) => ({
      ...tool,
      article: pilotPath(id, locale),
      articleTitle: article.title,
      href: `${pilotPath(id, locale)}#${tool.anchor}`,
      pdf: pilotAsset(`${id}-${locale}.pdf`),
    }));
  });
}

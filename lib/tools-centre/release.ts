import manifest from "./release.json" with { type: "json" };
export const toolsPath = (locale: "es" | "en") =>
  locale === "en" ? "/en/tools" : "/herramientas";
export function toolsPublicationDate(value: unknown = manifest): string | null {
  if (!value || typeof value !== "object") return null;
  const m = value as Record<string, unknown>;
  if (
    m.releaseId !== "vpi-tools-centre-2026" ||
    m.status !== "published" ||
    typeof m.publishedAt !== "string"
  )
    return null;
  const d = new Date(m.publishedAt);
  return Number.isFinite(d.getTime()) && d.toISOString() === m.publishedAt
    ? m.publishedAt
    : null;
}

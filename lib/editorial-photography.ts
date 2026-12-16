import data from "./editorial-photography.json" with { type: "json" };

type Locale = "es" | "en";
export type EditorialPhotograph = {
  src: string;
  position?: string;
  socialFit?: string;
  alt: Record<Locale, string>;
  credit: Record<Locale, string>;
  social: Partial<Record<Locale, string>>;
  slugs: Partial<Record<Locale, string>>;
};
const photographs: Record<string, EditorialPhotograph> = data;
const bySlug = new Map(
  Object.values(photographs).flatMap((photo) =>
    Object.values(photo.slugs).map((slug) => [slug, photo] as const),
  ),
);
export const editorialPhotograph = (id: string) => photographs[id];
export const photographForSlug = (slug: string) => bySlug.get(slug);

/** Visual fields only. Publication, copy and commercial links belong to their existing registries. */
export function withEditorialPhotograph<
  T extends { image: string; imageAlt: string },
>(
  content: T,
  locale: Locale,
  photo: EditorialPhotograph | undefined,
): T & { imageCredit?: string } {
  return photo
    ? {
        ...content,
        image: photo.src,
        imageAlt: photo.alt[locale],
        imageCredit: photo.credit[locale],
      }
    : content;
}

export function editorialSocialImage(
  slug: string,
  locale: Locale,
  fallback: string,
) {
  return photographForSlug(slug)?.social[locale] ?? fallback;
}

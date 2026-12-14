"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import { ReferralLink } from "@/components/extranjeros/blueprint-referral";
import {
  editorialTopics,
  normalizeEditorialSearch,
  type EditorialTopic,
  type BlogIndexPost,
} from "@/lib/blog-discovery";
export function BlogGrid({
  posts,
  locale = "es",
}: {
  posts: BlogIndexPost[];
  locale?: "es" | "en";
}) {
  const en = locale === "en",
    n = en ? 1 : 0,
    [query, setQuery] = useState(""),
    [topic, setTopic] = useState<EditorialTopic | "">(""),
    [sort, setSort] = useState("newest");
  const counts = useMemo(
    () =>
      Object.fromEntries(
        Object.keys(editorialTopics).map((t) => [
          t,
          posts.filter((p) => p.topics.includes(t as EditorialTopic)).length,
        ]),
      ),
    [posts],
  );
  const filtered = useMemo(() => {
    const terms = normalizeEditorialSearch(query).split(/\s+/).filter(Boolean);
    return posts
      .filter(
        (p) =>
          (!topic || p.topics.includes(topic)) &&
          terms.every((t) =>
            normalizeEditorialSearch(
              [
                p.title,
                p.excerpt,
                ...p.topics.map((k) => editorialTopics[k][n]),
              ].join(" "),
            ).includes(t),
          ),
      )
      .sort((a, b) =>
        sort === "title"
          ? a.title.localeCompare(b.title, locale)
          : sort === "updated"
            ? (b.dateModified ?? b.date).localeCompare(
                a.dateModified ?? a.date,
              ) || b.date.localeCompare(a.date)
            : b.date.localeCompare(a.date) ||
              a.title.localeCompare(b.title, locale),
      );
  }, [posts, query, topic, sort, n, locale]);
  return (
    <section
      className="container-shell pb-12"
      aria-label={en ? "Article catalogue" : "Catálogo de artículos"}
    >
      <div className="grid grid-cols-2 gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-soft)] p-5 md:grid-cols-[1fr_auto]">
        <div className="col-span-2 min-w-0 md:col-span-1">
          <label className="block font-semibold" htmlFor="blog-query">
            {en ? "Find an article" : "Buscar un artículo"}
          </label>
          <input
            id="blog-query"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              en ? "Topic, question or insurance…" : "Tema, pregunta o seguro…"
            }
            className="mt-2 w-full rounded-md border border-[var(--border)] bg-white p-3 focus-visible:outline-2 focus-visible:outline-[var(--blue)]"
          />
        </div>
        <div>
          <label className="block font-semibold" htmlFor="blog-sort">
            {en ? "Sort by" : "Ordenar por"}
          </label>
          <select
            id="blog-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="mt-2 w-full min-w-0 rounded-md border border-[var(--border)] bg-white p-3"
          >
            <option value="newest">
              {en ? "Publication: newest first" : "Publicación: más recientes"}
            </option>
            <option value="updated">
              {en ? "Most recently updated" : "Última actualización"}
            </option>
            <option value="title">{en ? "Title A–Z" : "Título A–Z"}</option>
          </select>
        </div>
        <div className="min-w-0 md:hidden">
          <label className="block font-semibold" htmlFor="blog-topic">
            {en ? "Topic" : "Tema"}
          </label>
          <select
            id="blog-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value as EditorialTopic | "")}
            className="mt-2 w-full min-w-0 rounded-md border border-[var(--border)] bg-white p-3"
          >
            <option value="">
              {en ? "All" : "Todos"} ({posts.length})
            </option>
            {Object.keys(editorialTopics)
              .filter((t) => counts[t])
              .map((t) => (
                <option key={t} value={t}>
                  {editorialTopics[t as EditorialTopic][n]} ({counts[t]})
                </option>
              ))}
          </select>
        </div>
      </div>
      <fieldset className="my-6 hidden md:block">
        <legend className="mb-3 font-semibold">
          {en ? "Topics" : "Temas"}
        </legend>
        <div className="flex flex-wrap gap-2">
          {(
            ["", ...Object.keys(editorialTopics).filter((t) => counts[t])] as (
              EditorialTopic | ""
            )[]
          ).map((t) => (
            <button
              type="button"
              key={t}
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={`rounded-full border px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${topic === t ? "border-[var(--blue-deep)] bg-[var(--blue-deep)] text-white" : "border-[var(--border)] bg-white text-[var(--blue-deep)]"}`}
            >
              {t ? editorialTopics[t][n] : en ? "All" : "Todos"}{" "}
              <span>({t ? counts[t] : posts.length})</span>
            </button>
          ))}
        </div>
      </fieldset>
      <p
        role="status"
        aria-live="polite"
        className="my-5 text-sm text-[var(--muted)]"
      >
        {en ? "Showing" : "Mostrando"} {filtered.length} {en ? "of" : "de"}{" "}
        {posts.length} {en ? "articles" : "artículos"}
      </p>
      {filtered.length === 0 ? (
        <div className="soft-card p-8">
          <p>
            {en
              ? "No articles match these filters. Try another topic or reset your search."
              : "No hay artículos con estos filtros. Prueba otro tema o restablece la búsqueda."}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTopic("");
            }}
            className="mt-4 text-[var(--blue)] underline"
          >
            {en ? "Reset filters" : "Restablecer filtros"}
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article
              key={p.id}
              data-blog-id={p.id}
              className="soft-card overflow-hidden"
            >
              <ReferralLink
                href={`${en ? "/en" : ""}/blog/${p.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-[var(--blue)]"
              >
                <div className="relative aspect-[16/9]">
                  <Image
                    src={p.pexelsImage}
                    alt={p.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs leading-6 text-[var(--muted)]">
                    {p.topics.map((t) => editorialTopics[t][n]).join(" · ")}
                  </p>
                  <h2 className="mt-2 font-heading text-2xl leading-tight text-[var(--blue-deep)] group-hover:underline">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-sm text-[var(--muted)]">
                    <time dateTime={p.date}>
                      {new Date(p.date).toLocaleDateString(
                        en ? "en-GB" : "es-ES",
                        {
                          timeZone: "UTC",
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        },
                      )}
                    </time>{" "}
                    · {p.readTime}
                  </p>
                  <p className="mt-4 leading-7 text-[var(--muted)]">
                    {p.excerpt}
                  </p>
                  <span className="mt-5 inline-block font-semibold text-[var(--blue)]">
                    {en ? "Read more" : "Seguir leyendo"} →
                  </span>
                </div>
              </ReferralLink>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

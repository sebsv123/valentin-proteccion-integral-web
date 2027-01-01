"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Calculator, ArrowUpRight, Copy, Download, Search } from "lucide-react";
import { ReferralLink as Link } from "@/components/extranjeros/blueprint-referral";
import { analyticsAllowed } from '@/lib/consent';
import { trackEvent } from "@/lib/analytics";
import type { PublishedTool } from "@/lib/tools-centre/registry";
import styles from "./centre.module.css";
const normalise = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
function event(action: string, locale: string, id?: string) {
  try {
    if (analyticsAllowed())
      trackEvent(`tools_${action}`, {
        language: locale,
        ...(id ? { tool_id: id } : {}),
      });
  } catch {
    /* Consent unavailable: no event. */
  }
}
export function ToolCatalogue({
  tools,
  categories,
  locale,
}: {
  tools: PublishedTool[];
  categories: [string, string][];
  locale: "es" | "en";
}) {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState(""),
    [feedback, setFeedback] = useState("");
  const en = locale === "en";
  useEffect(() => {
    event("open", locale);
  }, [locale]);
  const visible = tools.filter(
    (t) =>
      (!category || t.categories.includes(category)) &&
      normalise([t.name, t.description, ...t.keywords].join(" ")).includes(
        normalise(query),
      ),
  );
  return (
    <>
      <div className={styles.filters}>
        <div>
          <label htmlFor="tools-query">
            <Search size={16} aria-hidden="true" />
            {en ? "Find a useful tool" : "Encuentra una herramienta"}
          </label>
          <input
            id="tools-query"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              en
                ? "Compare, plan, budget…"
                : "Comparar, planificar, presupuesto…"
            }
          />
        </div>
        <div>
          <label htmlFor="tools-category">
            {en ? "Category" : "Categoría"}
          </label>
          <select
            id="tools-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">
              {en ? "All categories" : "Todas las categorías"}
            </option>
            {categories.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <p role="status" className={styles.count}>
        {visible.length} {en ? "tools available" : "herramientas disponibles"}
        {feedback ? ` · ${feedback}` : ""}
      </p>
      <div className={styles.catalogue}>
        {visible.map((t, i) => (
          <article key={t.id} className={styles.card}>
            <div className={styles.cardTop}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <Calculator aria-hidden="true" size={22} />
            </div>
            <p className={styles.tags}>
              {t.categories
                .map((c) => categories.find((x) => x[0] === c)?.[1])
                .join(" · ")}
            </p>
            <h2>{t.name}</h2>
            <p>{t.description}</p>
            <Link
              className={styles.open}
              href={t.href}
              onClick={() => event("access", locale, t.id)}
            >
              {en ? "Open tool" : "Utilizar herramienta"}{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link href={t.article} className={styles.article}>
              {en ? "Read the guide" : "Leer la guía"}
            </Link>
            <div className={styles.cardBottom}>
              <Link
                href={t.pdf}
                onClick={() => event("download", locale, t.id)}
              >
                <Download size={15} aria-hidden="true" />
                PDF
              </Link>
              <button
                type="button"
                onClick={async () => {
                  const url = new URL(t.href, location.origin);
                  const partner = new URLSearchParams(location.search).get(
                    "partner",
                  );
                  if (partner === "blueprint")
                    url.searchParams.set("partner", partner);
                  try {
                    await navigator.clipboard.writeText(url.href);
                    setFeedback(en ? "Link copied." : "Enlace copiado.");
                  } catch {
                    setFeedback(url.href);
                  }
                }}
              >
                <Copy size={15} aria-hidden="true" />
                {en ? "Copy link" : "Copiar enlace"}
              </button>
              {
                <button
                  type="button"
                  onClick={() => {
                    const url = new URL(t.href, location.origin);
                    if (
                      new URLSearchParams(location.search).get("partner") ===
                      "blueprint"
                    )
                      url.searchParams.set("partner", "blueprint");
                    if (navigator.share)
                      void navigator
                        .share({ title: t.name, url: url.href })
                        .catch(() => {});
                    else
                      void navigator.clipboard
                        .writeText(url.href)
                        .then(() =>
                          setFeedback(en ? "Link copied." : "Enlace copiado."),
                        )
                        .catch(() => setFeedback(url.href));
                  }}
                >
                  {en ? "Share" : "Compartir"}
                </button>
              }
            </div>
          </article>
        ))}
      </div>
      {visible.length === 0 && (
        <p>
          {en
            ? "No tools match. Try another word or category."
            : "No hay coincidencias. Prueba otra palabra o categoría."}
        </p>
      )}
      <noscript>
        <p>
          {en
            ? "All published tools are listed. Search and filters need JavaScript; the links and PDFs work without it."
            : "Se muestran todas las herramientas publicadas. El buscador y los filtros necesitan JavaScript; los enlaces y PDFs funcionan sin él."}
        </p>
      </noscript>
    </>
  );
}

export function ToolContactTracking({
  locale,
  children,
}: {
  locale: "es" | "en";
  children: ReactNode;
}) {
  return (
    <div
      onClickCapture={(e) => {
        if ((e.target as Element).closest("a")) event("contact", locale);
      }}
    >
      {children}
    </div>
  );
}

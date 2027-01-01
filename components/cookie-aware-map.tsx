"use client";

import { useEffect, useState } from "react";
import { readChoice } from '@/lib/consent';
import { useLocale } from 'next-intl';

const municipality = 'Boadilla del Monte, Madrid';

function hasCookieConsent() {
  if (typeof window === "undefined") return false;
  return readChoice() === 'both';
}

export function CookieAwareMap() {
  const query = encodeURIComponent(municipality);
  const [canLoadMap, setCanLoadMap] = useState(false);
  const isEnglish = useLocale() === 'en';

  useEffect(() => {
    const refreshConsent = () => setCanLoadMap(hasCookieConsent());

    refreshConsent();
    window.addEventListener("storage", refreshConsent);
    window.addEventListener("cookie-consent-updated", refreshConsent);

    return () => {
      window.removeEventListener("storage", refreshConsent);
      window.removeEventListener("cookie-consent-updated", refreshConsent);
    };
  }, []);

  if (!canLoadMap) {
    return (
      <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 bg-[var(--bg-soft)] p-4 text-center text-sm text-[var(--muted)]">
        <p>{isEnglish ? 'This map shows the municipality, not a branch. It loads if you accept all cookie categories.' : 'El mapa muestra el municipio, sin señalar una oficina. Se carga al aceptar todas las categorías de cookies.'}</p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${query}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-sky-900 !underline underline-offset-4"
        >
          {isEnglish ? `View ${municipality} on Google Maps` : `Ver ${municipality} en Google Maps`}
        </a>
      </div>
    );
  }

  return (
    <iframe
      src={`https://www.google.com/maps?q=${query}&output=embed&hl=${isEnglish ? "en" : "es"}`}
      width="100%"
      height="200"
      style={{ border: 0 }}
      allowFullScreen={false}
      loading="lazy"
      referrerPolicy="no-referrer"
      title={isEnglish ? `Municipal map of ${municipality}` : `Mapa del municipio de ${municipality}`}
    />
  );
}

'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';
function subscribe(onChange: () => void) {
  const preference = window.matchMedia(query);
  preference.addEventListener('change', onChange);
  return () => preference.removeEventListener('change', onChange);
}

export function useReviewRotation(count: number, locale: string) {
  const [index, setIndex] = useState(0);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  const [choice, setChoice] = useState<boolean | undefined>();
  const playing = count > 1 && (choice ?? !reduced);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setIndex(value => (value + 1) % count), 5500);
    return () => window.clearInterval(timer);
  }, [count, playing]);

  const label = locale === 'en'
    ? (playing ? 'Pause reviews' : 'Play reviews')
    : (playing ? 'Pausar reseñas' : 'Reproducir reseñas');

  const control = count > 1 && (
    <button type="button" className="min-h-9 rounded-full border border-slate-500 bg-white px-3 text-sm font-medium text-slate-800"
      onClick={() => setChoice(!playing)}>
      {label}
    </button>
  );

  function select(next: number | ((previous: number) => number)) {
    setChoice(false);
    setIndex(next);
  }
  return { index, select, control, reduced };
}

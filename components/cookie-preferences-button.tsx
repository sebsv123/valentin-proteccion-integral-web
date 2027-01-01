'use client';
import { preferences } from '@/lib/consent';
export function CookiePreferencesButton({ english }: { english: boolean }) {
  return (
    <button type="button" className="block text-left hover:underline"
      onClick={() => window.dispatchEvent(new Event(preferences))}>
      {english ? 'Cookie preferences' : 'Configurar cookies'}
    </button>
  );
}

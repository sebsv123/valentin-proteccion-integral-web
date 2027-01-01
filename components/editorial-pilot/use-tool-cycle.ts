'use client';
import { useRef } from 'react';
import { analyticsAllowed } from '@/lib/consent';
import { trackPilotEvent } from '@/lib/editorial-pilot/analytics';
import type { PilotId, PilotLocale } from '@/lib/editorial-pilot/registry';

// Store only interaction state. No answers, result signatures or timestamps.
export function useToolCycle(id: PilotId, locale: PilotLocale) {
  const phase = useRef<'idle' | 'editing' | 'complete'>('idle');
  function reset() { phase.current = 'idle'; }
  function edit() {
    if (!analyticsAllowed()) return reset();
    if (phase.current === 'idle') trackPilotEvent('tool_start', id, locale);
    phase.current = 'editing';
  }
  function complete() {
    if (!analyticsAllowed()) return reset();
    if (phase.current === 'complete') return;
    edit();
    trackPilotEvent('tool_complete', id, locale);
    phase.current = 'complete';
  }
  // Automatic calculators can produce a fresh result on every keystroke.
  function live(valid: boolean) {
    if (phase.current === 'complete') return;
    edit();
    if (valid) complete();
  }
  return { edit, complete, live, reset };
}

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { analyticsAllowed, marketingAllowed, type Choice, choice, preferences, readChoice, saveChoice } from '@/lib/consent';
import { Cookie, X, Settings } from 'lucide-react';
import { useLocale } from 'next-intl';

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);
  const settingsCloseRef = useRef<HTMLButtonElement>(null);
  const settingsTriggerRef = useRef<HTMLButtonElement>(null);
  const settingsDialogRef = useRef<HTMLDivElement>(null);
  const isEnglish = useLocale() === 'en';

  const previousFocus = useRef<HTMLElement | null>(null);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    const open = () => {
      const current = readChoice();
      previousFocus.current = document.activeElement as HTMLElement | null;
      setAnalyticsEnabled(analyticsAllowed(current));
      setMarketingEnabled(marketingAllowed(current));
      setIsVisible(true);
      setShowSettings(true);
    };
    setIsVisible(!readChoice());
    window.addEventListener(preferences, open);
    return () => window.removeEventListener(preferences, open);
  }, []);

  useEffect(() => {
    if (!isVisible && !showSettings) return;

    const root = document.documentElement;
    const updateViewportGeometry = () => {
      const viewport = window.visualViewport;
      const height = viewport?.height ?? window.innerHeight;
      const offsetTop = viewport?.offsetTop ?? 0;
      const bottomGap = Math.max(0, window.innerHeight - (offsetTop + height));

      root.style.setProperty('--cookie-visual-viewport-height', `${height}px`);
      root.style.setProperty('--cookie-visual-viewport-offset-top', `${offsetTop}px`);
      root.style.setProperty('--cookie-visual-viewport-bottom-gap', `${bottomGap}px`);
    };

    updateViewportGeometry();
    window.addEventListener('resize', updateViewportGeometry);
    window.addEventListener('orientationchange', updateViewportGeometry);
    window.visualViewport?.addEventListener('resize', updateViewportGeometry);

    return () => {
      window.removeEventListener('resize', updateViewportGeometry);
      window.removeEventListener('orientationchange', updateViewportGeometry);
      window.visualViewport?.removeEventListener('resize', updateViewportGeometry);
      root.style.removeProperty('--cookie-visual-viewport-height');
      root.style.removeProperty('--cookie-visual-viewport-offset-top');
      root.style.removeProperty('--cookie-visual-viewport-bottom-gap');
    };
  }, [isVisible, showSettings]);

  const closeSettings = useCallback(() => {
    setShowSettings(false);
    if (previousFocus.current) {
      setIsVisible(false);
      previousFocus.current.focus();
      previousFocus.current = null;
    } else {
      window.requestAnimationFrame(() => settingsTriggerRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!showSettings) return;
    settingsCloseRef.current?.focus();
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeSettings();
        return;
      }

      if (event.key !== 'Tab') return;
      const dialog = settingsDialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [href], select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showSettings, closeSettings]);

  const updateConsent = (value: Choice) => {
    if (!saveChoice(value) && (value !== 'rejected' || readChoice())) {
      setStorageError(true);
      return;
    }
    setStorageError(false);
    setIsVisible(false);
    setShowSettings(false);
    previousFocus.current?.focus();
    previousFocus.current = null;
  };

  const handleAccept = () => updateConsent('both');
  const handleReject = () => updateConsent('rejected');

  const handleClose = () => {
    handleReject();
  };

  if (!isVisible) return null;

  return (
    <>
      {storageError && <p role="alert" className="fixed top-4 inset-x-4 z-[250] bg-white p-3 text-center">
        {isEnglish ? 'Could not save your preferences. Check your browser storage settings.' : 'No se pudieron guardar las preferencias. Revisa el almacenamiento del navegador.'}
      </p>}
      {/* Main Cookie Banner */}
      <div
        className={`
          fixed right-4 left-4 md:left-auto md:w-[420px] z-[100]
          animate-in slide-in-from-bottom-4 fade-in duration-500 overflow-y-auto
        `}
        style={{
          bottom: 'calc(1rem + var(--cookie-visual-viewport-bottom-gap, 0px) + env(safe-area-inset-bottom))',
          maxHeight: 'calc(var(--cookie-visual-viewport-height, 100dvh) - 2rem - env(safe-area-inset-bottom))',
        }}
        role="region"
        aria-label={isEnglish ? 'Cookie notice' : 'Aviso de cookies'}
      >
        <div
          className="
            relative overflow-hidden rounded-2xl
            bg-white/95 backdrop-blur-xl
            border border-[var(--border)]
            shadow-[0_20px_60px_rgba(18,59,104,0.15)]
            p-5
          "
        >
          {/* Close button */}
          <button
            onClick={handleClose}
            className="
              absolute top-3 right-3 p-1.5 rounded-full
              min-h-11 min-w-11
              text-[var(--muted)] hover:text-[var(--text)]
              hover:bg-[var(--bg-soft)]
              transition-colors duration-200
            "
            aria-label={isEnglish ? 'Close cookie banner' : 'Cerrar banner de cookies'}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Content */}
          <div className="flex gap-4">
            {/* Icon */}
            <div
              className="
                flex-shrink-0 w-10 h-10 rounded-xl
                bg-gradient-to-br from-[var(--orange)] to-[#e07d20]
                flex items-center justify-center
                shadow-lg shadow-orange-500/20
              "
            >
              <Cookie className="w-5 h-5 text-white" />
            </div>

            {/* Text content */}
            <div className="flex-1 pr-10">
              <h3 className="font-heading font-bold text-[var(--blue-deep)] text-base mb-1">
                {isEnglish ? 'Your privacy matters' : 'Tu privacidad importa'}
              </h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed mb-3">
                {isEnglish ? 'We use necessary cookies to make the website work. Analytics and marketing cookies are only installed for the categories you accept.' : 'Utilizamos cookies necesarias para que la web funcione. Las cookies analíticas o de marketing solo se instalarán para las categorías que aceptes.'}
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleAccept}
                  className="
                    inline-flex items-center justify-center gap-2
                    min-h-11 px-4 py-2 rounded-full
                    bg-[var(--orange)] text-[var(--blue-deep)]
                    font-semibold text-sm
                    shadow-lg shadow-orange-500/25
                    hover:shadow-xl hover:shadow-orange-500/30
                    hover:-translate-y-0.5
                    active:translate-y-0
                    focus-visible:outline focus-visible:outline-2
                    focus-visible:outline-offset-2 focus-visible:outline-[var(--blue-deep)]
                    transition-all duration-200
                  "
                >
                  {isEnglish ? 'Accept all' : 'Aceptar todas'}
                </button>

                <button
                  onClick={handleReject}
                  className="
                    inline-flex items-center justify-center gap-2
                    min-h-11 px-4 py-2 rounded-full
                    bg-white text-[var(--blue-deep)]
                    font-semibold text-sm
                    border border-[var(--border)]
                    hover:bg-[var(--bg-soft)]
                    hover:border-[var(--blue)]/30
                    active:translate-y-0
                    transition-all duration-200
                  "
                >
                  {isEnglish ? 'Reject' : 'Rechazar'}
                </button>
              </div>

              {/* Settings link */}
              <button
                ref={settingsTriggerRef}
                onClick={() => setShowSettings(true)}
                className="
                  inline-flex min-h-11 items-center gap-1.5 mt-3
                  text-sm font-medium text-[var(--blue)]
                  hover:text-[var(--blue-deep)]
                  hover:underline underline-offset-4
                  transition-colors duration-200
                "
              >
                <Settings className="w-3.5 h-3.5" />
                {isEnglish ? 'Cookie preferences' : 'Preferencias de cookies'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div
          className="
          fixed inset-x-0 z-[300]
            bg-black/40 backdrop-blur-sm
            flex items-center justify-center p-4
            animate-in fade-in duration-200
          "
          style={{
            top: 'var(--cookie-visual-viewport-offset-top, 0px)',
            height: 'var(--cookie-visual-viewport-height, 100dvh)',
            paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))',
          }}
          onClick={closeSettings}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
        >
          <div
            className="
              w-full max-w-md overflow-y-auto rounded-2xl
              bg-white border border-[var(--border)]
              shadow-[0_25px_80px_rgba(18,59,104,0.2)]
              p-6
              animate-in zoom-in-95 duration-200
            "
            ref={settingsDialogRef}
            style={{ maxHeight: 'calc(var(--cookie-visual-viewport-height, 100dvh) - 2rem - env(safe-area-inset-bottom))' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div
                  className="
                    w-10 h-10 rounded-xl
                    bg-gradient-to-br from-[var(--blue)] to-[var(--blue-deep)]
                    flex items-center justify-center
                  "
                >
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 id="cookie-preferences-title" className="font-heading font-bold text-[var(--blue-deep)] text-lg">
                    {isEnglish ? 'Preferences' : 'Preferencias'}
                  </h3>
                  <p className="text-sm text-[var(--muted)]">
                    {isEnglish ? 'Manage cookies' : 'Gestiona tus cookies'}
                  </p>
                </div>
              </div>
              <button
                ref={settingsCloseRef}
                onClick={closeSettings}
                aria-label={isEnglish ? 'Close cookie preferences' : 'Cerrar preferencias de cookies'}
                className="
                  p-2 rounded-full
                  min-h-11 min-w-11
                  text-[var(--muted)] hover:text-[var(--text)]
                  hover:bg-[var(--bg-soft)]
                  transition-colors duration-200
                "
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cookie Options */}
            <div className="space-y-4 mb-6">
              {/* Necessary */}
              <div
                className="
                  flex items-center justify-between p-4 rounded-xl
                  bg-[var(--bg-soft)]
                "
              >
                <div>
                  <h4 className="font-semibold text-[var(--text)] text-sm">
                    {isEnglish ? 'Necessary cookies' : 'Cookies necesarias'}
                  </h4>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    {isEnglish ? 'Always enabled for the site to work.' : 'Siempre activas. Necesarias para el funcionamiento del sitio.'}
                  </p>
                </div>
                <div className="relative">
                  <input
                    type="checkbox"
                    aria-label={isEnglish ? 'Necessary cookies' : 'Cookies necesarias'}
                    checked
                    disabled
                    className="
                      w-11 h-6 rounded-full appearance-none
                      bg-[var(--green)] cursor-not-allowed
                      checked:after:translate-x-5
                      after:content-[''] after:absolute after:top-0.5 after:left-0.5
                      after:w-5 after:h-5 after:rounded-full after:bg-white
                      after:transition-transform
                    "
                  />
                </div>
              </div>

              {/* Analytics */}
              <div
                className="
                  flex items-center justify-between p-4 rounded-xl
                  border border-[var(--border)]
                  hover:border-[var(--blue)]/30
                  transition-colors duration-200
                "
              >
                <div>
                  <h4 className="font-semibold text-[var(--text)] text-sm">
                    {isEnglish ? 'Analytics cookies' : 'Cookies analíticas'}
                  </h4>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    {isEnglish ? 'Help us improve the website.' : 'Nos ayudan a mejorar el sitio web.'}
                  </p>
                </div>
                <div className="relative">
                  <input
                    type="checkbox"
                    aria-label={isEnglish ? 'Analytics cookies' : 'Cookies analíticas'}
                    checked={analyticsEnabled}
                    onChange={(event) => setAnalyticsEnabled(event.target.checked)}
                    className="
                      w-11 h-6 rounded-full appearance-none
                      bg-[var(--border)] cursor-pointer
                      checked:bg-[var(--blue)]
                      checked:after:translate-x-5
                      after:content-[''] after:absolute after:top-0.5 after:left-0.5
                      after:w-5 after:h-5 after:rounded-full after:bg-white
                      after:transition-transform
                      transition-colors duration-200
                    "
                  />
                </div>
              </div>

              {/* Marketing */}
              <div
                className="
                  flex items-center justify-between p-4 rounded-xl
                  border border-[var(--border)]
                  hover:border-[var(--blue)]/30
                  transition-colors duration-200
                "
              >
                <div>
                  <h4 className="font-semibold text-[var(--text)] text-sm">
                    {isEnglish ? 'Marketing cookies' : 'Cookies de marketing'}
                  </h4>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    {isEnglish ? 'Measure campaigns and conversions.' : 'Miden campañas y conversiones.'}
                  </p>
                </div>
                <div className="relative">
                  <input
                    type="checkbox"
                    aria-label={isEnglish ? 'Marketing cookies' : 'Cookies de marketing'}
                    checked={marketingEnabled}
                    onChange={(event) => setMarketingEnabled(event.target.checked)}
                    className="
                      w-11 h-6 rounded-full appearance-none
                      bg-[var(--border)] cursor-pointer
                      checked:bg-[var(--blue)]
                      checked:after:translate-x-5
                      after:content-[''] after:absolute after:top-0.5 after:left-0.5
                      after:w-5 after:h-5 after:rounded-full after:bg-white
                      after:transition-transform
                      transition-colors duration-200
                    "
                  />
                </div>
              </div>
            </div>

            {/* Modal actions */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  updateConsent(choice(analyticsEnabled, marketingEnabled));
                }}
                className="
                  flex-1 inline-flex items-center justify-center gap-2
                  min-h-11 px-4 py-2.5 rounded-full
                  bg-[var(--blue-deep)] text-white
                  font-semibold text-sm
                  shadow-lg shadow-blue-900/25
                  hover:shadow-xl
                  hover:-translate-y-0.5
                  active:translate-y-0
                  transition-all duration-200
                "
              >
                {isEnglish ? 'Save preferences' : 'Guardar preferencias'}
              </button>
              <button
                onClick={closeSettings}
                className="
                  min-h-11 px-4 py-2.5 rounded-full
                  text-[var(--muted)] font-semibold text-sm
                  hover:text-[var(--text)]
                  hover:bg-[var(--bg-soft)]
                  transition-all duration-200
                "
              >
                {isEnglish ? 'Cancel' : 'Cancelar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

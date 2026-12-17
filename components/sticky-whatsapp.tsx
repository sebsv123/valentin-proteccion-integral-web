'use client';
import { useEffect, useState, MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from './ui/whatsapp-icon';
import { buildWhatsAppHref, getWhatsAppMessage } from '@/lib/products';
import { trackWhatsAppClick } from '@/lib/analytics';
import { useBlueprintPartner } from '@/components/extranjeros/blueprint-referral';
import { blueprintWhatsAppMessage } from '@/lib/blueprint-referral';
import { useLocale } from 'next-intl';

type StickyWhatsAppProps = {
  mobileVariant?: 'bar' | 'floating';
  mobileAvoidSelector?: string;
};

export function StickyWhatsApp({ mobileVariant = 'bar', mobileAvoidSelector }: StickyWhatsAppProps = {}) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hideMobile, setHideMobile] = useState(false);
  const [inlineVisible, setInlineVisible] = useState(false);
  const pathname = usePathname();
  const locale = useLocale();
  const partner = useBlueprintPartner();
  const isEnglish = locale === 'en';

  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(true), 5000);
    const hideTimer = setTimeout(() => setShowTooltip(false), 10000);
    return () => { clearTimeout(timer); clearTimeout(hideTimer); };
  }, []);

  useEffect(() => {
    if (!mobileAvoidSelector) {
      setHideMobile(false);
      return undefined;
    }

    const nodes = [...document.querySelectorAll(mobileAvoidSelector)];
    if (nodes.length === 0) {
      setHideMobile(false);
      return undefined;
    }

    const visibleNodes = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleNodes.add(entry.target);
        else visibleNodes.delete(entry.target);
      });
      setHideMobile(visibleNodes.size > 0);
    }, { threshold: 0.08 });

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [mobileAvoidSelector]);

  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>('main a[href*="wa.me"]')];
    if (nodes.length === 0) return undefined;

    const visibleNodes = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleNodes.add(entry.target);
        else visibleNodes.delete(entry.target);
      });
      setInlineVisible(visibleNodes.size > 0);
    }, { threshold: 0.12 });

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, location: string, href: string) => {
    e.preventDefault();
    trackWhatsAppClick(location);
    setTimeout(() => {
      window.open(href, '_blank', 'noopener,noreferrer');
    }, 200);
  };

  const message = partner ? blueprintWhatsAppMessage(isEnglish ? 'en' : 'es', partner) : isEnglish ? 'Hello, I would like clear insurance guidance.' : getWhatsAppMessage(pathname);
  const desktopHref = buildWhatsAppHref(message);
  const mobileHref = buildWhatsAppHref(message);
  const compactMobile = inlineVisible && mobileVariant === 'bar' && !hideMobile;


  return (
    <>
      {/* Desktop: botón flotante esquina inferior derecha */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50">
        {showTooltip && (
          <div className="absolute bottom-16 right-0 bg-white text-gray-800 text-sm font-semibold px-4 py-2 rounded-xl shadow-lg whitespace-nowrap animate-fade-in border border-green-100">
            {isEnglish ? '💬 Shall we talk with no obligation?' : '💬 ¿Hablamos sin compromiso?'}
            <div className="absolute bottom-[-6px] right-5 w-3 h-3 bg-white border-r border-b border-green-100 rotate-45" />
          </div>
        )}
        <a
          href={desktopHref}
          onClick={(e) => handleClick(e, 'sticky-desktop', desktopHref)}
          aria-label={isEnglish ? 'Contact us on WhatsApp' : 'Contactar por WhatsApp'}
          className="group flex items-center gap-3 bg-[#128C7E] hover:bg-[#0e6b60] text-white pl-4 pr-6 py-3 rounded-full shadow-2xl font-semibold transition-all duration-300 hover:scale-105"
          style={{ boxShadow: '0 4px 24px 0 rgba(18,140,126,0.45)' }}
        >
          {/* Icono con anillo pulse */}
          <span className="relative flex h-9 w-9 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-20" />
            <span className="relative flex items-center justify-center bg-white/20 rounded-full h-9 w-9">
              <WhatsAppIcon className="h-5 w-5" />
            </span>
          </span>
          <span className="text-base">WhatsApp</span>
        </a>
      </div>

      {/* Móvil: barra sticky fija en la parte inferior */}
      <div 
        suppressHydrationWarning={true} 
        data-sticky-whatsapp="true"
        className={`${hideMobile ? 'pointer-events-none translate-y-4 opacity-0' : 'translate-y-0 opacity-100'} fixed z-50 max-w-[100dvw] transition duration-200 md:hidden ${mobileVariant === 'floating' || compactMobile ? 'bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3' : 'bottom-0 left-0 right-0 bg-[#25D366]'}`}
      >
        <a
          href={mobileHref}
          onClick={(e) => handleClick(e, 'sticky-mobile', mobileHref)}
          aria-label={isEnglish ? 'Contact us on WhatsApp' : 'Contactar por WhatsApp'}
          title={isEnglish ? 'Contact us on WhatsApp' : 'Contactar por WhatsApp'}
          className={`flex items-center justify-center gap-2 text-white text-sm font-semibold ${mobileVariant === 'floating' || compactMobile ? 'min-h-12 w-12 rounded-full bg-[#128C7E] px-3 shadow-[0_12px_30px_rgba(18,140,126,0.35)]' : 'w-full bg-[#25D366] px-4 py-3'}`}
        >
          <WhatsAppIcon className="h-5 w-5 flex-none" />
          <span className={mobileVariant === 'floating' || compactMobile ? 'sr-only' : ''}>{mobileVariant === 'floating' ? 'WhatsApp' : (isEnglish ? 'Message us on WhatsApp' : 'Escríbenos por WhatsApp')}</span>
        </a>
      </div>
    </>
  );
}

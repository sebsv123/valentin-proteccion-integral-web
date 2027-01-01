'use client';

import { useContactSelection } from './contact-selection';
import { contactHref } from '@/lib/contact-product';
import { pilotLanguageTarget } from '@/lib/editorial-pilot/registry';
import { useBlueprintPartner } from '@/components/extranjeros/blueprint-referral';
import { withBlueprintReferral } from '@/lib/blueprint-referral';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import { productPathnames, unavailableLocalePathnames } from '@/lib/product-locales';
import { useEditorialRoutes } from './editorial-routes';
import type { BlogLocale } from '@/lib/blog-catalog';

const supportedPathnames = new Set(['/herramientas', '/', '/blog', '/autonomos', '/contacto', '/extranjeros', '/extranjeros/alquileres', '/seguros', '/seguros/salud', '/seguros/salud-extranjeros', '/internacional', '/internacional/peru', '/internacional/australia', '/internacional/india', '/internacional/corea-del-sur', '/como-te-ayudamos', '/sobre-nosotros', '/opiniones', '/aviso-legal', '/privacidad', '/cookies', '/empresas', '/empresas/salud', '/empresas/ciberseguridad', '/para/autonomos', '/para/familias', '/para/jovenes-profesionales', '/para/seniors', ...Object.keys(productPathnames)]);

const localizedPathToInternal: Record<string, string> = {
  '/tools': '/herramientas',
  '/insurance': '/seguros',
  '/insurance/health': '/seguros/salud',
  '/insurance/health/foreigners': '/seguros/salud-extranjeros',
  '/business': '/empresas',
  '/business/health-insurance': '/empresas/salud',
  '/business/cybersecurity': '/empresas/ciberseguridad',
  '/for/self-employed': '/autonomos',
  '/foreigners': '/extranjeros',
  '/foreigners/rentals': '/extranjeros/alquileres',
  '/contact': '/contacto',
  '/international': '/internacional',
  '/how-we-help': '/como-te-ayudamos',
  '/about-us': '/sobre-nosotros',
  '/reviews': '/opiniones',
  '/legal-notice': '/aviso-legal',
  '/privacy': '/privacidad',
  '/cookies': '/cookies',
  '/for/families': '/para/familias',
  '/for/young-professionals': '/para/jovenes-profesionales',
  '/for/seniors': '/para/seniors',
};

for (const [internalPath, localizedPath] of Object.entries(productPathnames)) {
  localizedPathToInternal[localizedPath] = internalPath;
  localizedPathToInternal[localizedPath.replace(/^\/en/, '')] = internalPath;
}

function toInternalPath(pathname: string) {
  const withoutLocale = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return localizedPathToInternal[pathname] ?? localizedPathToInternal[withoutLocale] ?? withoutLocale;
}

export function LanguageSwitcher({ tone = 'dark', appearance = 'pill' }: { tone?: 'dark' | 'light'; appearance?: 'pill' | 'plain' }) {
  const entries = useEditorialRoutes();
  const partner = useBlueprintPartner();
  const locale = useLocale() as BlogLocale;
  const pathname = usePathname();
  const t = useTranslations('common');
  const mutedText = tone === 'light' ? 'text-white/85' : 'text-[#0b2e6b]/80';
  const activeText = tone === 'light' ? 'text-white' : 'text-[#0b2e6b]';
  const controlStyle = tone === 'light'
    ? 'border-white/20 text-white/90 hover:bg-white/10'
    : 'border-[#0b2e6b]/15 text-[#0b2e6b] hover:bg-[#0b2e6b]/[0.05]';
  const controlClassName = appearance === 'plain'
    ? `inline-flex min-h-10 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full px-2.5 text-xs font-bold transition-colors hover:bg-white/55 ${tone === 'light' ? 'text-white' : 'text-[#0b2e6b]'}`
    : `inline-flex min-w-[62px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-bold transition-colors ${controlStyle}`;
  const languageText = (active: boolean) => appearance === 'plain' || active ? activeText : mutedText;
  // next-intl exposes a locale-independent pathname. Use it consistently for
  // hard loads and client navigation so route-pair mapping cannot fall back to
  // the language home page.
  const selection = useContactSelection();
  const effectivePathname = toInternalPath(pathname);
  if (effectivePathname === '/herramientas') return <a className={controlClassName} href={withBlueprintReferral(locale === 'es' ? '/en/tools' : '/herramientas', partner)}>{locale === 'es' ? 'EN' : 'ES'}</a>;
  const localeUnavailable = (unavailableLocalePathnames[locale] as readonly string[]).includes(effectivePathname);
  const currentPath = locale === 'en' ? '/en' + effectivePathname : effectivePathname;
  const articleId = effectivePathname.startsWith('/blog/')
    ? entries.find(([path]) => path === currentPath)?.[1] : undefined;
  const alternate = articleId
    ? entries.find(([path, id]) => id === articleId && path !== currentPath)?.[0] : undefined;
  const blogEquivalent = effectivePathname === '/blog' || Boolean(alternate);
  const visaPath = effectivePathname.startsWith('/visa-health-insurance') || effectivePathname.startsWith('/visados/seguro-medico');
  const visaPairs = [['/visados/seguro-medico', '/en/visa-health-insurance'], ['/visados/seguro-medico/estudios', '/en/visa-health-insurance/student-visa'], ['/visados/seguro-medico/residencia-no-lucrativa', '/en/visa-health-insurance/non-lucrative-residence'], ['/visados/seguro-medico/teletrabajo-internacional', '/en/visa-health-insurance/digital-nomad'], ['/visados/seguro-medico/requisitos-consulares', '/en/visa-health-insurance/consulate-requirements']];
  const visaPair = partner ? visaPairs.find((pair) => pair.includes(pathname) || pair.includes(`/en${effectivePathname}`)) : undefined;
  const supported = (visaPath && Boolean(visaPair)) || supportedPathnames.has(effectivePathname) || blogEquivalent;

  const pilotTarget = pilotLanguageTarget(pathname, locale);
  if (pilotTarget) return <a href={withBlueprintReferral(pilotTarget, partner)} hrefLang={locale === 'es' ? 'en' : 'es'} className={controlClassName} aria-label={locale === 'es' ? 'ES / EN · Leer en inglés' : 'ES / EN · Read in Spanish'}>ES / EN</a>;

  if (!supported || localeUnavailable) {
    return <span className={`inline-flex min-w-[62px] shrink-0 justify-center whitespace-nowrap text-xs font-semibold ${tone === 'light' ? 'text-white/45' : 'text-[#0b2e6b]/45'}`} title="English version not available for this page" aria-disabled="true">ES / EN</span>;
  }

  const targetLocale = locale === 'es' ? 'en' : 'es';
  if (visaPair) return <a href={withBlueprintReferral(visaPair[targetLocale === 'en' ? 1 : 0], partner)} className={controlClassName} aria-label={`ES / EN · ${t('language')}: ${targetLocale === 'en' ? t('english') : t('spanish')}`}>ES / EN</a>;
  if (effectivePathname === '/blog') {
    return <a href={targetLocale === 'en' ? '/en/blog' : '/blog'} aria-label={`ES / EN · ${t('language')}: ${targetLocale === 'en' ? t('english') : t('spanish')}`} className={controlClassName}><span className={languageText(locale === 'es')}>ES</span><span className={appearance === 'plain' ? activeText : mutedText}>/</span><span className={languageText(locale === 'en')}>EN</span></a>;
  }
  if (alternate) {
    return <a href={withBlueprintReferral(alternate, partner)} aria-label={`ES / EN · ${t('language')}: ${targetLocale === 'en' ? t('english') : t('spanish')}`} className={controlClassName}><span className={languageText(locale === 'es')}>ES</span><span className={appearance === 'plain' ? activeText : mutedText}>/</span><span className={languageText(locale === 'en')}>EN</span></a>;
  }
  if (effectivePathname === '/') {
    return (
      <a
        href={targetLocale === 'en' ? '/en' : '/'}
        aria-label={`ES / EN · ${t('language')}: ${targetLocale === 'en' ? t('english') : t('spanish')}`}
        className={controlClassName}
      >
        <span className={languageText(locale === 'es')}>ES</span>
        <span className={appearance === 'plain' ? activeText : mutedText}>/</span>
        <span className={languageText(locale === 'en')}>EN</span>
      </a>
    );
  }
  const targetHref = targetLocale === 'en'
    ? ({ '/autonomos': '/en/for/self-employed', '/para/autonomos': '/en/for/self-employed', '/contacto': '/en/contact', '/extranjeros': '/en/foreigners', '/extranjeros/alquileres': '/en/foreigners/rentals', '/seguros': '/en/insurance', '/seguros/salud': '/en/insurance/health', '/seguros/salud-extranjeros': '/en/insurance/health/foreigners', '/internacional': '/en/international', '/internacional/peru': '/en/international/peru', '/internacional/australia': '/en/international/australia', '/internacional/india': '/en/international/india', '/internacional/corea-del-sur': '/en/international/south-korea', '/como-te-ayudamos': '/en/how-we-help', '/sobre-nosotros': '/en/about-us', '/opiniones': '/en/reviews', '/aviso-legal': '/en/legal-notice', '/privacidad': '/en/privacy', '/cookies': '/en/cookies', '/empresas': '/en/business', '/empresas/salud': '/en/business/health-insurance', '/empresas/ciberseguridad': '/en/business/cybersecurity', '/para/familias': '/en/for/families', '/para/jovenes-profesionales': '/en/for/young-professionals', '/para/seniors': '/en/for/seniors', ...productPathnames } as Record<string, string>)[effectivePathname] ?? '/en'
    : ({ '/para/autonomos': '/autonomos', '/contacto': '/contacto', '/extranjeros': '/extranjeros', '/extranjeros/alquileres': '/extranjeros/alquileres', '/seguros': '/seguros', '/seguros/salud': '/seguros/salud', '/seguros/salud-extranjeros': '/seguros/salud-extranjeros', '/internacional': '/internacional', '/internacional/peru': '/internacional/peru', '/internacional/australia': '/internacional/australia', '/internacional/india': '/internacional/india', '/internacional/corea-del-sur': '/internacional/corea-del-sur', '/como-te-ayudamos': '/como-te-ayudamos', '/sobre-nosotros': '/sobre-nosotros', '/opiniones': '/opiniones', '/aviso-legal': '/aviso-legal', '/privacidad': '/privacidad', '/cookies': '/cookies', '/empresas': '/empresas', '/empresas/salud': '/empresas/salud', '/empresas/ciberseguridad': '/empresas/ciberseguridad', '/para/familias': '/para/familias', '/para/jovenes-profesionales': '/para/jovenes-profesionales', '/para/seniors': '/para/seniors', ...Object.fromEntries(Object.keys(productPathnames).map((path) => [path, path])) } as Record<string, string>)[effectivePathname] ?? '/';
  return (
    <a
      href={selection && effectivePathname === '/contacto'
        ? withBlueprintReferral(contactHref(targetLocale, selection.product), selection.partner)
        : withBlueprintReferral(targetHref, partner)}
      aria-label={`ES / EN · ${t('language')}: ${targetLocale === 'en' ? t('english') : t('spanish')}`}
      className={controlClassName}
    >
      <span className={languageText(locale === 'es')}>ES</span>
      <span className={appearance === 'plain' ? activeText : mutedText}>/</span>
      <span className={languageText(locale === 'en')}>EN</span>
    </a>
  );
}

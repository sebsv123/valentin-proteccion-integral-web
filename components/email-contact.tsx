'use client';
import { getBlueprintPartner } from '@/lib/blueprint-referral';
import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Mail, Copy } from 'lucide-react';
import { useBlueprintPartner } from '@/components/extranjeros/blueprint-referral';
import {
  buildEmailHref,
  corporateEmail,
  emailContextForPath,
  type EmailLocale,
  type EmailContext,
} from '@/lib/email-contact';
export function EmailContact({
  locale: givenLocale,
  context,
  partner: givenPartner,
  compact = false,
  className = '',
}: {
  locale?: EmailLocale;
  context?: EmailContext;
  partner?: string;
  compact?: boolean;
  className?: string;
}) {
  const activeLocale = useLocale();
  const locale = givenLocale ?? (activeLocale === 'en' ? 'en' : 'es');
  const en = locale === 'en';
  const pathname = usePathname();
  const contextPartner = useBlueprintPartner();
  const [queryPartner, setQueryPartner] = useState<string | undefined>();
  const [status, setStatus] = useState('');
  useEffect(() => {
    const values = new URLSearchParams(window.location.search).getAll('partner');
    setQueryPartner(values.length === 1 ? getBlueprintPartner(values[0]) : undefined);
  }, [pathname, contextPartner]);
  const href = buildEmailHref(
    locale,
    context ?? emailContextForPath(pathname),
    givenPartner ?? contextPartner ?? queryPartner,
  );
  const label = en ? 'Email us' : 'Enviar un correo electrónico';
  async function copy() {
    try {
      await navigator.clipboard.writeText(corporateEmail);
      setStatus(en ? 'Email address copied.' : 'Dirección de correo copiada.');
    } catch {
      setStatus(
        en
          ? 'Select the visible address to copy it manually.'
          : 'Selecciona la dirección visible para copiarla manualmente.',
      );
    }
  }
  return (
    <div className={className} data-email-contact>
      <a
        href={href}
        title={label}
        aria-label={label}
        className="inline-flex min-h-11 items-center gap-2 rounded-md font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1268c4]"
      >
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className={compact ? 'sr-only min-[1920px]:not-sr-only' : ''}>
          {label}
        </span>
      </a>
      {!compact && (
        <>
          <span
            className="block select-text break-all text-sm"
            data-email-address
          >
            {corporateEmail}
          </span>
          <button
            type="button"
            className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-md text-sm underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1268c4]"
            onClick={copy}
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            {en ? 'Copy address' : 'Copiar dirección'}
          </button>
          <p role="status" className="min-h-5 text-xs">
            {status}
          </p>
        </>
      )}
    </div>
  );
}

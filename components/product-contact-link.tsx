'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSyncExternalStore, type ComponentProps } from 'react';
import { getBlueprintPartner, withBlueprintReferral } from '@/lib/blueprint-referral';
import { contactHref, productFromPath } from '@/lib/contact-product';
import { useContactSelection } from './contact-selection';
import { useBlueprintPartner } from './extranjeros/blueprint-referral';

type Props = ComponentProps<typeof Link>;

function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener);
  return () => window.removeEventListener('popstate', listener);
}

function currentPartner() {
  const values = new URLSearchParams(window.location.search).getAll('partner');
  return values.length === 1 ? getBlueprintPartner(values[0]) : undefined;
}

// A force-static product has no server query. Preserve the product in the HTML,
// then read only the validated referral from the current browser location.
function ReferredContact({ href, ...props }: Props & { href: string }) {
  const partner = useSyncExternalStore(subscribe, currentPartner, () => undefined);
  return <Link {...props} href={withBlueprintReferral(href, partner)} />;
}

export function ProductContactLink({ href, ...props }: Props) {
  const selection = useContactSelection();
  const path = usePathname();
  const product = selection?.product ?? productFromPath(path);
  const contextPartner = useBlueprintPartner();
  const partner = selection?.partner ?? contextPartner;
  if (!product || (href !== '/contacto' && href !== '/en/contact')) {
    return <Link {...props} href={typeof href === 'string' ? withBlueprintReferral(href, contextPartner) : href} />;
  }
  const target = contactHref(href === '/contacto' ? 'es' : 'en', product);
  if (partner) return <Link {...props} href={withBlueprintReferral(target, partner)} />;
  return <ReferredContact {...props} href={target} />;
}

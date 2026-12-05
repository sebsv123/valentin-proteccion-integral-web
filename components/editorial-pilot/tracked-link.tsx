'use client';
import type { ReactNode } from 'react';
import { ReferralLink } from '@/components/extranjeros/blueprint-referral';
import {
  trackPilotEvent,
  type PilotEvent,
} from '@/lib/editorial-pilot/analytics';
import type { PilotId, PilotLocale } from '@/lib/editorial-pilot/registry';
export function PilotTrackedLink({
  id,
  locale,
  event,
  href,
  children,
  className,
  sponsored = false,
}: {
  id: PilotId;
  locale: PilotLocale;
  event: PilotEvent;
  href: string;
  children: ReactNode;
  className?: string;
  sponsored?: boolean;
}) {
  const onClick = () => trackPilotEvent(event, id, locale);
  return href.startsWith('/') ? (
    <ReferralLink href={href} className={className} onClick={onClick}>
      {children}
    </ReferralLink>
  ) : (
    <a
      href={href}
      className={className}
      target="_blank"
      rel={sponsored ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}
      onClick={onClick}
    >
      {children}
    </a>
  );
}

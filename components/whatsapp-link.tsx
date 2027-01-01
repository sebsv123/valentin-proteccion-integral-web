'use client';

import { ReactNode } from 'react';

interface WhatsAppLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  'aria-label'?: string;
}

export function WhatsAppLink({
  href,
  children,
  className,
  target,
  rel,
  'aria-label': ariaLabel,
}: WhatsAppLinkProps) {
  return (
    <a
      href={href}
      data-wa-location="link"
      className={className}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}

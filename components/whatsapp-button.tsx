'use client';

import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { ReactNode } from 'react';

interface WhatsAppButtonProps {
  href: string;
  location: string;
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
}

export function WhatsAppButton({ 
  href, 
  location, 
  children, 
  className = '',
  showIcon = false 
}: WhatsAppButtonProps) {
  return (
    <a 
      href={href}
      data-wa-location={location} target="_blank" rel="noopener noreferrer"
      className={className}
    >
      {showIcon && <WhatsAppIcon className="w-5 h-5" />}
      {children}
    </a>
  );
}

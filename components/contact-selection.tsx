'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { ContactProduct } from '@/lib/contact-product';
import type { BlueprintPartner } from '@/lib/blueprint-referral';

// Only shared by controls on the contact page. Never store form answers in the URL.
const Selection = createContext<{
  product: ContactProduct;
  partner: BlueprintPartner;
  setProduct: (value: ContactProduct) => void;
} | null>(null);

export const useContactSelection = () => useContext(Selection);

export function ContactSelection({ initial, partner, children }: {
  initial: ContactProduct;
  partner: BlueprintPartner;
  children: ReactNode;
}) {
  const [product, setProduct] = useState(initial);
  return <Selection.Provider value={{ product, partner, setProduct }}>{children}</Selection.Provider>;
}

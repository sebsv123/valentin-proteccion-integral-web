'use client';

import { createContext, useContext, type ReactNode } from 'react';

const EditorialRoutes = createContext<[string, string][]>([]);

export function EditorialRoutesProvider({ entries, children }: {
  entries: [string, string][];
  children: ReactNode;
}) {
  return <EditorialRoutes.Provider value={entries}>{children}</EditorialRoutes.Provider>;
}

export function useEditorialRoutes() {
  return useContext(EditorialRoutes);
}

import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { DupeContextValue, FindDupesResponse } from '../types';

const DupeContext = createContext<DupeContextValue | null>(null);

export const DupeProvider = ({ children }: { children: ReactNode }) => {
  const [dupeResult, setDupeResult] = useState<FindDupesResponse | null>(null);
  const [apiFailed, setApiFailed] = useState(false);
  const [searchURL, setSearchURL] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const value: DupeContextValue = {
    dupeResult,
    setDupeResult,
    apiFailed,
    setApiFailed,
    searchURL,
    setSearchURL,
    loading,
    setLoading,
  };

  return <DupeContext.Provider value={value}>{children}</DupeContext.Provider>;
};

export function useDupeContext(): DupeContextValue {
  const context = useContext(DupeContext);
  if (!context) throw new Error('useDupeContext must be used inside a DupeProvider');
  return context;
}

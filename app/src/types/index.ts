import type { Dispatch, ReactNode, SetStateAction } from 'react';

// Mirrors FindDupesResponse in server/src/dupe/types/index.ts
export interface FindDupesResponse {
  targetName: string;
  targetCategory: string;
  targetCopy?: string;
  targetImage?: string;
  targetPrice?: string | number;
  dupeName?: string;
  dupeCategory?: string;
  dupeLink?: string;
  dupeBrand?: string;
  dupeCopy?: string;
  dupeImage?: string;
  dupePrice?: string | number;
}

export interface DupeContextValue {
  dupeResult: FindDupesResponse | null;
  setDupeResult: Dispatch<SetStateAction<FindDupesResponse | null>>;
  apiFailed: boolean;
  setApiFailed: Dispatch<SetStateAction<boolean>>;
  searchURL: string | null;
  setSearchURL: Dispatch<SetStateAction<string | null>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export interface ProductCardProps {
  title: string;
  variant: 'target' | 'dupe';
  image?: string;
  name?: string;
  category?: string;
  description?: string;
  price?: string | number;
  children?: ReactNode;
}

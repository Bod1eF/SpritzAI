export interface ProductDetails {
  name: string;
  image: string;
  text: string;
  price: string;
}

// Raw values read from the DOM, before any interpretation
export interface PageSnapshot {
  url: string;
  title: string;
  heading: string;
  metaTags: { property: string | null; name: string | null; content: string }[];
  jsonLdBlocks: string[];
  productImageUrl: string;
  paragraphs: string[];
  priceElementText: string;
  mainText: string;
}

// Third-party schema.org data, so no field's shape can be trusted
export type JsonLdNode = Record<string, any>;

export interface Dupe {
  name: string;
  category: string;
  link: string | null;
  brand: string | null;
}

export interface TargetAnalysis {
  name: string;
  category: string;
  copy?: string;
  image?: string;
  price?: string | number;
}

export interface DupeAnalysis {
  copy?: string;
  image?: string;
  price?: string | number;
}

export interface FindDupesRequest {
  url?: any;
}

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

export interface ErrorResponse {
  error: string;
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'HttpError';
  }
}
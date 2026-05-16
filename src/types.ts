export interface ProductColor {
  id: string;
  name: string;
  hex: string;
  image: string;
}

export interface ShoeModel {
  id: string;
  name: string;
  description: string;
  category: string;
  colors: ProductColor[];
  price?: number; // Optional, usually B2B quotes don't show prices immediately
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface QuoteItem {
  modelId: string;
  modelName: string;
  colorId: string;
  colorName: string;
  packs: number; // 1 pack = 5 sizes (37, 38, 39, 40, 41)
}

export interface QuoteRequest {
  customerName: string;
  companyName: string;
  phone: string;
  email: string;
  city: string;
  items: QuoteItem[];
  notes?: string;
}

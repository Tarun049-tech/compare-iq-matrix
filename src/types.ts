export interface Review {
  user: string;
  rating: number;
  text: string;
  date: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
}

export interface ProductSpecs {
  [key: string]: string;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  subCategory?: string;
  price: number;
  image: string;
  rating: number;
  reviewCount: number;
  sentimentScore: number; // 0 to 100 representing positive percentage
  expertScore: number; // 0 to 100
  specs: ProductSpecs;
  pros: string[];
  cons: string[];
  reviews: Review[];
  buyUrl?: string;
  extraPrices?: Array<{
    store: string;
    price: number;
    rating: string;
    delivery: string;
    link: string;
  }>;
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: string;
  selectedSubCategories: string[];
  priceRange: [number, number];
  selectedBrands: string[];
  minAIScore: number;
  sortBy: 'aiScore' | 'priceLowHigh' | 'priceHighLow' | 'mostReviewed';
}

export interface ComparisonSlot {
  products: Product[];
}

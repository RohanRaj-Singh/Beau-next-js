export type ProductCategory = 'Serums' | 'Cleansers' | 'Moisturisers' | 'Body' | 'Sets';

export interface BeauProduct {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  regularPrice: number;
  currency: string;
  category: ProductCategory;
  badge?: string;
  shortDescription: string;
  description: string;
  howToUse: string;
  images: string[];
  href: string;
  purchasable: boolean;
  external: boolean;
  /** Average review rating from WooCommerce (0–5). */
  rating?: number;
  /** Approved review/rating count from WooCommerce. */
  reviewCount?: number;
  /** Cross-sell IDs from WooCommerce for the related loop. */
  relatedIds?: number[];
}

export interface ProductReview {
  id: number;
  reviewer: string;
  review: string;
  rating: number;
  verified: boolean;
  date: string;
}

export interface JournalSection {
  heading?: string;
  text: string;
}

export interface JournalEntry {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  date: string;
  sections?: JournalSection[];
}

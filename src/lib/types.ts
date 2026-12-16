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
}

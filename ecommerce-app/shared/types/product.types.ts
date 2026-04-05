export interface Category {
  id: number;
  name: string;
  slug: string;
  parentId?: number;
  imageUrl?: string;
  isActive: boolean;
}

export interface ProductImage {
  id: number;
  productId: number;
  s3Url: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface ProductVariant {
  id: number;
  productId: number;
  name: string;
  value: string;
  priceModifier: number;
  stock: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  salePrice?: number;
  stock: number;
  categoryId: number;
  isActive: boolean;
  images?: ProductImage[];
  variants?: ProductVariant[];
  category?: Category;
}

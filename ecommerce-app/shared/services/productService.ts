import type { Product, Category } from '../types/product.types';

export interface ProductListParams {
  page?: number;
  limit?: number;
  category?: number;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
}

export interface ProductListResponse {
  products: Product[];
  total: number;
  page: number;
  pages: number;
}

export interface ProductService {
  list(params?: ProductListParams): Promise<ProductListResponse>;
  getBySlug(slug: string): Promise<Product>;
  create(data: Partial<Product>, images?: File[]): Promise<Product>;
  update(id: number, data: Partial<Product>): Promise<void>;
  delete(id: number): Promise<void>;
  getCategories(): Promise<Category[]>;
}

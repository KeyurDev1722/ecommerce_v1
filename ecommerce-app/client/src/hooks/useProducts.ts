import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import type { Product } from '@shared/types/product.types';

interface ProductsParams {
  page?: number;
  limit?: number;
  category?: number;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
}

export function useProducts(params: ProductsParams = {}) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => api.get('/products', { params }).then((r) => r.data),
  });
}

export function useProduct(slug: string) {
  return useQuery<Product>({
    queryKey: ['product', slug],
    queryFn: () => api.get(`/products/${slug}`).then((r) => r.data),
    enabled: !!slug,
  });
}

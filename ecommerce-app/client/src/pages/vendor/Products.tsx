import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';

export default function VendorProducts() {
  const { data, isLoading } = useQuery({ queryKey: ['vendor-products'], queryFn: () => api.get('/products').then(r => r.data) });

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Products</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm">+ Add Product</button>
      </div>
      {isLoading ? <div className="animate-pulse h-64 bg-surface rounded-xl" /> : (
        <div className="grid grid-cols-3 gap-6">
          {data?.products?.map((p: { id: number; name: string; price: number; stock: number }) => (
            <div key={p.id} className="bg-surface rounded-xl p-4">
              <h3 className="font-medium">{p.name}</h3>
              <p className="text-primary font-bold">₹{p.price}</p>
              <p className="text-sm opacity-60">Stock: {p.stock}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

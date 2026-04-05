import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';

export default function Shop() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const { data, isLoading } = useProducts({ search, page, limit: 20 });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Shop</h1>
        <input
          className="border rounded-lg px-4 py-2 flex-1 max-w-sm"
          placeholder="Search products..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="bg-surface rounded-xl h-64 animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {data?.products?.map((product: { id: number; slug: string; name: string; images?: { s3Url: string }[]; salePrice?: number; price: number }) => (
              <Link key={product.id} to={`/product/${product.slug}`} className="bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <img
                  src={product.images?.[0]?.s3Url || 'https://via.placeholder.com/300'}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-3">
                  <h3 className="font-medium text-sm truncate">{product.name}</h3>
                  <p className="text-primary font-bold mt-1">₹{product.salePrice || product.price}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-8">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-4 py-2 border rounded disabled:opacity-40">
              Prev
            </button>
            <span className="px-4 py-2">Page {page} of {data?.pages || 1}</span>
            <button disabled={page >= (data?.pages || 1)} onClick={() => setPage(p => p + 1)} className="px-4 py-2 border rounded disabled:opacity-40">
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';

export default function Home() {
  const { data, isLoading } = useProducts({ limit: 8 });

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to {import.meta.env.VITE_APP_NAME || 'Store'}</h1>
        <p className="text-lg opacity-80 mb-8">Discover amazing products at great prices</p>
        <Link to="/shop" className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:opacity-90">
          Shop Now
        </Link>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        {isLoading ? (
          <div className="grid grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-surface rounded-xl h-64 animate-pulse" />
            ))}
          </div>
        ) : (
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
                  <p className="text-primary font-bold mt-1">
                    ₹{product.salePrice || product.price}
                    {product.salePrice && (
                      <span className="text-xs line-through opacity-50 ml-2">₹{product.price}</span>
                    )}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
        <div className="text-center mt-8">
          <Link to="/shop" className="bg-primary text-white px-6 py-2 rounded-lg hover:opacity-90">
            View All Products
          </Link>
        </div>
      </section>
    </div>
  );
}

import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading } = useProduct(slug!);
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<number | undefined>();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  if (isLoading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" /></div>;
  if (!product) return <div className="text-center py-20">Product not found</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="grid grid-cols-2 gap-10">
        {/* Images */}
        <div>
          <img
            src={product.images?.[activeImg]?.s3Url || 'https://via.placeholder.com/500'}
            alt={product.name}
            className="w-full rounded-xl object-cover aspect-square"
          />
          <div className="flex gap-2 mt-3">
            {product.images?.map((img, i) => (
              <img
                key={img.id}
                src={img.s3Url}
                alt=""
                onClick={() => setActiveImg(i)}
                className={`w-16 h-16 rounded-lg object-cover cursor-pointer border-2 ${i === activeImg ? 'border-primary' : 'border-transparent'}`}
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
          <div className="text-2xl font-bold text-primary mb-4">
            ₹{product.salePrice || product.price}
            {product.salePrice && <span className="text-base line-through opacity-50 ml-2">₹{product.price}</span>}
          </div>
          <p className="text-text opacity-70 mb-6">{product.description}</p>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Variant</label>
              <div className="flex gap-2 flex-wrap">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v.id)}
                    className={`px-3 py-1 border rounded-lg text-sm ${selectedVariant === v.id ? 'bg-primary text-white' : ''}`}
                  >
                    {v.name}: {v.value}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Qty */}
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 h-8 border rounded-full">-</button>
            <span className="w-8 text-center">{qty}</span>
            <button onClick={() => setQty(q => q + 1)} className="w-8 h-8 border rounded-full">+</button>
          </div>

          <button
            onClick={() => addItem(product, qty, selectedVariant)}
            className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:opacity-90"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

export default function Cart() {
  const { items, removeItem, updateQty, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-xl mb-4">Your cart is empty</p>
        <Link to="/shop" className="bg-primary text-white px-6 py-2 rounded-lg">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={`${item.product.id}-${item.variantId}`} className="flex items-center gap-4 bg-surface p-4 rounded-xl">
            <img
              src={item.product.images?.[0]?.s3Url || 'https://via.placeholder.com/80'}
              alt={item.product.name}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="font-medium">{item.product.name}</h3>
              <p className="text-primary font-bold">₹{item.product.salePrice || item.product.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQty(item.product.id, item.qty - 1, item.variantId)} className="w-8 h-8 border rounded-full">-</button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.product.id, item.qty + 1, item.variantId)} className="w-8 h-8 border rounded-full">+</button>
            </div>
            <p className="font-bold w-20 text-right">₹{(Number(item.product.salePrice || item.product.price) * item.qty).toFixed(2)}</p>
            <button onClick={() => removeItem(item.product.id, item.variantId)} className="text-red-500 hover:opacity-70">✕</button>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-surface p-6 rounded-xl">
        <div className="flex justify-between text-lg font-bold mb-4">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <button onClick={() => navigate('/checkout')} className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:opacity-90">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

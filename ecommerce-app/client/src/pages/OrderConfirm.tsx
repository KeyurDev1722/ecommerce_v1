import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useOrder } from '../hooks/useOrders';

export default function OrderConfirm() {
  const { id } = useParams<{ id: string }>();
  const { data: order } = useOrder(Number(id));

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="text-6xl mb-4">🎉</div>
      <h1 className="text-2xl font-bold mb-2">Order Confirmed!</h1>
      <p className="text-text opacity-70 mb-6">
        Order #{id} has been placed successfully.
        {order && ` Total: ₹${order.total}`}
      </p>
      <div className="flex gap-4 justify-center">
        <Link to="/my-orders" className="bg-primary text-white px-6 py-2 rounded-lg">View Orders</Link>
        <Link to="/shop" className="border px-6 py-2 rounded-lg">Continue Shopping</Link>
      </div>
    </div>
  );
}

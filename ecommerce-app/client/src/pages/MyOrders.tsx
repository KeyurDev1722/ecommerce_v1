import React from 'react';
import { Link } from 'react-router-dom';
import { useOrders } from '../hooks/useOrders';
import { ORDER_STATUS_LABELS } from '@shared/constants/orderStatus';
import { format } from 'date-fns';

export default function MyOrders() {
  const { data: orders, isLoading } = useOrders();

  if (isLoading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" /></div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      {!orders?.length ? (
        <div className="text-center py-12 text-text opacity-60">No orders yet</div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-surface rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="font-semibold">Order #{order.id}</p>
                <p className="text-sm opacity-60">{format(new Date(order.createdAt), 'dd MMM yyyy')}</p>
                <p className="text-sm mt-1">{order.items?.length || 0} items · ₹{order.total}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  {ORDER_STATUS_LABELS[order.status]}
                </span>
                <Link to={`/track/${order.id}`} className="text-primary text-sm hover:underline">Track</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

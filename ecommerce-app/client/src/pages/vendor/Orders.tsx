import React from 'react';
import { useOrders } from '../../hooks/useOrders';
import { ORDER_STATUS_LABELS } from '@shared/constants/orderStatus';

export default function VendorOrders() {
  const { data: orders, isLoading } = useOrders();

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Orders</h1>
      {isLoading ? <div className="animate-pulse h-64 bg-surface rounded-xl" /> : (
        <div className="space-y-4">
          {orders?.map(order => (
            <div key={order.id} className="bg-surface rounded-xl p-5 flex justify-between items-center">
              <div>
                <p className="font-medium">Order #{order.id}</p>
                <p className="text-sm opacity-60">{order.items?.length || 0} items · ₹{order.total}</p>
              </div>
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                {ORDER_STATUS_LABELS[order.status]}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

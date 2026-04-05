import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../lib/api';
import { ORDER_STATUS_LABELS } from '@shared/constants/orderStatus';
import type { OrderStatus } from '@shared/types/order.types';

export default function AdminOrders() {
  const qc = useQueryClient();
  const { data: orders, isLoading } = useQuery({ queryKey: ['admin-orders'], queryFn: () => api.get('/orders').then(r => r.data) });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) => api.patch(`/orders/${id}/status`, { status }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-orders'] }),
  });

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Orders</h1>
        {isLoading ? <div className="animate-pulse h-64 bg-surface rounded-xl" /> : (
          <div className="bg-surface rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-primary/10">
                <tr>
                  {['ID', 'Customer', 'Total', 'Status', 'Channel', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders?.map((order: { id: number; userId: number; total: number; status: OrderStatus; channel: string }) => (
                  <tr key={order.id} className="border-t hover:bg-primary/5">
                    <td className="px-4 py-3">#{order.id}</td>
                    <td className="px-4 py-3">User #{order.userId}</td>
                    <td className="px-4 py-3">₹{order.total}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                        {ORDER_STATUS_LABELS[order.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 capitalize">{order.channel}</td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus.mutate({ id: order.id, status: e.target.value })}
                        className="border rounded px-2 py-1 text-xs"
                      >
                        {Object.entries(ORDER_STATUS_LABELS).map(([k, v]) => (
                          <option key={k} value={k}>{v}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

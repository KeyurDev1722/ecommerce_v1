import React from 'react';
import { useQuery } from '@tanstack/react-query';
import AdminSidebar from '../../components/admin/AdminSidebar';
import KPICard from '../../components/admin/KPICard';
import api from '../../lib/api';

export default function AdminDashboard() {
  const { data: orders } = useQuery({ queryKey: ['admin-orders'], queryFn: () => api.get('/orders').then(r => r.data) });
  const { data: users } = useQuery({ queryKey: ['admin-users'], queryFn: () => api.get('/users').then(r => r.data) });

  const totalRevenue = orders?.reduce((sum: number, o: { total: number; status: string }) => o.status === 'delivered' ? sum + Number(o.total) : sum, 0) || 0;
  const pendingOrders = orders?.filter((o: { status: string }) => o.status === 'pending').length || 0;

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
        <div className="grid grid-cols-4 gap-6 mb-8">
          <KPICard title="Total Revenue" value={`₹${totalRevenue.toFixed(0)}`} icon="💰" />
          <KPICard title="Total Orders" value={orders?.length || 0} icon="🛒" />
          <KPICard title="Pending Orders" value={pendingOrders} icon="⏳" />
          <KPICard title="Total Users" value={users?.length || 0} icon="👥" />
        </div>
      </main>
    </div>
  );
}

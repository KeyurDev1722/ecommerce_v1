import React from 'react';
import { useQuery } from '@tanstack/react-query';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../lib/api';

export default function AdminProducts() {
  const { data, isLoading } = useQuery({ queryKey: ['admin-products'], queryFn: () => api.get('/products').then(r => r.data) });

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Products</h1>
          <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm">+ Add Product</button>
        </div>
        {isLoading ? <div className="animate-pulse h-64 bg-surface rounded-xl" /> : (
          <div className="bg-surface rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-primary/10">
                <tr>
                  {['ID', 'Name', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data?.products?.map((p: { id: number; name: string; price: number; stock: number; isActive: boolean }) => (
                  <tr key={p.id} className="border-t hover:bg-primary/5">
                    <td className="px-4 py-3">#{p.id}</td>
                    <td className="px-4 py-3">{p.name}</td>
                    <td className="px-4 py-3">₹{p.price}</td>
                    <td className="px-4 py-3">{p.stock}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${p.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {p.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-primary text-xs hover:underline">Edit</button>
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

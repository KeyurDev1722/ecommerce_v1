import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../lib/api';

export default function AdminDisputes() {
  const qc = useQueryClient();
  const { data: disputes, isLoading } = useQuery({ queryKey: ['disputes'], queryFn: () => api.get('/disputes').then(r => r.data) });

  const resolve = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) => api.patch(`/disputes/${id}`, { status }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['disputes'] }),
  });

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Disputes</h1>
        {isLoading ? <div className="animate-pulse h-64 bg-surface rounded-xl" /> : (
          <div className="space-y-4">
            {disputes?.map((d: { id: number; orderId: number; reason: string; status: string }) => (
              <div key={d.id} className="bg-surface rounded-xl p-5 flex items-center justify-between">
                <div>
                  <p className="font-medium">Dispute #{d.id} — Order #{d.orderId}</p>
                  <p className="text-sm opacity-60">{d.reason}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">{d.status}</span>
                  {d.status === 'open' && (
                    <button onClick={() => resolve.mutate({ id: d.id, status: 'resolved' })} className="bg-primary text-white px-3 py-1 rounded text-sm">
                      Resolve
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

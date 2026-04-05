import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../lib/api';

export default function AdminRefunds() {
  const qc = useQueryClient();
  const { data: refunds, isLoading } = useQuery({ queryKey: ['refunds'], queryFn: () => api.get('/refunds').then(r => r.data) });

  const process = useMutation({
    mutationFn: ({ id, action }: { id: number; action: string }) => api.patch(`/refunds/${id}`, { action }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['refunds'] }),
  });

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Refunds</h1>
        {isLoading ? <div className="animate-pulse h-64 bg-surface rounded-xl" /> : (
          <div className="space-y-4">
            {refunds?.map((r: { id: number; amount: number; reason: string; status: string }) => (
              <div key={r.id} className="bg-surface rounded-xl p-5 flex items-center justify-between">
                <div>
                  <p className="font-medium">Refund #{r.id}</p>
                  <p className="text-sm opacity-60">{r.reason}</p>
                  <p className="font-bold text-primary">₹{r.amount}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">{r.status}</span>
                  {r.status === 'requested' && (
                    <>
                      <button onClick={() => process.mutate({ id: r.id, action: 'approve' })} className="bg-green-500 text-white px-3 py-1 rounded text-sm">Approve</button>
                      <button onClick={() => process.mutate({ id: r.id, action: 'reject' })} className="bg-red-500 text-white px-3 py-1 rounded text-sm">Reject</button>
                    </>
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

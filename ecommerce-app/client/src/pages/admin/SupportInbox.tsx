import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../lib/api';
import { useSocket } from '../../hooks/useSocket';
import { SOCKET_EVENTS } from '@shared/constants/socketEvents';

export default function SupportInbox() {
  const qc = useQueryClient();
  const socket = useSocket();
  const { data: tickets, isLoading } = useQuery({ queryKey: ['support-tickets'], queryFn: () => api.get('/support').then(r => r.data) });

  useEffect(() => {
    if (!socket) return;
    socket.emit(SOCKET_EVENTS.ADMIN_GROUPS_JOIN_ALL);
    socket.on(SOCKET_EVENTS.SUPPORT_NEW_TICKET, () => qc.invalidateQueries({ queryKey: ['support-tickets'] }));
    return () => { socket.off(SOCKET_EVENTS.SUPPORT_NEW_TICKET); };
  }, [socket, qc]);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Support Inbox</h1>
        {isLoading ? <div className="animate-pulse h-64 bg-surface rounded-xl" /> : (
          <div className="space-y-3">
            {tickets?.map((t: { id: string; subject: string; status: string; priority: string }) => (
              <Link key={t.id} to={`/admin/support/${t.id}`} className="block bg-surface rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{t.subject}</p>
                    <p className="text-xs opacity-60">#{t.id.slice(0, 8)}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${t.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                      {t.priority}
                    </span>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">{t.status}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

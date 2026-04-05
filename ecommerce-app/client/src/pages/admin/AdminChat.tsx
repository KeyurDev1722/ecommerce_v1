import React, { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../lib/api';
import { useSocket } from '../../hooks/useSocket';
import { useAuth } from '../../hooks/useAuth';
import { SOCKET_EVENTS } from '@shared/constants/socketEvents';

interface GroupMessage { id: string; message: string; senderId: number; sender?: { name: string }; createdAt: string; }

export default function AdminChat() {
  const { user } = useAuth();
  const socket = useSocket();
  const [activeGroup, setActiveGroup] = useState<number | null>(null);
  const [messages, setMessages] = useState<GroupMessage[]>([]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const { data: groups } = useQuery({ queryKey: ['admin-groups'], queryFn: () => api.get('/admin-groups').then(r => r.data) });

  useEffect(() => {
    if (!socket) return;
    socket.emit(SOCKET_EVENTS.ADMIN_GROUPS_JOIN_ALL);
    socket.on(SOCKET_EVENTS.ADMIN_GROUP_MESSAGE_NEW, (msg: GroupMessage) => {
      setMessages(prev => [...prev, msg]);
    });
    return () => { socket.off(SOCKET_EVENTS.ADMIN_GROUP_MESSAGE_NEW); };
  }, [socket]);

  useEffect(() => {
    if (!activeGroup) return;
    api.get(`/admin-groups/${activeGroup}/messages`).then(r => setMessages(r.data));
  }, [activeGroup]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !activeGroup) return;
    socket?.emit(SOCKET_EVENTS.ADMIN_GROUP_MESSAGE, { groupId: activeGroup, message: input.trim(), type: 'text' });
    setInput('');
  };

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex flex-1">
        {/* Channel list */}
        <div className="w-48 bg-surface border-r p-4">
          <h2 className="font-semibold mb-3 text-sm">Channels</h2>
          {groups?.map((g: { id: number; name: string }) => (
            <button
              key={g.id}
              onClick={() => setActiveGroup(g.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm mb-1 ${activeGroup === g.id ? 'bg-primary text-white' : 'hover:bg-primary/10'}`}
            >
              # {g.name}
            </button>
          ))}
        </div>

        {/* Chat area */}
        <main className="flex-1 flex flex-col p-6">
          {activeGroup ? (
            <>
              <div className="flex-1 overflow-y-auto space-y-3 mb-4" style={{ maxHeight: 500 }}>
                {messages.map(msg => (
                  <div key={msg.id} className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[60%] px-3 py-2 rounded-xl text-sm ${msg.senderId === user?.id ? 'bg-primary text-white' : 'bg-white border'}`}>
                      {msg.senderId !== user?.id && <p className="text-xs opacity-60 mb-1">{msg.sender?.name}</p>}
                      {msg.message}
                    </div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>
              <div className="flex gap-2">
                <input
                  className="flex-1 border rounded-lg px-4 py-2"
                  placeholder="Message..."
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()}
                />
                <button onClick={sendMessage} className="bg-primary text-white px-4 py-2 rounded-lg">Send</button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center opacity-40">Select a channel</div>
          )}
        </main>
      </div>
    </div>
  );
}

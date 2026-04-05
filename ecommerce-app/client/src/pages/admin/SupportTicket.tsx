import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AdminSidebar from '../../components/admin/AdminSidebar';
import api from '../../lib/api';
import { useSocket } from '../../hooks/useSocket';
import { useAuth } from '../../hooks/useAuth';
import { SOCKET_EVENTS } from '@shared/constants/socketEvents';
import type { ChatMessage } from '@shared/types/chat.types';

export default function SupportTicket() {
  const { ticketId } = useParams<{ ticketId: string }>();
  const { user } = useAuth();
  const socket = useSocket();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const { data } = useQuery({
    queryKey: ['ticket', ticketId],
    queryFn: () => api.get(`/support/${ticketId}`).then(r => r.data),
  });

  useEffect(() => {
    if (data?.messages) setMessages(data.messages);
  }, [data]);

  useEffect(() => {
    if (!socket || !ticketId) return;
    socket.emit(SOCKET_EVENTS.SUPPORT_ASSIGN, { ticketId });
    socket.on(SOCKET_EVENTS.CHAT_MESSAGE_NEW, (msg: ChatMessage) => {
      setMessages(prev => [...prev, msg]);
    });
    return () => { socket.off(SOCKET_EVENTS.CHAT_MESSAGE_NEW); };
  }, [socket, ticketId]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    socket?.emit(SOCKET_EVENTS.CHAT_MESSAGE, { ticketId, message: input.trim(), type: 'text' });
    setInput('');
  };

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 flex flex-col p-8">
        <h1 className="text-xl font-bold mb-4">Ticket #{ticketId?.slice(0, 8)}</h1>
        <div className="flex-1 bg-surface rounded-xl p-4 overflow-y-auto space-y-3 mb-4" style={{ maxHeight: 500 }}>
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[60%] px-3 py-2 rounded-xl text-sm ${msg.senderId === user?.id ? 'bg-primary text-white' : 'bg-white border'}`}>
                <p className="text-xs opacity-60 mb-1">{msg.senderRole}</p>
                {msg.message}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
        <div className="flex gap-2">
          <input
            className="flex-1 border rounded-lg px-4 py-2"
            placeholder="Type a reply..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage} className="bg-primary text-white px-4 py-2 rounded-lg">Send</button>
        </div>
      </main>
    </div>
  );
}

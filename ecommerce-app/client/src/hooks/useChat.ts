import { useState, useEffect, useCallback } from 'react';
import { useSocket } from '../context/SocketContext';
import type { ChatMessage } from '@shared/types/chat.types';
import { SOCKET_EVENTS } from '@shared/constants/socketEvents';

export function useChat() {
  const socket = useSocket();
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!socket) return;
    socket.on(SOCKET_EVENTS.SUPPORT_STARTED, ({ ticketId: id }: { ticketId: string }) => {
      setTicketId(id);
    });
    socket.on(SOCKET_EVENTS.CHAT_MESSAGE_NEW, (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);
    });
    return () => {
      socket.off(SOCKET_EVENTS.SUPPORT_STARTED);
      socket.off(SOCKET_EVENTS.CHAT_MESSAGE_NEW);
    };
  }, [socket]);

  const startChat = useCallback((subject: string) => {
    socket?.emit(SOCKET_EVENTS.SUPPORT_START, { subject });
    setIsOpen(true);
  }, [socket]);

  const sendMessage = useCallback((message: string) => {
    if (!ticketId) return;
    socket?.emit(SOCKET_EVENTS.CHAT_MESSAGE, { ticketId, message, type: 'text' });
  }, [socket, ticketId]);

  const closeChat = useCallback((rating?: number) => {
    if (!ticketId) return;
    socket?.emit(SOCKET_EVENTS.SUPPORT_CLOSE, { ticketId, rating });
    setIsOpen(false);
    setTicketId(null);
    setMessages([]);
  }, [socket, ticketId]);

  return { ticketId, messages, isOpen, startChat, sendMessage, closeChat, setIsOpen };
}

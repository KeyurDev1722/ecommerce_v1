import type { SupportTicket, ChatMessage } from '../types/chat.types';

export interface ChatService {
  listTickets(): Promise<SupportTicket[]>;
  getTicket(id: string): Promise<{ ticket: SupportTicket; messages: ChatMessage[] }>;
}

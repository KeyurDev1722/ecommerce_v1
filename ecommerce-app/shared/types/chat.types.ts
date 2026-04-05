export type TicketStatus = 'open' | 'assigned' | 'resolved' | 'closed';
export type MessageType = 'text' | 'image' | 'file';
export type SenderRole = 'customer' | 'admin' | 'system';

export interface SupportTicket {
  id: string;
  customerId: number;
  agentId?: number;
  subject: string;
  status: TicketStatus;
  priority?: 'low' | 'medium' | 'high';
  rating?: number;
  closedAt?: Date;
  createdAt: Date;
}

export interface ChatMessage {
  id: string;
  ticketId: string;
  senderId: number;
  senderRole: SenderRole;
  message: string;
  type: MessageType;
  fileUrl?: string;
  readAt?: Date;
  createdAt: Date;
}

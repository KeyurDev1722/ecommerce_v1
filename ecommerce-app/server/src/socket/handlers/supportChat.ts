import { Server, Socket } from 'socket.io';
import SupportTicket from '../../models/SupportTicket';
import ChatMessage from '../../models/ChatMessage';
import User from '../../models/User';
import { pushNotificationService } from '../../services/pushNotificationService';

export const supportChatHandler = (io: Server, socket: Socket): void => {
  socket.on('support:start', async ({ subject }: { subject: string }) => {
    try {
      const ticket = await SupportTicket.create({
        customerId: socket.data.user.id,
        subject,
        status: 'open',
      });
      socket.join(`support:${ticket.id}`);
      io.to('admin:panel').emit('support:new_ticket', { ticket });
      socket.emit('support:started', { ticketId: ticket.id });
    } catch (err) {
      socket.emit('error', { message: 'Failed to create ticket' });
    }
  });

  socket.on('chat:message', async ({ ticketId, message, type = 'text' }: { ticketId: string; message: string; type?: string }) => {
    try {
      const msg = await ChatMessage.create({
        ticketId,
        senderId: socket.data.user.id,
        senderRole: socket.data.user.role,
        message,
        type: type as 'text' | 'image' | 'file',
      });
      io.to(`support:${ticketId}`).emit('chat:message:new', {
        ...msg.toJSON(),
        sender: { id: socket.data.user.id, name: socket.data.user.name },
      });

      // Push notification if customer is offline
      const ticket = await SupportTicket.findByPk(ticketId);
      if (ticket && socket.data.user.role === 'admin' && ticket.customerId) {
        await pushNotificationService.supportReply(ticket.customerId, ticketId);
      }
    } catch (err) {
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  socket.on('chat:typing', ({ ticketId, isTyping }: { ticketId: string; isTyping: boolean }) => {
    socket.to(`support:${ticketId}`).emit('chat:typing', {
      userId: socket.data.user.id,
      isTyping,
    });
  });

  socket.on('support:assign', async ({ ticketId }: { ticketId: string }) => {
    try {
      await SupportTicket.update(
        { agentId: socket.data.user.id, status: 'assigned' },
        { where: { id: ticketId } }
      );
      socket.join(`support:${ticketId}`);
      io.to(`support:${ticketId}`).emit('support:agent_joined', {
        agentName: socket.data.user.name,
      });
    } catch (err) {
      socket.emit('error', { message: 'Failed to assign ticket' });
    }
  });

  socket.on('support:close', async ({ ticketId, rating }: { ticketId: string; rating?: number }) => {
    try {
      await SupportTicket.update(
        { status: 'closed', rating, closedAt: new Date() },
        { where: { id: ticketId } }
      );
      io.to(`support:${ticketId}`).emit('support:closed', { ticketId });
    } catch (err) {
      socket.emit('error', { message: 'Failed to close ticket' });
    }
  });
};

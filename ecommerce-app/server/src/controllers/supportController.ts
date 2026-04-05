import { Request, Response } from 'express';
import SupportTicket from '../models/SupportTicket';
import ChatMessage from '../models/ChatMessage';

export const supportController = {
  async listTickets(req: Request, res: Response) {
    const where = req.user!.role === 'admin' ? {} : { customerId: req.user!.id };
    const tickets = await SupportTicket.findAll({ where, order: [['createdAt', 'DESC']] });
    res.json(tickets);
  },

  async getTicket(req: Request, res: Response) {
    const ticket = await SupportTicket.findByPk(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    const messages = await ChatMessage.findAll({ where: { ticketId: ticket.id }, order: [['createdAt', 'ASC']] });
    res.json({ ticket, messages });
  },
};

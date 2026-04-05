import { Request, Response } from 'express';
import Refund from '../models/Refund';
import Payment from '../models/Payment';
import Order from '../models/Order';
import { paymentService } from '../services/payment/PaymentService';
import { emailService } from '../services/emailService';
import User from '../models/User';

export const refundController = {
  async request(req: Request, res: Response) {
    const { orderId, reason } = req.body;
    const payment = await Payment.findOne({ where: { orderId, status: 'success' } });
    if (!payment) return res.status(400).json({ message: 'No successful payment found for this order' });

    const refund = await Refund.create({ paymentId: payment.id, amount: payment.amount, reason });
    res.status(201).json(refund);
  },

  async list(_req: Request, res: Response) {
    const refunds = await Refund.findAll({ include: [{ model: Payment }], order: [['requestedAt', 'DESC']] });
    res.json(refunds);
  },

  async process(req: Request, res: Response) {
    const { action, reason } = req.body;
    const refund = await Refund.findByPk(req.params.id, { include: [{ model: Payment }] });
    if (!refund) return res.status(404).json({ message: 'Refund not found' });

    if (action === 'approve') {
      const refundId = await paymentService.refund(refund.paymentId, refund.amount);
      await refund.update({ status: 'processed', processedAt: new Date() });
      const payment = await Payment.findByPk(refund.paymentId);
      if (payment) await Order.update({ status: 'refunded' }, { where: { id: payment.orderId } });
      res.json({ message: 'Refund processed', refundId });
    } else {
      await refund.update({ status: 'rejected' });
      res.json({ message: 'Refund rejected' });
    }
  },
};

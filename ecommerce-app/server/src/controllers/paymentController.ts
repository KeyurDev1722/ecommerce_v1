import { Request, Response } from 'express';
import { paymentService } from '../services/payment/PaymentService';
import { paymentRegistry } from '../services/payment/PaymentProviderRegistry';
import Payment from '../models/Payment';
import Order from '../models/Order';
import { shippingService } from '../services/shipping/ShippingService';
import { pushNotificationService } from '../services/pushNotificationService';
import type { PaymentProvider } from '../../../shared/types/payment.types';

export const paymentController = {
  async initiate(req: Request, res: Response) {
    const { orderId, provider } = req.body;
    const result = await paymentService.initiate(orderId, provider as PaymentProvider);
    res.json(result);
  },

  async mobilePayload(req: Request, res: Response) {
    const { orderId } = req.body;
    const payload = await paymentService.getMobileSdkPayload(orderId);
    res.json(payload);
  },

  async webhook(req: Request, res: Response) {
    const providerName = req.params.provider as PaymentProvider;
    try {
      const provider = paymentRegistry.get(providerName);
      const txnId = provider.validateWebhook(
        req.headers as Record<string, string>,
        req.body
      );

      const payment = await Payment.findOne({ where: { providerTxnId: txnId } });
      if (payment) {
        await payment.update({ status: 'success', paidAt: new Date() });
        const order = await Order.findByPk(payment.orderId);
        if (order) {
          await order.update({ status: 'confirmed' });
          await shippingService.create(order.id);
          await pushNotificationService.orderConfirmed(order.userId, order.id);
          const io = req.app.get('io');
          io?.to(`order:${order.id}`).emit('order:status:update', { orderId: order.id, status: 'confirmed' });
          io?.to(`user:${order.userId}`).emit('notification:push', {
            title: 'Order Confirmed!',
            body: `Order #${order.id} confirmed.`,
          });
        }
      }
      res.json({ status: 'ok' });
    } catch (err) {
      res.status(400).json({ message: 'Webhook validation failed' });
    }
  },
};

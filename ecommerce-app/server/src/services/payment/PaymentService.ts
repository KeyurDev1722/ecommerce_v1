import Payment from '../../models/Payment';
import Order from '../../models/Order';
import { paymentRegistry } from './PaymentProviderRegistry';
import type { PaymentProvider } from '../../../../shared/types/payment.types';

export const paymentService = {
  async initiate(orderId: number, providerName?: PaymentProvider) {
    const order = await Order.findByPk(orderId);
    if (!order) throw new Error('Order not found');

    const provider = providerName
      ? paymentRegistry.get(providerName)
      : paymentRegistry.getDefault();

    const payment = await Payment.create({
      orderId,
      provider: provider.name as PaymentProvider,
      amount: order.total,
      status: 'initiated',
    });

    const result = await provider.initiate({
      orderId,
      amount: order.total,
      userId: order.userId,
      userEmail: '',
    });

    return { payment, ...result };
  },

  async handleWebhookSuccess(providerName: PaymentProvider, providerTxnId: string) {
    const payment = await Payment.findOne({ where: { providerTxnId } });
    if (!payment) return;
    await payment.update({ status: 'success', paidAt: new Date() });
    await Order.update({ status: 'confirmed' }, { where: { id: payment.orderId } });
  },

  async refund(paymentId: number, amount: number) {
    const payment = await Payment.findByPk(paymentId);
    if (!payment) throw new Error('Payment not found');
    const provider = paymentRegistry.get(payment.provider);
    const refundId = await provider.refund(payment.providerTxnId!, amount);
    await payment.update({ status: 'refunded' });
    return refundId;
  },

  async getMobileSdkPayload(orderId: number) {
    const order = await Order.findByPk(orderId);
    if (!order) throw new Error('Order not found');
    const provider = paymentRegistry.getDefault();
    if (!provider.getMobileSdkPayload) throw new Error('Mobile SDK not supported');
    return provider.getMobileSdkPayload({ orderId, amount: order.total, userId: order.userId, userEmail: '' });
  },
};

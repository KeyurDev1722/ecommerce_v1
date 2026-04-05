import cron from 'node-cron';
import Payment from '../models/Payment';
import Order from '../models/Order';
import { paymentRegistry } from '../services/payment/PaymentProviderRegistry';
import type { PaymentProvider } from '../../../shared/types/payment.types';

export function startPaymentSync(): void {
  // Run every 30 minutes — sync missed webhook payments
  cron.schedule('*/30 * * * *', async () => {
    console.log('[CRON] Syncing pending payments...');
    const pending = await Payment.findAll({ where: { status: 'initiated' } });
    for (const payment of pending) {
      if (!payment.providerTxnId) continue;
      try {
        const provider = paymentRegistry.get(payment.provider as PaymentProvider);
        const success = await provider.verify(payment.providerTxnId);
        if (success) {
          await payment.update({ status: 'success', paidAt: new Date() });
          await Order.update({ status: 'confirmed' }, { where: { id: payment.orderId } });
        }
      } catch (err) {
        console.error(`[CRON] Payment sync failed for payment ${payment.id}:`, err);
      }
    }
  });
}

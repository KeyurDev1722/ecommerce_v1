import Razorpay from 'razorpay';
import crypto from 'crypto';
import type { IPaymentProvider } from '../IPaymentProvider';
import type { PaymentInitiateRequest, PaymentInitiateResponse } from '../../../../../shared/types/payment.types';

export class RazorpayProvider implements IPaymentProvider {
  readonly name = 'razorpay';

  private get client() {
    return new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });
  }

  async initiate(req: PaymentInitiateRequest): Promise<PaymentInitiateResponse> {
    const order = await this.client.orders.create({
      amount: req.amount * 100,
      currency: req.currency || 'INR',
      receipt: `order_${req.orderId}`,
    });
    return {
      paymentId: req.orderId,
      sdkPayload: {
        key: process.env.RAZORPAY_KEY_ID,
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        name: process.env.VITE_APP_NAME || 'Store',
        prefill: { email: req.userEmail, contact: req.userPhone },
      },
    };
  }

  async verify(providerTxnId: string): Promise<boolean> {
    try {
      const payment = await this.client.payments.fetch(providerTxnId);
      return payment.status === 'captured';
    } catch {
      return false;
    }
  }

  async refund(providerTxnId: string, amount: number): Promise<string> {
    const refund = await this.client.payments.refund(providerTxnId, { amount: amount * 100 });
    return refund.id;
  }

  validateWebhook(headers: Record<string, string>, body: unknown): string {
    const signature = headers['x-razorpay-signature'];
    const expected = crypto
      .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET!)
      .update(JSON.stringify(body))
      .digest('hex');
    if (signature !== expected) throw new Error('Invalid webhook signature');
    const event = body as Record<string, Record<string, Record<string, string>>>;
    return event.payload?.payment?.entity?.id || '';
  }
}

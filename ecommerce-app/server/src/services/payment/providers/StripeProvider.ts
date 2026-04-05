import Stripe from 'stripe';
import type { IPaymentProvider } from '../IPaymentProvider';
import type { PaymentInitiateRequest, PaymentInitiateResponse } from '../../../../../shared/types/payment.types';

export class StripeProvider implements IPaymentProvider {
  readonly name = 'stripe';

  private get client() {
    return new Stripe(process.env.STRIPE_SECRET_KEY!);
  }

  async initiate(req: PaymentInitiateRequest): Promise<PaymentInitiateResponse> {
    const session = await this.client.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: (req.currency || 'inr').toLowerCase(),
          product_data: { name: `Order #${req.orderId}` },
          unit_amount: req.amount * 100,
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: `${req.redirectUrl}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: req.redirectUrl,
      customer_email: req.userEmail,
      metadata: { orderId: String(req.orderId) },
    });
    return { paymentId: req.orderId, redirectUrl: session.url || undefined };
  }

  async verify(providerTxnId: string): Promise<boolean> {
    const session = await this.client.checkout.sessions.retrieve(providerTxnId);
    return session.payment_status === 'paid';
  }

  async refund(providerTxnId: string, amount: number): Promise<string> {
    const refund = await this.client.refunds.create({
      payment_intent: providerTxnId,
      amount: amount * 100,
    });
    return refund.id;
  }

  validateWebhook(headers: Record<string, string>, body: unknown): string {
    const sig = headers['stripe-signature'];
    const event = this.client.webhooks.constructEvent(
      body as string,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
    const session = event.data.object as Stripe.Checkout.Session;
    return session.id;
  }
}

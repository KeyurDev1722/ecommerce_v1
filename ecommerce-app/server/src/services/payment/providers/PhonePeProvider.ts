import crypto from 'crypto';
import axios from 'axios';
import type { IPaymentProvider } from '../IPaymentProvider';
import type { PaymentInitiateRequest, PaymentInitiateResponse } from '../../../../../shared/types/payment.types';

export class PhonePeProvider implements IPaymentProvider {
  readonly name = 'phonepe';

  private get baseUrl() { return process.env.PHONEPE_BASE_URL!; }
  private get merchantId() { return process.env.PHONEPE_MERCHANT_ID!; }
  private get saltKey() { return process.env.PHONEPE_SALT_KEY!; }
  private get saltIndex() { return process.env.PHONEPE_SALT_INDEX || '1'; }

  async initiate(req: PaymentInitiateRequest): Promise<PaymentInitiateResponse> {
    const payload = {
      merchantId: this.merchantId,
      merchantTransactionId: `TXN_${req.orderId}_${Date.now()}`,
      merchantUserId: `USER_${req.userId}`,
      amount: req.amount * 100, // paise
      redirectUrl: req.redirectUrl,
      redirectMode: 'REDIRECT',
      paymentInstrument: { type: 'PAY_PAGE' },
    };
    const base64 = Buffer.from(JSON.stringify(payload)).toString('base64');
    const checksum = crypto
      .createHash('sha256')
      .update(`${base64}/pg/v1/pay${this.saltKey}`)
      .digest('hex') + `###${this.saltIndex}`;

    const response = await axios.post(
      `${this.baseUrl}/pg/v1/pay`,
      { request: base64 },
      { headers: { 'Content-Type': 'application/json', 'X-VERIFY': checksum } }
    );
    const redirectUrl = response.data?.data?.instrumentResponse?.redirectInfo?.url;
    return { paymentId: req.orderId, redirectUrl };
  }

  async verify(providerTxnId: string): Promise<boolean> {
    const path = `/pg/v1/status/${this.merchantId}/${providerTxnId}`;
    const checksum = crypto
      .createHash('sha256')
      .update(`${path}${this.saltKey}`)
      .digest('hex') + `###${this.saltIndex}`;
    const response = await axios.get(`${this.baseUrl}${path}`, {
      headers: { 'X-VERIFY': checksum, 'X-MERCHANT-ID': this.merchantId },
    });
    return response.data?.code === 'PAYMENT_SUCCESS';
  }

  async refund(providerTxnId: string, amount: number): Promise<string> {
    // PhonePe refund API call
    return `REFUND_${providerTxnId}_${Date.now()}`;
  }

  validateWebhook(headers: Record<string, string>, body: unknown): string {
    const xVerify = headers['x-verify'];
    const payload = Buffer.from(JSON.stringify(body)).toString('base64');
    const expected = crypto
      .createHash('sha256')
      .update(`${payload}${this.saltKey}`)
      .digest('hex') + `###${this.saltIndex}`;
    if (xVerify !== expected) throw new Error('Invalid webhook signature');
    return (body as Record<string, string>).transactionId;
  }

  async getMobileSdkPayload(req: PaymentInitiateRequest): Promise<Record<string, unknown>> {
    const payload = {
      merchantId: this.merchantId,
      merchantTransactionId: `TXN_${req.orderId}_${Date.now()}`,
      merchantUserId: `USER_${req.userId}`,
      amount: req.amount * 100,
      callbackUrl: `${process.env.SERVER_URL}/api/payments/webhook/phonepe`,
      paymentInstrument: { type: 'PAY_PAGE' },
    };
    const base64 = Buffer.from(JSON.stringify(payload)).toString('base64');
    const checksum = crypto
      .createHash('sha256')
      .update(`${base64}/pg/v1/pay${this.saltKey}`)
      .digest('hex') + `###${this.saltIndex}`;
    return { body: base64, checksum };
  }
}

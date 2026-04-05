import type { PaymentInitiateRequest, PaymentInitiateResponse } from '../../../../shared/types/payment.types';

export interface IPaymentProvider {
  readonly name: string;
  initiate(req: PaymentInitiateRequest): Promise<PaymentInitiateResponse>;
  verify(providerTxnId: string): Promise<boolean>;
  refund(providerTxnId: string, amount: number): Promise<string>;
  validateWebhook(headers: Record<string, string>, body: unknown): string;
  getMobileSdkPayload?(req: PaymentInitiateRequest): Promise<Record<string, unknown> | null>;
}

export type PaymentProvider = 'phonepe' | 'razorpay' | 'stripe' | 'cash';
export type PaymentStatus = 'initiated' | 'pending' | 'success' | 'failed' | 'refunded';

export interface PaymentRecord {
  id: number;
  orderId: number;
  provider: PaymentProvider;
  providerTxnId?: string;
  amount: number;
  status: PaymentStatus;
  paidAt?: Date;
}

export interface PaymentInitiateRequest {
  orderId: number;
  amount: number;
  currency?: string;
  userId: number;
  userEmail: string;
  userPhone?: string;
  redirectUrl?: string;
}

export interface PaymentInitiateResponse {
  paymentId: number;
  redirectUrl?: string;
  sdkPayload?: Record<string, unknown>;
}

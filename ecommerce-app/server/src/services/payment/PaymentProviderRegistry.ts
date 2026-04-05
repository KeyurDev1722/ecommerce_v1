import type { IPaymentProvider } from './IPaymentProvider';
import { PhonePeProvider } from './providers/PhonePeProvider';
import { RazorpayProvider } from './providers/RazorpayProvider';
import { StripeProvider } from './providers/StripeProvider';
import type { PaymentProvider } from '../../../../shared/types/payment.types';

class PaymentProviderRegistry {
  private providers = new Map<PaymentProvider, IPaymentProvider>();

  constructor() {
    this.register(new PhonePeProvider());
    this.register(new RazorpayProvider());
    this.register(new StripeProvider());
  }

  register(p: IPaymentProvider): void {
    this.providers.set(p.name as PaymentProvider, p);
  }

  get(name: PaymentProvider): IPaymentProvider {
    const provider = this.providers.get(name);
    if (!provider) throw new Error(`Payment provider '${name}' not found`);
    return provider;
  }

  getDefault(): IPaymentProvider {
    return this.get(
      (process.env.DEFAULT_PAYMENT_PROVIDER || 'phonepe') as PaymentProvider
    );
  }
}

export const paymentRegistry = new PaymentProviderRegistry();

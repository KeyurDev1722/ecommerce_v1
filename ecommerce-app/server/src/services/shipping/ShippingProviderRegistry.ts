import type { IShippingProvider } from './IShippingProvider';
import { ShiprocketProvider } from './providers/ShiprocketProvider';
import { ManualProvider } from './providers/ManualProvider';
import type { ShippingProvider } from '../../../../shared/types/shipping.types';

class ShippingProviderRegistry {
  private providers = new Map<ShippingProvider, IShippingProvider>();

  constructor() {
    this.register(new ShiprocketProvider());
    this.register(new ManualProvider());
  }

  register(p: IShippingProvider): void {
    this.providers.set(p.name as ShippingProvider, p);
  }

  get(name: ShippingProvider): IShippingProvider {
    const provider = this.providers.get(name);
    if (!provider) throw new Error(`Shipping provider '${name}' not found`);
    return provider;
  }

  getDefault(): IShippingProvider {
    return this.get(
      (process.env.DEFAULT_SHIPPING_PROVIDER || 'shiprocket') as ShippingProvider
    );
  }
}

export const shippingRegistry = new ShippingProviderRegistry();

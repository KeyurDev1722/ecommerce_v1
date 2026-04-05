import type { Order, OrderStatus } from '../types/order.types';
import type { PaymentProvider } from '../types/payment.types';

export interface CreateOrderPayload {
  items: { productId: number; variantId?: number; qty: number }[];
  address: {
    name: string; phone: string; line1: string;
    line2?: string; city: string; state: string;
    pincode: string; country?: string;
  };
  paymentProvider: PaymentProvider;
  notes?: string;
  channel?: 'online' | 'offline';
}

export interface OrderService {
  list(): Promise<Order[]>;
  getById(id: number): Promise<Order>;
  create(payload: CreateOrderPayload): Promise<{ order: Order; payment?: unknown }>;
  updateStatus(id: number, status: OrderStatus): Promise<void>;
  getConfig(): Promise<{ allowsOnline: boolean; allowsOffline: boolean; mode: string }>;
}

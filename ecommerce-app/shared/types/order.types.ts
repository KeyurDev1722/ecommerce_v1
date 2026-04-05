export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'payment_failed'
  | 'refunded';

export type OrderChannel = 'online' | 'offline';

export interface ShippingAddress {
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  variantId?: number;
  productName: string;
  qty: number;
  price: number;
  gstRate: number;
  gstAmount: number;
}

export interface Order {
  id: number;
  userId: number;
  channel: OrderChannel;
  status: OrderStatus;
  subtotal: number;
  tax: number;
  shippingFee: number;
  discount: number;
  total: number;
  address: ShippingAddress;
  notes?: string;
  createdById?: number;
  items?: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
}

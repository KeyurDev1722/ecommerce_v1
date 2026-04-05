export type ShippingProvider = 'shiprocket' | 'manual' | 'delhivery';
export type ShipmentStatus =
  | 'pending'
  | 'pickup_scheduled'
  | 'in_transit'
  | 'out_for_delivery'
  | 'delivered'
  | 'failed_delivery'
  | 'cancelled';

export interface TrackingEvent {
  id: number;
  shipmentId: number;
  status: string;
  location?: string;
  description?: string;
  eventTime: Date;
}

export interface ShipmentRecord {
  id: number;
  orderId: number;
  provider: ShippingProvider;
  providerOrderId?: string;
  awbCode?: string;
  courierName?: string;
  trackingUrl?: string;
  status: ShipmentStatus;
  events?: TrackingEvent[];
}

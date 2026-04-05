import type { TrackingEvent } from '../../../../shared/types/shipping.types';

export interface CreateShipmentRequest {
  orderId: number;
  address: {
    name: string;
    phone: string;
    line1: string;
    city: string;
    state: string;
    pincode: string;
  };
  weight?: number;
  dimensions?: { length: number; width: number; height: number };
}

export interface IShippingProvider {
  readonly name: string;
  createShipment(req: CreateShipmentRequest): Promise<{
    providerOrderId: string | null;
    awbCode: string | null;
    courierName: string | null;
    trackingUrl: string | null;
  }>;
  getTracking(providerOrderId: string): Promise<TrackingEvent[]>;
  cancelShipment(providerOrderId: string): Promise<boolean>;
  requestReshipment?(providerOrderId: string): Promise<string>;
}

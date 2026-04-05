import type { IShippingProvider, CreateShipmentRequest } from '../IShippingProvider';
import type { TrackingEvent } from '../../../../../shared/types/shipping.types';

export class ManualProvider implements IShippingProvider {
  readonly name = 'manual';

  async createShipment(_req: CreateShipmentRequest) {
    // Manual mode: admin fills AWB and status from /admin/orders
    return {
      providerOrderId: null,
      awbCode: null,
      courierName: null,
      trackingUrl: null,
    };
  }

  async getTracking(_providerOrderId: string): Promise<TrackingEvent[]> {
    // No API — tracking is updated manually by admin
    return [];
  }

  async cancelShipment(_providerOrderId: string): Promise<boolean> {
    return true;
  }
}

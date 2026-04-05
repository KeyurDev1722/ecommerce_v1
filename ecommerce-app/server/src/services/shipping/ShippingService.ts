import Shipment from '../../models/Shipment';
import TrackingEvent from '../../models/TrackingEvent';
import Order from '../../models/Order';
import { shippingRegistry } from './ShippingProviderRegistry';
import type { ShippingProvider } from '../../../../shared/types/shipping.types';
import type { CreateShipmentRequest } from './IShippingProvider';

export const shippingService = {
  async create(orderId: number, providerName?: ShippingProvider) {
    const order = await Order.findByPk(orderId);
    if (!order) throw new Error('Order not found');

    const provider = providerName
      ? shippingRegistry.get(providerName)
      : shippingRegistry.getDefault();

    const address = order.address;
    const result = await provider.createShipment({
      orderId,
      address: {
        name: address.name,
        phone: address.phone,
        line1: address.line1,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      },
    } as CreateShipmentRequest);

    return Shipment.create({
      orderId,
      provider: provider.name as ShippingProvider,
      providerOrderId: result.providerOrderId || undefined,
      awbCode: result.awbCode || undefined,
      courierName: result.courierName || undefined,
      trackingUrl: result.trackingUrl || undefined,
      status: 'pending',
    });
  },

  async syncTracking(shipmentId: number) {
    const shipment = await Shipment.findByPk(shipmentId);
    if (!shipment || !shipment.providerOrderId) return;

    const provider = shippingRegistry.get(shipment.provider);
    const events = await provider.getTracking(shipment.providerOrderId);

    for (const event of events) {
      await TrackingEvent.findOrCreate({
        where: { shipmentId, eventTime: event.eventTime },
        defaults: {
          shipmentId,
          status: event.status,
          location: event.location,
          description: event.description,
          eventTime: event.eventTime,
        },
      });
    }
  },
};

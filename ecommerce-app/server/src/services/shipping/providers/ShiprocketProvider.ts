import axios from 'axios';
import type { IShippingProvider, CreateShipmentRequest } from '../IShippingProvider';
import type { TrackingEvent } from '../../../../../shared/types/shipping.types';

export class ShiprocketProvider implements IShippingProvider {
  readonly name = 'shiprocket';
  private token: string | null = null;

  private async getToken(): Promise<string> {
    if (this.token) return this.token;
    const res = await axios.post('https://apiv2.shiprocket.in/v1/external/auth/login', {
      email: process.env.SHIPROCKET_EMAIL,
      password: process.env.SHIPROCKET_PASSWORD,
    });
    this.token = res.data.token;
    return this.token!;
  }

  async createShipment(req: CreateShipmentRequest) {
    const token = await this.getToken();
    const res = await axios.post(
      'https://apiv2.shiprocket.in/v1/external/orders/create/adhoc',
      {
        order_id: `ORD_${req.orderId}`,
        order_date: new Date().toISOString(),
        pickup_location: 'Primary',
        billing_customer_name: req.address.name,
        billing_phone: req.address.phone,
        billing_address: req.address.line1,
        billing_city: req.address.city,
        billing_state: req.address.state,
        billing_pincode: req.address.pincode,
        billing_country: 'India',
        shipping_is_billing: true,
        order_items: [{ name: `Order #${req.orderId}`, sku: `SKU_${req.orderId}`, units: 1, selling_price: 0 }],
        payment_method: 'Prepaid',
        sub_total: 0,
        length: req.dimensions?.length || 10,
        breadth: req.dimensions?.width || 10,
        height: req.dimensions?.height || 10,
        weight: req.weight || 0.5,
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return {
      providerOrderId: String(res.data.order_id),
      awbCode: res.data.awb_code || null,
      courierName: res.data.courier_name || null,
      trackingUrl: res.data.tracking_url || null,
    };
  }

  async getTracking(providerOrderId: string): Promise<TrackingEvent[]> {
    const token = await this.getToken();
    const res = await axios.get(
      `https://apiv2.shiprocket.in/v1/external/courier/track/shipment/${providerOrderId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const activities = res.data?.tracking_data?.shipment_track_activities || [];
    return activities.map((a: Record<string, string>, i: number) => ({
      id: i,
      shipmentId: 0,
      status: a.activity,
      location: a.location,
      description: a.activity,
      eventTime: new Date(a.date),
    }));
  }

  async cancelShipment(providerOrderId: string): Promise<boolean> {
    const token = await this.getToken();
    await axios.post(
      'https://apiv2.shiprocket.in/v1/external/orders/cancel',
      { ids: [providerOrderId] },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return true;
  }
}

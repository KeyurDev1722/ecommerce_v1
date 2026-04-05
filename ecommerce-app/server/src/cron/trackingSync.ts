import cron from 'node-cron';
import Shipment from '../models/Shipment';
import { shippingService } from '../services/shipping/ShippingService';

export function startTrackingSync(): void {
  // Run every hour
  cron.schedule('0 * * * *', async () => {
    console.log('[CRON] Syncing shipment tracking...');
    const active = await Shipment.findAll({
      where: {
        status: ['pending', 'pickup_scheduled', 'in_transit', 'out_for_delivery'],
      },
    });
    for (const s of active) {
      if (s.provider === 'manual') continue;
      try {
        await shippingService.syncTracking(s.id);
      } catch (err) {
        console.error(`[CRON] Tracking sync failed for shipment ${s.id}:`, err);
      }
    }
    console.log(`[CRON] Tracking sync complete for ${active.length} shipments`);
  });
}

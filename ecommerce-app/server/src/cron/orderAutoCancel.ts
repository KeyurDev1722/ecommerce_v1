import cron from 'node-cron';
import { Op } from 'sequelize';
import Order from '../models/Order';
import { subHours } from 'date-fns';

export function startOrderAutoCancel(): void {
  // Cancel pending orders older than 24 hours
  cron.schedule('0 */6 * * *', async () => {
    console.log('[CRON] Auto-cancelling stale pending orders...');
    const cutoff = subHours(new Date(), 24);
    const [count] = await Order.update(
      { status: 'cancelled' },
      { where: { status: 'pending', createdAt: { [Op.lt]: cutoff } } }
    );
    console.log(`[CRON] Auto-cancelled ${count} orders`);
  });
}

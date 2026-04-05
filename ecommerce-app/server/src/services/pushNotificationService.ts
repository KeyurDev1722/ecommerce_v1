import { admin } from '../config/firebase';
import FcmToken from '../models/FcmToken';
import Notification from '../models/Notification';

export const pushNotificationService = {
  async sendToUser(
    userId: number,
    payload: { title: string; body: string; data?: Record<string, string> }
  ) {
    // Save to DB
    await Notification.create({
      userId,
      type: payload.data?.type || 'general',
      title: payload.title,
      body: payload.body,
      data: payload.data,
    });

    const tokens = await FcmToken.findAll({ where: { userId, isActive: true } });
    if (!tokens.length) return;

    try {
      await admin.messaging().sendEach(
        tokens.map((t) => ({
          token: t.token,
          notification: { title: payload.title, body: payload.body },
          data: payload.data ?? {},
          android: { priority: 'high' as const },
          apns: { payload: { aps: { sound: 'default', badge: 1 } } },
        }))
      );
    } catch (err) {
      console.error('FCM send error:', err);
    }
  },

  orderConfirmed: (userId: number, orderId: number) =>
    pushNotificationService.sendToUser(userId, {
      title: 'Order Confirmed! 🎉',
      body: `Order #${orderId} placed successfully.`,
      data: { type: 'order', orderId: String(orderId) },
    }),

  orderShipped: (userId: number, orderId: number, awb: string) =>
    pushNotificationService.sendToUser(userId, {
      title: 'Your order is on the way! 🚚',
      body: `AWB: ${awb}`,
      data: { type: 'shipment', orderId: String(orderId) },
    }),

  supportReply: (userId: number, ticketId: string) =>
    pushNotificationService.sendToUser(userId, {
      title: 'Support Reply 💬',
      body: 'An agent replied to your query.',
      data: { type: 'support', ticketId },
    }),
};

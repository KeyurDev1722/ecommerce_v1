import { Request, Response } from 'express';
import FcmToken from '../models/FcmToken';
import Notification from '../models/Notification';

export const notificationController = {
  async registerToken(req: Request, res: Response) {
    const { token, platform } = req.body;
    await FcmToken.upsert({ userId: req.user!.id, token, platform, isActive: true, lastUsedAt: new Date() });
    res.json({ message: 'Token registered' });
  },

  async list(req: Request, res: Response) {
    const notifications = await Notification.findAll({
      where: { userId: req.user!.id },
      order: [['createdAt', 'DESC']],
      limit: 50,
    });
    res.json(notifications);
  },

  async markRead(req: Request, res: Response) {
    await Notification.update({ readAt: new Date() }, { where: { id: req.params.id, userId: req.user!.id } });
    res.json({ message: 'Marked as read' });
  },
};

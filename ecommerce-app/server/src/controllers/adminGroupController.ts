import { Request, Response } from 'express';
import AdminGroup from '../models/AdminGroup';
import AdminGroupMember from '../models/AdminGroupMember';
import AdminGroupMessage from '../models/AdminGroupMessage';

export const adminGroupController = {
  async list(req: Request, res: Response) {
    const memberships = await AdminGroupMember.findAll({ where: { adminId: req.user!.id } });
    const groupIds = memberships.map((m) => m.groupId);
    const groups = await AdminGroup.findAll({ where: { id: groupIds } });
    res.json(groups);
  },

  async create(req: Request, res: Response) {
    const { name, description, type, isPrivate, memberIds } = req.body;
    const group = await AdminGroup.create({ name, description, type, isPrivate, createdBy: req.user!.id });
    const members = [req.user!.id, ...(memberIds || [])];
    for (const adminId of members) {
      await AdminGroupMember.create({ groupId: group.id, adminId, role: adminId === req.user!.id ? 'owner' : 'member' });
    }
    res.status(201).json(group);
  },

  async getMessages(req: Request, res: Response) {
    const { groupId } = req.params;
    const { page = 1, limit = 50 } = req.query;
    const messages = await AdminGroupMessage.findAll({
      where: { groupId },
      order: [['createdAt', 'DESC']],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit),
    });
    res.json(messages.reverse());
  },
};

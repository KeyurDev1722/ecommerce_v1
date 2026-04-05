import { Request, Response } from 'express';
import Dispute from '../models/Dispute';

export const disputeController = {
  async create(req: Request, res: Response) {
    const { orderId, reason, evidence } = req.body;
    const dispute = await Dispute.create({ orderId, userId: req.user!.id, reason, evidence });
    res.status(201).json(dispute);
  },

  async list(_req: Request, res: Response) {
    const disputes = await Dispute.findAll({ order: [['createdAt', 'DESC']] });
    res.json(disputes);
  },

  async resolve(req: Request, res: Response) {
    const { status } = req.body;
    const [updated] = await Dispute.update(
      { status, resolvedAt: new Date() },
      { where: { id: req.params.id } }
    );
    if (!updated) return res.status(404).json({ message: 'Dispute not found' });
    res.json({ message: 'Dispute updated' });
  },
};

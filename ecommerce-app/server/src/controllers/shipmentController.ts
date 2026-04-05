import { Request, Response } from 'express';
import Shipment from '../models/Shipment';
import TrackingEvent from '../models/TrackingEvent';
import { shippingService } from '../services/shipping/ShippingService';

export const shipmentController = {
  async getByOrder(req: Request, res: Response) {
    const shipment = await Shipment.findOne({
      where: { orderId: req.params.orderId },
      include: [{ model: TrackingEvent, as: 'events', order: [['eventTime', 'DESC']] }],
    });
    if (!shipment) return res.status(404).json({ message: 'Shipment not found' });
    res.json(shipment);
  },

  async updateManual(req: Request, res: Response) {
    const { awbCode, courierName, trackingUrl, status } = req.body;
    const [updated] = await Shipment.update(
      { awbCode, courierName, trackingUrl, status },
      { where: { id: req.params.id } }
    );
    if (!updated) return res.status(404).json({ message: 'Shipment not found' });
    const shipment = await Shipment.findByPk(req.params.id);
    const io = req.app.get('io');
    io?.to(`order:${shipment?.orderId}`).emit('order:status:update', { orderId: shipment?.orderId, status });
    res.json({ message: 'Shipment updated' });
  },

  async syncTracking(req: Request, res: Response) {
    await shippingService.syncTracking(Number(req.params.id));
    res.json({ message: 'Tracking synced' });
  },
};

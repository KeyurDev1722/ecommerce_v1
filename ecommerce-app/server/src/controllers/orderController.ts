import { Request, Response } from 'express';
import Order from '../models/Order';
import OrderItem from '../models/OrderItem';
import Product from '../models/Product';
import { paymentService } from '../services/payment/PaymentService';
import { shippingService } from '../services/shipping/ShippingService';
import { ORDER_CONFIG } from '../config/orderConfig';
import type { OrderChannel } from '../../../shared/types/order.types';
import type { PaymentProvider } from '../../../shared/types/payment.types';

export const orderController = {
  async getConfig(_req: Request, res: Response) {
    res.json({
      allowsOnline: ORDER_CONFIG.allowsOnline,
      allowsOffline: ORDER_CONFIG.allowsOffline,
      mode: ORDER_CONFIG.channelMode,
    });
  },

  async create(req: Request, res: Response) {
    const { items, address, paymentProvider, notes, channel = 'online' } = req.body;

    if (channel === 'online' && !ORDER_CONFIG.allowsOnline)
      return res.status(400).json({ message: 'Online orders are disabled for this store.' });
    if (channel === 'offline' && !ORDER_CONFIG.allowsOffline)
      return res.status(400).json({ message: 'Offline orders are disabled for this store.' });

    // Calculate totals
    let subtotal = 0;
    const orderItems = [];
    for (const item of items) {
      const product = await Product.findByPk(item.productId);
      if (!product) return res.status(400).json({ message: `Product ${item.productId} not found` });
      const price = Number(product.salePrice || product.price);
      subtotal += price * item.qty;
      orderItems.push({ productId: item.productId, variantId: item.variantId, productName: product.name, qty: item.qty, price });
    }
    const tax = subtotal * 0.18;
    const total = subtotal + tax;

    const status = channel === 'offline' ? 'confirmed' : 'pending';
    const order = await Order.create({
      userId: req.user!.id,
      channel: channel as OrderChannel,
      status,
      subtotal,
      tax,
      shippingFee: 0,
      discount: 0,
      total,
      address,
      notes,
      createdById: channel === 'offline' ? req.user!.id : undefined,
    });

    for (const item of orderItems) {
      await OrderItem.create({ ...item, orderId: order.id, gstRate: 18, gstAmount: item.price * item.qty * 0.18 });
    }

    if (channel === 'offline') {
      await shippingService.create(order.id);
      return res.status(201).json({ order });
    }

    const payment = await paymentService.initiate(order.id, paymentProvider as PaymentProvider);
    res.status(201).json({ order, payment });
  },

  async list(req: Request, res: Response) {
    const where = req.user!.role === 'admin' ? {} : { userId: req.user!.id };
    const orders = await Order.findAll({ where, include: [{ model: OrderItem, as: 'items' }], order: [['createdAt', 'DESC']] });
    res.json(orders);
  },

  async getById(req: Request, res: Response) {
    const order = await Order.findByPk(req.params.id, { include: [{ model: OrderItem, as: 'items' }] });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (req.user!.role !== 'admin' && order.userId !== req.user!.id)
      return res.status(403).json({ message: 'Forbidden' });
    res.json(order);
  },

  async updateStatus(req: Request, res: Response) {
    const { status } = req.body;
    const [updated] = await Order.update({ status }, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ message: 'Order not found' });
    const io = req.app.get('io');
    io?.to(`order:${req.params.id}`).emit('order:status:update', { orderId: req.params.id, status });
    res.json({ message: 'Order status updated' });
  },
};

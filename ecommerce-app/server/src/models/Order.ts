import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';
import type { OrderStatus, OrderChannel, ShippingAddress } from '../../../shared/types/order.types';

interface OrderAttributes {
  id: number;
  userId: number;
  channel: OrderChannel;
  status: OrderStatus;
  subtotal: number;
  tax: number;
  shippingFee: number;
  discount: number;
  total: number;
  address: ShippingAddress;
  notes?: string;
  createdById?: number;
}
interface OrderCreationAttributes extends Optional<OrderAttributes, 'id' | 'tax' | 'shippingFee' | 'discount'> {}

class Order extends Model<OrderAttributes, OrderCreationAttributes> implements OrderAttributes {
  declare id: number;
  declare userId: number;
  declare channel: OrderChannel;
  declare status: OrderStatus;
  declare subtotal: number;
  declare tax: number;
  declare shippingFee: number;
  declare discount: number;
  declare total: number;
  declare address: ShippingAddress;
  declare notes?: string;
  declare createdById?: number;
}

Order.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    channel: { type: DataTypes.ENUM('online', 'offline'), allowNull: false },
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'payment_failed', 'refunded'),
      defaultValue: 'pending',
    },
    subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    tax: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    shippingFee: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    discount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    address: { type: DataTypes.JSON, allowNull: false },
    notes: { type: DataTypes.TEXT },
    createdById: { type: DataTypes.INTEGER },
  },
  { sequelize, tableName: 'orders', timestamps: true }
);

export default Order;

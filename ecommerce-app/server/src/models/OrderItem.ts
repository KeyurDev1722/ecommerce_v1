import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface OrderItemAttributes {
  id: number;
  orderId: number;
  productId: number;
  variantId?: number;
  productName: string;
  qty: number;
  price: number;
  gstRate: number;
  gstAmount: number;
}
interface OrderItemCreationAttributes extends Optional<OrderItemAttributes, 'id' | 'gstRate' | 'gstAmount'> {}

class OrderItem extends Model<OrderItemAttributes, OrderItemCreationAttributes> implements OrderItemAttributes {
  declare id: number;
  declare orderId: number;
  declare productId: number;
  declare variantId?: number;
  declare productName: string;
  declare qty: number;
  declare price: number;
  declare gstRate: number;
  declare gstAmount: number;
}

OrderItem.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    orderId: { type: DataTypes.INTEGER, allowNull: false },
    productId: { type: DataTypes.INTEGER, allowNull: false },
    variantId: { type: DataTypes.INTEGER },
    productName: { type: DataTypes.STRING, allowNull: false },
    qty: { type: DataTypes.INTEGER, allowNull: false },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    gstRate: { type: DataTypes.DECIMAL(5, 2), defaultValue: 18 },
    gstAmount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  },
  { sequelize, tableName: 'order_items', timestamps: false }
);

export default OrderItem;

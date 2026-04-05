import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface RefundAttributes {
  id: number;
  paymentId: number;
  amount: number;
  reason: string;
  status: 'requested' | 'approved' | 'rejected' | 'processed';
  requestedAt: Date;
  processedAt?: Date;
}
interface RefundCreationAttributes extends Optional<RefundAttributes, 'id' | 'requestedAt' | 'status'> {}

class Refund extends Model<RefundAttributes, RefundCreationAttributes> implements RefundAttributes {
  declare id: number;
  declare paymentId: number;
  declare amount: number;
  declare reason: string;
  declare status: 'requested' | 'approved' | 'rejected' | 'processed';
  declare requestedAt: Date;
  declare processedAt?: Date;
}

Refund.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    paymentId: { type: DataTypes.INTEGER, allowNull: false },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    reason: { type: DataTypes.TEXT, allowNull: false },
    status: {
      type: DataTypes.ENUM('requested', 'approved', 'rejected', 'processed'),
      defaultValue: 'requested',
    },
    requestedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    processedAt: { type: DataTypes.DATE },
  },
  { sequelize, tableName: 'refunds', timestamps: false }
);

export default Refund;

import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';
import type { PaymentProvider, PaymentStatus } from '../../../shared/types/payment.types';

interface PaymentAttributes {
  id: number;
  orderId: number;
  provider: PaymentProvider;
  providerTxnId?: string;
  amount: number;
  status: PaymentStatus;
  paidAt?: Date;
}
interface PaymentCreationAttributes extends Optional<PaymentAttributes, 'id' | 'status'> {}

class Payment extends Model<PaymentAttributes, PaymentCreationAttributes> implements PaymentAttributes {
  declare id: number;
  declare orderId: number;
  declare provider: PaymentProvider;
  declare providerTxnId?: string;
  declare amount: number;
  declare status: PaymentStatus;
  declare paidAt?: Date;
}

Payment.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    orderId: { type: DataTypes.INTEGER, allowNull: false },
    provider: { type: DataTypes.ENUM('phonepe', 'razorpay', 'stripe', 'cash'), allowNull: false },
    providerTxnId: { type: DataTypes.STRING },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    status: {
      type: DataTypes.ENUM('initiated', 'pending', 'success', 'failed', 'refunded'),
      defaultValue: 'initiated',
    },
    paidAt: { type: DataTypes.DATE },
  },
  { sequelize, tableName: 'payments', timestamps: true }
);

export default Payment;

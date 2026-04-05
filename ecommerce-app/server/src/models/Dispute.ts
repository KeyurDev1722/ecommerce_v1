import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface DisputeAttributes {
  id: number;
  orderId: number;
  userId: number;
  reason: string;
  evidence?: string;
  status: 'open' | 'under_review' | 'resolved' | 'closed';
  resolvedAt?: Date;
}
interface DisputeCreationAttributes extends Optional<DisputeAttributes, 'id' | 'status'> {}

class Dispute extends Model<DisputeAttributes, DisputeCreationAttributes> implements DisputeAttributes {
  declare id: number;
  declare orderId: number;
  declare userId: number;
  declare reason: string;
  declare evidence?: string;
  declare status: 'open' | 'under_review' | 'resolved' | 'closed';
  declare resolvedAt?: Date;
}

Dispute.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    orderId: { type: DataTypes.INTEGER, allowNull: false },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    reason: { type: DataTypes.TEXT, allowNull: false },
    evidence: { type: DataTypes.TEXT },
    status: {
      type: DataTypes.ENUM('open', 'under_review', 'resolved', 'closed'),
      defaultValue: 'open',
    },
    resolvedAt: { type: DataTypes.DATE },
  },
  { sequelize, tableName: 'disputes', timestamps: true }
);

export default Dispute;

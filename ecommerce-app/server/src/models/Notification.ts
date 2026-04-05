import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface NotificationAttributes {
  id: number;
  userId: number;
  type: string;
  title: string;
  body: string;
  data?: Record<string, string>;
  readAt?: Date;
}
interface NotificationCreationAttributes extends Optional<NotificationAttributes, 'id'> {}

class Notification extends Model<NotificationAttributes, NotificationCreationAttributes> implements NotificationAttributes {
  declare id: number;
  declare userId: number;
  declare type: string;
  declare title: string;
  declare body: string;
  declare data?: Record<string, string>;
  declare readAt?: Date;
}

Notification.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    type: { type: DataTypes.STRING, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    body: { type: DataTypes.TEXT, allowNull: false },
    data: { type: DataTypes.JSON },
    readAt: { type: DataTypes.DATE },
  },
  { sequelize, tableName: 'notifications', timestamps: true }
);

export default Notification;

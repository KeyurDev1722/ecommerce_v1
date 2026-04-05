import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface TrackingEventAttributes {
  id: number;
  shipmentId: number;
  status: string;
  location?: string;
  description?: string;
  eventTime: Date;
}
interface TrackingEventCreationAttributes extends Optional<TrackingEventAttributes, 'id'> {}

class TrackingEvent extends Model<TrackingEventAttributes, TrackingEventCreationAttributes> implements TrackingEventAttributes {
  declare id: number;
  declare shipmentId: number;
  declare status: string;
  declare location?: string;
  declare description?: string;
  declare eventTime: Date;
}

TrackingEvent.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    shipmentId: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false },
    location: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    eventTime: { type: DataTypes.DATE, allowNull: false },
  },
  { sequelize, tableName: 'tracking_events', timestamps: false }
);

export default TrackingEvent;

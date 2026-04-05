import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';
import type { ShippingProvider, ShipmentStatus } from '../../../shared/types/shipping.types';

interface ShipmentAttributes {
  id: number;
  orderId: number;
  provider: ShippingProvider;
  providerOrderId?: string;
  awbCode?: string;
  courierName?: string;
  trackingUrl?: string;
  status: ShipmentStatus;
}
interface ShipmentCreationAttributes extends Optional<ShipmentAttributes, 'id' | 'status'> {}

class Shipment extends Model<ShipmentAttributes, ShipmentCreationAttributes> implements ShipmentAttributes {
  declare id: number;
  declare orderId: number;
  declare provider: ShippingProvider;
  declare providerOrderId?: string;
  declare awbCode?: string;
  declare courierName?: string;
  declare trackingUrl?: string;
  declare status: ShipmentStatus;
}

Shipment.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    orderId: { type: DataTypes.INTEGER, allowNull: false },
    provider: { type: DataTypes.ENUM('shiprocket', 'manual', 'delhivery'), allowNull: false },
    providerOrderId: { type: DataTypes.STRING },
    awbCode: { type: DataTypes.STRING },
    courierName: { type: DataTypes.STRING },
    trackingUrl: { type: DataTypes.STRING },
    status: {
      type: DataTypes.ENUM('pending', 'pickup_scheduled', 'in_transit', 'out_for_delivery', 'delivered', 'failed_delivery', 'cancelled'),
      defaultValue: 'pending',
    },
  },
  { sequelize, tableName: 'shipments', timestamps: true }
);

export default Shipment;

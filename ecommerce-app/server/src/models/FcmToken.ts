import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface FcmTokenAttributes {
  id: number;
  userId: number;
  token: string;
  platform: 'android' | 'ios' | 'web';
  isActive: boolean;
  lastUsedAt?: Date;
}
interface FcmTokenCreationAttributes extends Optional<FcmTokenAttributes, 'id' | 'isActive'> {}

class FcmToken extends Model<FcmTokenAttributes, FcmTokenCreationAttributes> implements FcmTokenAttributes {
  declare id: number;
  declare userId: number;
  declare token: string;
  declare platform: 'android' | 'ios' | 'web';
  declare isActive: boolean;
  declare lastUsedAt?: Date;
}

FcmToken.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    token: { type: DataTypes.TEXT, allowNull: false },
    platform: { type: DataTypes.ENUM('android', 'ios', 'web'), allowNull: false },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    lastUsedAt: { type: DataTypes.DATE },
  },
  { sequelize, tableName: 'fcm_tokens', timestamps: true }
);

export default FcmToken;

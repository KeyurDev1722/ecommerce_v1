import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface AdminGroupAttributes {
  id: number;
  name: string;
  description?: string;
  type: 'channel' | 'direct';
  isPrivate: boolean;
  createdBy: number;
}
interface AdminGroupCreationAttributes extends Optional<AdminGroupAttributes, 'id' | 'isPrivate'> {}

class AdminGroup extends Model<AdminGroupAttributes, AdminGroupCreationAttributes> implements AdminGroupAttributes {
  declare id: number;
  declare name: string;
  declare description?: string;
  declare type: 'channel' | 'direct';
  declare isPrivate: boolean;
  declare createdBy: number;
}

AdminGroup.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    type: { type: DataTypes.ENUM('channel', 'direct'), allowNull: false },
    isPrivate: { type: DataTypes.BOOLEAN, defaultValue: false },
    createdBy: { type: DataTypes.INTEGER, allowNull: false },
  },
  { sequelize, tableName: 'admin_groups', timestamps: true }
);

export default AdminGroup;

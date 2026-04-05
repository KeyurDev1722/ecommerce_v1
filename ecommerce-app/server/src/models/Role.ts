import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface RoleAttributes {
  id: number;
  name: string;
  permissions: Record<string, boolean>;
}
interface RoleCreationAttributes extends Optional<RoleAttributes, 'id'> {}

class Role extends Model<RoleAttributes, RoleCreationAttributes> implements RoleAttributes {
  declare id: number;
  declare name: string;
  declare permissions: Record<string, boolean>;
}

Role.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.ENUM('customer', 'admin', 'vendor', 'support'), allowNull: false, unique: true },
    permissions: { type: DataTypes.JSON, defaultValue: {} },
  },
  { sequelize, tableName: 'roles', timestamps: false }
);

export default Role;

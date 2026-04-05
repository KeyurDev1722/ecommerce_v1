import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface UserAttributes {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  phone?: string;
  roleId: number;
  themePreference: string;
  onlineStatus: 'online' | 'away' | 'offline';
  isActive: boolean;
}
interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'themePreference' | 'onlineStatus' | 'isActive'> {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  declare id: number;
  declare name: string;
  declare email: string;
  declare passwordHash: string;
  declare phone?: string;
  declare roleId: number;
  declare themePreference: string;
  declare onlineStatus: 'online' | 'away' | 'offline';
  declare isActive: boolean;
}

User.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING },
    roleId: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    themePreference: { type: DataTypes.STRING, defaultValue: 'default' },
    onlineStatus: { type: DataTypes.ENUM('online', 'away', 'offline'), defaultValue: 'offline' },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  { sequelize, tableName: 'users', timestamps: true }
);

export default User;

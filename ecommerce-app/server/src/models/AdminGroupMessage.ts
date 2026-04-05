import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface AdminGroupMessageAttributes {
  id: string;
  groupId: number;
  senderId: number;
  message: string;
  type: 'text' | 'image' | 'file';
  fileUrl?: string;
  reactions: Record<string, number[]>;
  isPinned: boolean;
  editedAt?: Date;
}
interface AdminGroupMessageCreationAttributes extends Optional<AdminGroupMessageAttributes, 'id' | 'type' | 'reactions' | 'isPinned'> {}

class AdminGroupMessage extends Model<AdminGroupMessageAttributes, AdminGroupMessageCreationAttributes> implements AdminGroupMessageAttributes {
  declare id: string;
  declare groupId: number;
  declare senderId: number;
  declare message: string;
  declare type: 'text' | 'image' | 'file';
  declare fileUrl?: string;
  declare reactions: Record<string, number[]>;
  declare isPinned: boolean;
  declare editedAt?: Date;
}

AdminGroupMessage.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    groupId: { type: DataTypes.INTEGER, allowNull: false },
    senderId: { type: DataTypes.INTEGER, allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    type: { type: DataTypes.ENUM('text', 'image', 'file'), defaultValue: 'text' },
    fileUrl: { type: DataTypes.STRING },
    reactions: { type: DataTypes.JSON, defaultValue: {} },
    isPinned: { type: DataTypes.BOOLEAN, defaultValue: false },
    editedAt: { type: DataTypes.DATE },
  },
  { sequelize, tableName: 'admin_group_messages', timestamps: true }
);

export default AdminGroupMessage;

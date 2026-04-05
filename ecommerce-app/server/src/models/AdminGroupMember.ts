import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

interface AdminGroupMemberAttributes {
  groupId: number;
  adminId: number;
  role: 'member' | 'moderator' | 'owner';
  lastReadAt?: Date;
}

class AdminGroupMember extends Model<AdminGroupMemberAttributes> implements AdminGroupMemberAttributes {
  declare groupId: number;
  declare adminId: number;
  declare role: 'member' | 'moderator' | 'owner';
  declare lastReadAt?: Date;
}

AdminGroupMember.init(
  {
    groupId: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
    adminId: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
    role: { type: DataTypes.ENUM('member', 'moderator', 'owner'), defaultValue: 'member' },
    lastReadAt: { type: DataTypes.DATE },
  },
  { sequelize, tableName: 'admin_group_members', timestamps: false }
);

export default AdminGroupMember;

import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';
import type { TicketStatus } from '../../../shared/types/chat.types';

interface SupportTicketAttributes {
  id: string;
  customerId: number;
  agentId?: number;
  subject: string;
  status: TicketStatus;
  priority: 'low' | 'medium' | 'high';
  rating?: number;
  closedAt?: Date;
}
interface SupportTicketCreationAttributes extends Optional<SupportTicketAttributes, 'status' | 'priority'> {}

class SupportTicket extends Model<SupportTicketAttributes, SupportTicketCreationAttributes> implements SupportTicketAttributes {
  declare id: string;
  declare customerId: number;
  declare agentId?: number;
  declare subject: string;
  declare status: TicketStatus;
  declare priority: 'low' | 'medium' | 'high';
  declare rating?: number;
  declare closedAt?: Date;
}

SupportTicket.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    customerId: { type: DataTypes.INTEGER, allowNull: false },
    agentId: { type: DataTypes.INTEGER },
    subject: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM('open', 'assigned', 'resolved', 'closed'), defaultValue: 'open' },
    priority: { type: DataTypes.ENUM('low', 'medium', 'high'), defaultValue: 'medium' },
    rating: { type: DataTypes.INTEGER },
    closedAt: { type: DataTypes.DATE },
  },
  { sequelize, tableName: 'support_tickets', timestamps: true }
);

export default SupportTicket;

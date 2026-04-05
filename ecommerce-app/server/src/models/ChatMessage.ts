import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';
import type { MessageType, SenderRole } from '../../../shared/types/chat.types';

interface ChatMessageAttributes {
  id: string;
  ticketId: string;
  senderId: number;
  senderRole: SenderRole;
  message: string;
  type: MessageType;
  fileUrl?: string;
  readAt?: Date;
}
interface ChatMessageCreationAttributes extends Optional<ChatMessageAttributes, 'id' | 'type'> {}

class ChatMessage extends Model<ChatMessageAttributes, ChatMessageCreationAttributes> implements ChatMessageAttributes {
  declare id: string;
  declare ticketId: string;
  declare senderId: number;
  declare senderRole: SenderRole;
  declare message: string;
  declare type: MessageType;
  declare fileUrl?: string;
  declare readAt?: Date;
}

ChatMessage.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    ticketId: { type: DataTypes.UUID, allowNull: false },
    senderId: { type: DataTypes.INTEGER, allowNull: false },
    senderRole: { type: DataTypes.ENUM('customer', 'admin', 'system'), allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    type: { type: DataTypes.ENUM('text', 'image', 'file'), defaultValue: 'text' },
    fileUrl: { type: DataTypes.STRING },
    readAt: { type: DataTypes.DATE },
  },
  { sequelize, tableName: 'chat_messages', timestamps: true }
);

export default ChatMessage;

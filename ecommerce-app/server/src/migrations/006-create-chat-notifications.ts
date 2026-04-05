import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.createTable('support_tickets', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    customerId: { type: DataTypes.INTEGER, allowNull: false },
    agentId: { type: DataTypes.INTEGER },
    subject: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM('open', 'assigned', 'resolved', 'closed'), defaultValue: 'open' },
    priority: { type: DataTypes.ENUM('low', 'medium', 'high'), defaultValue: 'medium' },
    rating: { type: DataTypes.INTEGER },
    closedAt: { type: DataTypes.DATE },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
  });

  await queryInterface.createTable('chat_messages', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    ticketId: { type: DataTypes.UUID, allowNull: false },
    senderId: { type: DataTypes.INTEGER, allowNull: false },
    senderRole: { type: DataTypes.ENUM('customer', 'admin', 'system'), allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    type: { type: DataTypes.ENUM('text', 'image', 'file'), defaultValue: 'text' },
    fileUrl: { type: DataTypes.STRING },
    readAt: { type: DataTypes.DATE },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
  });

  await queryInterface.createTable('admin_groups', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    type: { type: DataTypes.ENUM('channel', 'direct'), allowNull: false },
    isPrivate: { type: DataTypes.BOOLEAN, defaultValue: false },
    createdBy: { type: DataTypes.INTEGER, allowNull: false },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
  });

  await queryInterface.createTable('admin_group_members', {
    groupId: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
    adminId: { type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
    role: { type: DataTypes.ENUM('member', 'moderator', 'owner'), defaultValue: 'member' },
    lastReadAt: { type: DataTypes.DATE },
  });

  await queryInterface.createTable('admin_group_messages', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    groupId: { type: DataTypes.INTEGER, allowNull: false },
    senderId: { type: DataTypes.INTEGER, allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    type: { type: DataTypes.ENUM('text', 'image', 'file'), defaultValue: 'text' },
    fileUrl: { type: DataTypes.STRING },
    reactions: { type: DataTypes.JSON, defaultValue: {} },
    isPinned: { type: DataTypes.BOOLEAN, defaultValue: false },
    editedAt: { type: DataTypes.DATE },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
  });

  await queryInterface.createTable('fcm_tokens', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    token: { type: DataTypes.TEXT, allowNull: false },
    platform: { type: DataTypes.ENUM('android', 'ios', 'web'), allowNull: false },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    lastUsedAt: { type: DataTypes.DATE },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
  });

  await queryInterface.createTable('notifications', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    type: { type: DataTypes.STRING, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    body: { type: DataTypes.TEXT, allowNull: false },
    data: { type: DataTypes.JSON },
    readAt: { type: DataTypes.DATE },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
  });
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.dropTable('notifications');
  await queryInterface.dropTable('fcm_tokens');
  await queryInterface.dropTable('admin_group_messages');
  await queryInterface.dropTable('admin_group_members');
  await queryInterface.dropTable('admin_groups');
  await queryInterface.dropTable('chat_messages');
  await queryInterface.dropTable('support_tickets');
}

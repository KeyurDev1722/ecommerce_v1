import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.createTable('payments', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    orderId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'orders', key: 'id' } },
    provider: { type: DataTypes.ENUM('phonepe', 'razorpay', 'stripe', 'cash'), allowNull: false },
    providerTxnId: { type: DataTypes.STRING },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    status: { type: DataTypes.ENUM('initiated', 'pending', 'success', 'failed', 'refunded'), defaultValue: 'initiated' },
    paidAt: { type: DataTypes.DATE },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
  });

  await queryInterface.createTable('refunds', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    paymentId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'payments', key: 'id' } },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    reason: { type: DataTypes.TEXT, allowNull: false },
    status: { type: DataTypes.ENUM('requested', 'approved', 'rejected', 'processed'), defaultValue: 'requested' },
    requestedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    processedAt: { type: DataTypes.DATE },
  });

  await queryInterface.createTable('disputes', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    orderId: { type: DataTypes.INTEGER, allowNull: false },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    reason: { type: DataTypes.TEXT, allowNull: false },
    evidence: { type: DataTypes.TEXT },
    status: { type: DataTypes.ENUM('open', 'under_review', 'resolved', 'closed'), defaultValue: 'open' },
    resolvedAt: { type: DataTypes.DATE },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
  });

  await queryInterface.createTable('shipments', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    orderId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'orders', key: 'id' } },
    provider: { type: DataTypes.ENUM('shiprocket', 'manual', 'delhivery'), allowNull: false },
    providerOrderId: { type: DataTypes.STRING },
    awbCode: { type: DataTypes.STRING },
    courierName: { type: DataTypes.STRING },
    trackingUrl: { type: DataTypes.STRING },
    status: { type: DataTypes.ENUM('pending', 'pickup_scheduled', 'in_transit', 'out_for_delivery', 'delivered', 'failed_delivery', 'cancelled'), defaultValue: 'pending' },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
  });

  await queryInterface.createTable('tracking_events', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    shipmentId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'shipments', key: 'id' } },
    status: { type: DataTypes.STRING, allowNull: false },
    location: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    eventTime: { type: DataTypes.DATE, allowNull: false },
  });
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.dropTable('tracking_events');
  await queryInterface.dropTable('shipments');
  await queryInterface.dropTable('disputes');
  await queryInterface.dropTable('refunds');
  await queryInterface.dropTable('payments');
}

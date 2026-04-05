import { QueryInterface, DataTypes } from 'sequelize';

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.createTable('roles', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.ENUM('customer', 'admin', 'vendor', 'support'), allowNull: false, unique: true },
    permissions: { type: DataTypes.JSON, defaultValue: {} },
  });
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.dropTable('roles');
}

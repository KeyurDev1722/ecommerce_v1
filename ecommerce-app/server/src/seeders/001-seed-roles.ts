import { QueryInterface } from 'sequelize';

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.bulkInsert('roles', [
    { name: 'customer', permissions: JSON.stringify({ shop: true, orders: true, support: true }) },
    { name: 'admin',    permissions: JSON.stringify({ all: true }) },
    { name: 'vendor',   permissions: JSON.stringify({ products: true, orders: true }) },
    { name: 'support',  permissions: JSON.stringify({ support: true, chat: true }) },
  ]);
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.bulkDelete('roles', {});
}

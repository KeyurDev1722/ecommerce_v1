import { QueryInterface } from 'sequelize';
import bcrypt from 'bcryptjs';

export async function up(queryInterface: QueryInterface): Promise<void> {
  const adminHash    = await bcrypt.hash('Admin@123', 12);
  const customerHash = await bcrypt.hash('Test@123', 12);
  const vendorHash   = await bcrypt.hash('Test@123', 12);

  await queryInterface.bulkInsert('users', [
    {
      name: 'Admin User',
      email: 'admin@store.com',
      passwordHash: adminHash,
      phone: '9000000001',
      roleId: 2,
      themePreference: 'default',
      onlineStatus: 'offline',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Test Customer',
      email: 'customer@test.com',
      passwordHash: customerHash,
      phone: '9000000002',
      roleId: 1,
      themePreference: 'default',
      onlineStatus: 'offline',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Test Vendor',
      email: 'vendor@test.com',
      passwordHash: vendorHash,
      phone: '9000000003',
      roleId: 3,
      themePreference: 'default',
      onlineStatus: 'offline',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.bulkDelete('users', {});
}

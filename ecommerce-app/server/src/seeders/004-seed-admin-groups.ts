import { QueryInterface } from 'sequelize';

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.bulkInsert('admin_groups', [
    { name: 'general',  description: 'General discussion',    type: 'channel', isPrivate: false, createdBy: 1, createdAt: new Date(), updatedAt: new Date() },
    { name: 'orders',   description: 'Order management',      type: 'channel', isPrivate: false, createdBy: 1, createdAt: new Date(), updatedAt: new Date() },
    { name: 'support',  description: 'Customer support team', type: 'channel', isPrivate: false, createdBy: 1, createdAt: new Date(), updatedAt: new Date() },
    { name: 'reports',  description: 'Reports and analytics', type: 'channel', isPrivate: true,  createdBy: 1, createdAt: new Date(), updatedAt: new Date() },
    { name: 'dev',      description: 'Development team',      type: 'channel', isPrivate: true,  createdBy: 1, createdAt: new Date(), updatedAt: new Date() },
  ]);

  // Add admin to all groups
  await queryInterface.bulkInsert('admin_group_members', [
    { groupId: 1, adminId: 1, role: 'owner',  lastReadAt: new Date() },
    { groupId: 2, adminId: 1, role: 'owner',  lastReadAt: new Date() },
    { groupId: 3, adminId: 1, role: 'owner',  lastReadAt: new Date() },
    { groupId: 4, adminId: 1, role: 'owner',  lastReadAt: new Date() },
    { groupId: 5, adminId: 1, role: 'owner',  lastReadAt: new Date() },
  ]);
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.bulkDelete('admin_group_members', {});
  await queryInterface.bulkDelete('admin_groups', {});
}

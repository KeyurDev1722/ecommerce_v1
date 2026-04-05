import { QueryInterface } from 'sequelize';

export async function up(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.bulkInsert('categories', [
    { name: 'Electronics',  slug: 'electronics',  parentId: null, isActive: true, createdAt: new Date(), updatedAt: new Date() },
    { name: 'Clothing',     slug: 'clothing',     parentId: null, isActive: true, createdAt: new Date(), updatedAt: new Date() },
    { name: 'Home & Garden',slug: 'home-garden',  parentId: null, isActive: true, createdAt: new Date(), updatedAt: new Date() },
    { name: 'Books',        slug: 'books',        parentId: null, isActive: true, createdAt: new Date(), updatedAt: new Date() },
  ]);

  await queryInterface.bulkInsert('products', [
    {
      name: 'Wireless Bluetooth Headphones',
      slug: 'wireless-bluetooth-headphones',
      description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
      price: 2999.00,
      salePrice: 1999.00,
      stock: 50,
      categoryId: 1,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Smart Watch Pro',
      slug: 'smart-watch-pro',
      description: 'Feature-packed smartwatch with health monitoring, GPS, and 7-day battery.',
      price: 8999.00,
      salePrice: 6499.00,
      stock: 30,
      categoryId: 1,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Classic Cotton T-Shirt',
      slug: 'classic-cotton-tshirt',
      description: '100% organic cotton t-shirt, available in multiple colors and sizes.',
      price: 599.00,
      salePrice: null,
      stock: 200,
      categoryId: 2,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Denim Jacket',
      slug: 'denim-jacket',
      description: 'Classic denim jacket with modern fit. Perfect for all seasons.',
      price: 2499.00,
      salePrice: 1799.00,
      stock: 75,
      categoryId: 2,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'Ceramic Coffee Mug Set',
      slug: 'ceramic-coffee-mug-set',
      description: 'Set of 6 handcrafted ceramic mugs. Microwave and dishwasher safe.',
      price: 899.00,
      salePrice: null,
      stock: 100,
      categoryId: 3,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      name: 'JavaScript: The Good Parts',
      slug: 'javascript-the-good-parts',
      description: 'Essential guide to JavaScript best practices by Douglas Crockford.',
      price: 499.00,
      salePrice: 349.00,
      stock: 150,
      categoryId: 4,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  // Add variants for T-Shirt
  await queryInterface.bulkInsert('product_variants', [
    { productId: 3, name: 'Size', value: 'S',  priceModifier: 0,   stock: 50 },
    { productId: 3, name: 'Size', value: 'M',  priceModifier: 0,   stock: 80 },
    { productId: 3, name: 'Size', value: 'L',  priceModifier: 0,   stock: 50 },
    { productId: 3, name: 'Size', value: 'XL', priceModifier: 50,  stock: 20 },
  ]);
}

export async function down(queryInterface: QueryInterface): Promise<void> {
  await queryInterface.bulkDelete('product_variants', {});
  await queryInterface.bulkDelete('products', {});
  await queryInterface.bulkDelete('categories', {});
}

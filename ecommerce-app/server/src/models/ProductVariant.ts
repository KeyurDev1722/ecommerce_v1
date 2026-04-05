import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface ProductVariantAttributes {
  id: number;
  productId: number;
  name: string;
  value: string;
  priceModifier: number;
  stock: number;
}
interface ProductVariantCreationAttributes extends Optional<ProductVariantAttributes, 'id' | 'priceModifier'> {}

class ProductVariant extends Model<ProductVariantAttributes, ProductVariantCreationAttributes> implements ProductVariantAttributes {
  declare id: number;
  declare productId: number;
  declare name: string;
  declare value: string;
  declare priceModifier: number;
  declare stock: number;
}

ProductVariant.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    productId: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    value: { type: DataTypes.STRING, allowNull: false },
    priceModifier: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    stock: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  { sequelize, tableName: 'product_variants', timestamps: false }
);

export default ProductVariant;

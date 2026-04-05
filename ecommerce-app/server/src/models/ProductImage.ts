import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface ProductImageAttributes {
  id: number;
  productId: number;
  s3Url: string;
  isPrimary: boolean;
  sortOrder: number;
}
interface ProductImageCreationAttributes extends Optional<ProductImageAttributes, 'id' | 'isPrimary' | 'sortOrder'> {}

class ProductImage extends Model<ProductImageAttributes, ProductImageCreationAttributes> implements ProductImageAttributes {
  declare id: number;
  declare productId: number;
  declare s3Url: string;
  declare isPrimary: boolean;
  declare sortOrder: number;
}

ProductImage.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    productId: { type: DataTypes.INTEGER, allowNull: false },
    s3Url: { type: DataTypes.STRING, allowNull: false },
    isPrimary: { type: DataTypes.BOOLEAN, defaultValue: false },
    sortOrder: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  { sequelize, tableName: 'product_images', timestamps: false }
);

export default ProductImage;

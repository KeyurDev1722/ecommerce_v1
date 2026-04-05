import { Request, Response } from 'express';
import { Op } from 'sequelize';
import Product from '../models/Product';
import ProductImage from '../models/ProductImage';
import ProductVariant from '../models/ProductVariant';
import Category from '../models/Category';
import { s3Service } from '../services/s3Service';

export const productController = {
  async list(req: Request, res: Response) {
    const { page = 1, limit = 20, category, search, minPrice, maxPrice, sort = 'createdAt' } = req.query;
    const where: Record<string, unknown> = { isActive: true };
    if (category) where.categoryId = category;
    if (search) where.name = { [Op.like]: `%${search}%` };
    if (minPrice || maxPrice) {
      where.price = {
        ...(minPrice ? { [Op.gte]: minPrice } : {}),
        ...(maxPrice ? { [Op.lte]: maxPrice } : {}),
      };
    }
    const { rows, count } = await Product.findAndCountAll({
      where,
      include: [
        { model: ProductImage, as: 'images', where: { isPrimary: true }, required: false },
        { model: Category, as: 'category' },
      ],
      order: [[sort as string, 'DESC']],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit),
    });
    res.json({ products: rows, total: count, page: Number(page), pages: Math.ceil(count / Number(limit)) });
  },

  async getBySlug(req: Request, res: Response) {
    const product = await Product.findOne({
      where: { slug: req.params.slug, isActive: true },
      include: [
        { model: ProductImage, as: 'images' },
        { model: ProductVariant, as: 'variants' },
        { model: Category, as: 'category' },
      ],
    });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  },

  async create(req: Request, res: Response) {
    const product = await Product.create(req.body);
    if (req.files && Array.isArray(req.files)) {
      for (let i = 0; i < req.files.length; i++) {
        const url = await s3Service.upload(req.files[i], 'products');
        await ProductImage.create({ productId: product.id, s3Url: url, isPrimary: i === 0, sortOrder: i });
      }
    }
    res.status(201).json(product);
  },

  async update(req: Request, res: Response) {
    const [updated] = await Product.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product updated' });
  },

  async delete(req: Request, res: Response) {
    await Product.update({ isActive: false }, { where: { id: req.params.id } });
    res.json({ message: 'Product deactivated' });
  },
};

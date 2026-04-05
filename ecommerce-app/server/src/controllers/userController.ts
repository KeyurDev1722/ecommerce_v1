import { Request, Response } from 'express';
import User from '../models/User';

export const userController = {
  async list(_req: Request, res: Response) {
    const users = await User.findAll({ attributes: { exclude: ['passwordHash'] } });
    res.json(users);
  },

  async getById(req: Request, res: Response) {
    const user = await User.findByPk(req.params.id, { attributes: { exclude: ['passwordHash'] } });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  },

  async updateStatus(req: Request, res: Response) {
    const { isActive } = req.body;
    await User.update({ isActive }, { where: { id: req.params.id } });
    res.json({ message: 'User status updated' });
  },

  async updateTheme(req: Request, res: Response) {
    const { theme } = req.body;
    await User.update({ themePreference: theme }, { where: { id: req.user!.id } });
    res.json({ message: 'Theme updated' });
  },
};

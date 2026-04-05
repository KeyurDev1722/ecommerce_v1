import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { emailService } from '../services/emailService';

const signTokens = (user: { id: number; role: string; email: string; name: string }) => {
  const accessToken = jwt.sign(
    { id: user.id, role: user.role, email: user.email, name: user.name },
    process.env.JWT_SECRET!,
    { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
  );
  const refreshToken = jwt.sign(
    { id: user.id },
    process.env.JWT_REFRESH_SECRET!,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
  );
  return { accessToken, refreshToken };
};

export const authController = {
  async register(req: Request, res: Response) {
    const { name, email, password, phone } = req.body;
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, passwordHash, phone, roleId: 1 });
    const tokens = signTokens({ id: user.id, role: 'customer', email: user.email, name: user.name });
    res.status(201).json({ user: { id: user.id, name, email }, ...tokens });
  },

  async login(req: Request, res: Response) {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email, isActive: true } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

    const tokens = signTokens({ id: user.id, role: 'customer', email: user.email, name: user.name });
    res.json({ user: { id: user.id, name: user.name, email }, ...tokens });
  },

  async refreshToken(req: Request, res: Response) {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });
    try {
      const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET!) as { id: number };
      const user = await User.findByPk(payload.id);
      if (!user) return res.status(401).json({ message: 'User not found' });
      const tokens = signTokens({ id: user.id, role: 'customer', email: user.email, name: user.name });
      res.json(tokens);
    } catch {
      res.status(401).json({ message: 'Invalid refresh token' });
    }
  },

  async forgotPassword(req: Request, res: Response) {
    const { email } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.json({ message: 'If email exists, reset link sent' });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
    const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${token}`;
    await emailService.passwordReset(email, resetUrl);
    res.json({ message: 'If email exists, reset link sent' });
  },

  async resetPassword(req: Request, res: Response) {
    const { token, password } = req.body;
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET!) as { id: number };
      const passwordHash = await bcrypt.hash(password, 12);
      await User.update({ passwordHash }, { where: { id: payload.id } });
      res.json({ message: 'Password reset successful' });
    } catch {
      res.status(400).json({ message: 'Invalid or expired token' });
    }
  },

  async me(req: Request, res: Response) {
    const user = await User.findByPk(req.user!.id, {
      attributes: { exclude: ['passwordHash'] },
    });
    res.json(user);
  },
};

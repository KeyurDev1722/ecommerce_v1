import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

export const authenticate = (req: Request, res: Response, next: NextFunction): void => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload & {
      id: number;
      role: string;
      email: string;
      name: string;
    };
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

import { Socket } from 'socket.io';
import jwt, { JwtPayload } from 'jsonwebtoken';

export const socketAuth = (socket: Socket, next: (err?: Error) => void): void => {
  const token = socket.handshake.auth.token;
  if (!token) return next(new Error('AUTH_REQUIRED'));
  try {
    socket.data.user = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    next();
  } catch {
    next(new Error('INVALID_TOKEN'));
  }
};

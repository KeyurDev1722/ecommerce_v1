import type { LoginPayload, RegisterPayload, AuthTokens, User } from '../types/user.types';

export interface AuthService {
  login(payload: LoginPayload): Promise<{ user: User; accessToken: string; refreshToken: string }>;
  register(payload: RegisterPayload): Promise<{ user: User; accessToken: string; refreshToken: string }>;
  refreshToken(refreshToken: string): Promise<AuthTokens>;
  forgotPassword(email: string): Promise<void>;
  resetPassword(token: string, password: string): Promise<void>;
  me(): Promise<User>;
}

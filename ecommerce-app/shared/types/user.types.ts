export type UserRole = 'customer' | 'admin' | 'vendor' | 'support';

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  themePreference?: string;
  onlineStatus?: 'online' | 'away' | 'offline';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

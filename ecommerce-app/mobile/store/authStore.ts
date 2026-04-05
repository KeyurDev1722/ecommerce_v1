import { create } from 'zustand';
import { tokenService } from '../services/tokenService';
import type { User } from '../../shared/types/user.types';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  logout: async () => {
    await tokenService.clearTokens();
    set({ user: null });
  },
}));

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AdminUser } from '../types';

interface AuthState {
  user: AdminUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  setSession: (payload: { user: AdminUser; accessToken: string; refreshToken?: string | null }) => void;
  logout: () => void;
}

const ACCESS_TOKEN_KEY = 'goodmobile-admin-access-token';

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      setSession: ({ user, accessToken, refreshToken }) => {
        localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
        set({ user, accessToken, refreshToken: refreshToken ?? null });
      },
      logout: () => {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        set({ user: null, accessToken: null, refreshToken: null });
      },
    }),
    {
      name: 'goodmobile-admin-auth',
    },
  ),
);

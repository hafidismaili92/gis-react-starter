import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { User, Role } from '@/types/auth.types';
import { authService } from '@/services/auth.service';
import { ROLE_PERMISSIONS, type Permission } from '@/constants/roles';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;

  setUser: (user: User) => void;
  setTokens: (access: string, refresh: string) => void;
  logout: () => void;
  hasPermission: (permission: Permission) => boolean;
  hasRole: (roles: Role | Role[]) => boolean;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,

        setUser: (user) => set({ user, isAuthenticated: true }),

        setTokens: (access, refresh) => {
          authService.setTokens(access, refresh);
          set({ accessToken: access, refreshToken: refresh, isAuthenticated: true });
        },

        logout: () => {
          authService.clearTokens();
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
          });
        },

        hasPermission: (permission) => {
          const { user } = get();
          if (!user) return false;
          return ROLE_PERMISSIONS[user.role]?.includes(permission) ?? false;
        },

        hasRole: (roles) => {
          const { user } = get();
          if (!user) return false;
          const roleArray = Array.isArray(roles) ? roles : [roles];
          return roleArray.includes(user.role);
        },
      }),
      {
        name: 'gis-auth-storage',
        partialize: (state) => ({
          accessToken: state.accessToken,
          refreshToken: state.refreshToken,
        }),
      },
    ),
    { name: 'AuthStore' },
  ),
);

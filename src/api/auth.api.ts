import { mockLogin, mockGetMe } from '@/mocks/users';
import type { LoginRequest, LoginResponse, User } from '@/types/auth.types';
import { useAuthStore } from '@/stores/authStore';

// ============================================================
// MOCK AUTH API
// Replace this file with real API calls when connecting to a backend.
// Example (Django + Djoser):
//   import api from './axios';
//   import { ENDPOINTS } from './endpoints';
//   login: (data) => api.post<LoginResponse>(ENDPOINTS.AUTH.LOGIN, data),
//   getMe: () => api.get<User>(ENDPOINTS.AUTH.ME),
// ============================================================

function delay(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const authApi = {
  login: async (data: LoginRequest): Promise<{ data: LoginResponse }> => {
    await delay();
    const result = mockLogin(data.email, data.password);
    if (!result) {
      throw new Error('Invalid credentials');
    }
    return { data: { access: result.access, refresh: result.refresh } };
  },

  getMe: async (): Promise<{ data: User }> => {
    await delay(200);
    const token = useAuthStore.getState().accessToken;
    if (!token) throw new Error('Not authenticated');
    const user = mockGetMe(token);
    if (!user) throw new Error('User not found');
    return { data: user };
  },

  refreshToken: async (refresh: string): Promise<{ data: { access: string } }> => {
    await delay(200);
    return { data: { access: refresh.replace('_refresh', '_access') } };
  },

  resetPassword: async (_email: string): Promise<{ data: unknown }> => {
    await delay();
    return { data: { detail: 'Password reset email sent (mock).' } };
  },
};

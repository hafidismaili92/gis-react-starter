import { storage } from '@/utils/storage';
import type { TokenPair } from '@/types/auth.types';

const ACCESS_KEY = 'access_token';
const REFRESH_KEY = 'refresh_token';

export const authService = {
  getTokens(): TokenPair | null {
    const access = storage.get<string>(ACCESS_KEY);
    const refresh = storage.get<string>(REFRESH_KEY);
    if (!access || !refresh) return null;
    return { access, refresh };
  },

  setTokens(access: string, refresh: string): void {
    storage.set(ACCESS_KEY, access);
    storage.set(REFRESH_KEY, refresh);
  },

  clearTokens(): void {
    storage.remove(ACCESS_KEY);
    storage.remove(REFRESH_KEY);
  },

  isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  },
};

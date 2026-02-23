import { mockGetUsers } from '@/mocks/users';
import type { User } from '@/types/auth.types';
import type { PaginatedResponse } from '@/types/api.types';

// ============================================================
// MOCK USERS API
// Replace this file with real API calls when connecting to a backend.
// Example (Django DRF):
//   import api from './axios';
//   import { ENDPOINTS } from './endpoints';
//   list: (params) => api.get<PaginatedResponse<User>>(ENDPOINTS.USERS.LIST, { params }),
// ============================================================

function delay(ms = 300): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const usersApi = {
  list: async (): Promise<{ data: PaginatedResponse<User> }> => {
    await delay();
    const users = mockGetUsers();
    return {
      data: {
        count: users.length,
        next: null,
        previous: null,
        results: users,
      },
    };
  },

  get: async (id: string): Promise<{ data: User }> => {
    await delay();
    const users = mockGetUsers();
    const user = users.find((u) => u.id === id);
    if (!user) throw new Error('User not found');
    return { data: user };
  },

  update: async (id: string, data: Partial<User>): Promise<{ data: User }> => {
    await delay();
    const users = mockGetUsers();
    const user = users.find((u) => u.id === id);
    if (!user) throw new Error('User not found');
    return { data: { ...user, ...data } };
  },

  delete: async (_id: string): Promise<{ data: null }> => {
    await delay();
    return { data: null };
  },
};

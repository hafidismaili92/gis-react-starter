import { Role } from '@/types/auth.types';
import type { User } from '@/types/auth.types';

export interface MockUser extends User {
  password: string;
}

export const MOCK_USERS: MockUser[] = [
  {
    id: '1a2b3c4d-0001-4000-a000-000000000001',
    email: 'admin@gis.local',
    password: 'admin123',
    first_name: 'Alice',
    last_name: 'Admin',
    role: Role.ADMIN,
    is_active: true,
    created_at: '2025-01-15T10:00:00Z',
  },
  {
    id: '1a2b3c4d-0002-4000-a000-000000000002',
    email: 'manager@gis.local',
    password: 'manager123',
    first_name: 'Bob',
    last_name: 'Manager',
    role: Role.MANAGER,
    is_active: true,
    created_at: '2025-02-20T10:00:00Z',
  },
  {
    id: '1a2b3c4d-0003-4000-a000-000000000003',
    email: 'operator@gis.local',
    password: 'operator123',
    first_name: 'Charlie',
    last_name: 'Operator',
    role: Role.OPERATOR,
    is_active: true,
    created_at: '2025-03-10T10:00:00Z',
  },
  {
    id: '1a2b3c4d-0004-4000-a000-000000000004',
    email: 'viewer@gis.local',
    password: 'viewer123',
    first_name: 'Diana',
    last_name: 'Viewer',
    role: Role.VIEWER,
    is_active: true,
    created_at: '2025-04-05T10:00:00Z',
  },
];

const FAKE_TOKEN_PREFIX = 'mock_jwt_token_';

export function mockLogin(
  email: string,
  password: string,
): { user: User; access: string; refresh: string } | null {
  const found = MOCK_USERS.find((u) => u.email === email && u.password === password);
  if (!found) return null;

  const { password: _, ...user } = found;
  return {
    user,
    access: `${FAKE_TOKEN_PREFIX}${user.id}_access`,
    refresh: `${FAKE_TOKEN_PREFIX}${user.id}_refresh`,
  };
}

export function mockGetMe(accessToken: string): User | null {
  const userId = accessToken.replace(FAKE_TOKEN_PREFIX, '').replace('_access', '');
  const found = MOCK_USERS.find((u) => u.id === userId);
  if (!found) return null;
  const { password: _, ...user } = found;
  return user;
}

export function mockGetUsers(): User[] {
  return MOCK_USERS.map(({ password: _, ...user }) => user);
}

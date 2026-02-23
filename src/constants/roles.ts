import { Role } from '@/types/auth.types';

export type Permission =
  | 'users:read'
  | 'users:create'
  | 'users:update'
  | 'users:delete'
  | 'layers:read'
  | 'layers:create'
  | 'layers:update'
  | 'layers:delete'
  | 'features:read'
  | 'features:create'
  | 'features:update'
  | 'features:delete'
  | 'map:draw'
  | 'map:export'
  | 'settings:read'
  | 'settings:update';

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.ADMIN]: [
    'users:read',
    'users:create',
    'users:update',
    'users:delete',
    'layers:read',
    'layers:create',
    'layers:update',
    'layers:delete',
    'features:read',
    'features:create',
    'features:update',
    'features:delete',
    'map:draw',
    'map:export',
    'settings:read',
    'settings:update',
  ],
  [Role.MANAGER]: [
    'users:read',
    'layers:read',
    'layers:create',
    'layers:update',
    'features:read',
    'features:create',
    'features:update',
    'features:delete',
    'map:draw',
    'map:export',
    'settings:read',
  ],
  [Role.OPERATOR]: [
    'layers:read',
    'features:read',
    'features:create',
    'features:update',
    'map:draw',
    'map:export',
  ],
  [Role.VIEWER]: ['layers:read', 'features:read'],
};

import { useAuthStore } from '@/stores/authStore';
import type { Permission } from '@/constants/roles';
import type { Role } from '@/types/auth.types';

export function usePermission() {
  const { hasPermission, hasRole, user } = useAuthStore();

  return {
    can: (permission: Permission) => hasPermission(permission),
    canAny: (permissions: Permission[]) => permissions.some((p) => hasPermission(p)),
    canAll: (permissions: Permission[]) => permissions.every((p) => hasPermission(p)),
    is: (role: Role | Role[]) => hasRole(role),
    role: user?.role ?? null,
  };
}

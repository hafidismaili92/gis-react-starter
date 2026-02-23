import { lazy } from 'react';
import { Role } from '@/types/auth.types';
import { ROUTES } from '@/constants/routes';

const LoginPage = lazy(() =>
  import('@/pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })),
);
const ForgotPasswordPage = lazy(() =>
  import('@/pages/auth/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })),
);
const DashboardPage = lazy(() =>
  import('@/pages/dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage })),
);
const MapPage = lazy(() =>
  import('@/pages/map/MapPage').then((m) => ({ default: m.MapPage })),
);
const UsersPage = lazy(() =>
  import('@/pages/admin/UsersPage').then((m) => ({ default: m.UsersPage })),
);
const ProfilePage = lazy(() =>
  import('@/pages/settings/ProfilePage').then((m) => ({ default: m.ProfilePage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/errors/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

export interface RouteConfig {
  path: string;
  element: React.LazyExoticComponent<React.ComponentType>;
  layout: 'auth' | 'main' | 'map';
  protected: boolean;
  roles?: Role[];
}

export const routeConfig: RouteConfig[] = [
  { path: ROUTES.LOGIN, element: LoginPage, layout: 'auth', protected: false },
  { path: ROUTES.FORGOT_PASSWORD, element: ForgotPasswordPage, layout: 'auth', protected: false },
  { path: ROUTES.DASHBOARD, element: DashboardPage, layout: 'main', protected: true },
  { path: ROUTES.MAP, element: MapPage, layout: 'map', protected: true },
  {
    path: ROUTES.ADMIN_USERS,
    element: UsersPage,
    layout: 'main',
    protected: true,
    roles: [Role.ADMIN],
  },
  { path: ROUTES.PROFILE, element: ProfilePage, layout: 'main', protected: true },
  { path: '*', element: NotFoundPage, layout: 'auth', protected: false },
];

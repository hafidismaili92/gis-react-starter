import { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthLayout } from '@/layouts/AuthLayout';
import { MainLayout } from '@/layouts/MainLayout';
import { MapLayout } from '@/layouts/MapLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { RoleRoute } from './RoleRoute';
import { routeConfig } from './routeConfig';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

const layoutComponents = {
  auth: AuthLayout,
  main: MainLayout,
  map: MapLayout,
};

export function AppRouter() {
  // Group routes by layout
  const grouped = routeConfig.reduce(
    (acc, route) => {
      if (!acc[route.layout]) acc[route.layout] = [];
      acc[route.layout].push(route);
      return acc;
    },
    {} as Record<string, typeof routeConfig>,
  );

  return (
    <BrowserRouter>
      <Routes>
        {Object.entries(grouped).map(([layout, routes]) => {
          const LayoutComponent = layoutComponents[layout as keyof typeof layoutComponents];

          return (
            <Route key={layout} element={<LayoutComponent />}>
              {routes.map((route) => {
                const PageElement = (
                  <Suspense fallback={<LoadingSpinner />}>
                    <route.element />
                  </Suspense>
                );

                if (route.protected && route.roles) {
                  return (
                    <Route key={route.path} element={<ProtectedRoute />}>
                      <Route element={<RoleRoute allowedRoles={route.roles} />}>
                        <Route path={route.path} element={PageElement} />
                      </Route>
                    </Route>
                  );
                }

                if (route.protected) {
                  return (
                    <Route key={route.path} element={<ProtectedRoute />}>
                      <Route path={route.path} element={PageElement} />
                    </Route>
                  );
                }

                return <Route key={route.path} path={route.path} element={PageElement} />;
              })}
            </Route>
          );
        })}
      </Routes>
    </BrowserRouter>
  );
}

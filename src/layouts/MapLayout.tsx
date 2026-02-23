import { Outlet } from 'react-router-dom';
import { Layout } from 'antd';
import { AppHeader } from '@/components/layout/AppHeader';
import { AppSidebar } from '@/components/layout/AppSidebar';

export function MapLayout() {
  return (
    <Layout style={{ height: '100vh' }}>
      <AppSidebar />
      <Layout>
        <AppHeader />
        <Layout.Content style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
}

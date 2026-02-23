import { Layout, Flex, Button, Typography } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { UserMenu } from './UserMenu';
import { useUIStore } from '@/stores/uiStore';
import { useBreakpoint } from '@/hooks/useBreakpoint';

export function AppHeader() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { isMobile } = useBreakpoint();

  return (
    <Layout.Header
      style={{
        background: '#fff',
        padding: '0 16px',
        borderBottom: '1px solid #f0f0f0',
        height: 56,
        lineHeight: '56px',
      }}
    >
      <Flex justify="space-between" align="center" style={{ height: '100%' }}>
        <Flex align="center" gap={12}>
          {isMobile && (
            <Button
              type="text"
              icon={sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={toggleSidebar}
            />
          )}
          <Typography.Title level={5} style={{ margin: 0 }}>
            {import.meta.env.VITE_APP_NAME}
          </Typography.Title>
        </Flex>
        <UserMenu />
      </Flex>
    </Layout.Header>
  );
}

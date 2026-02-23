import { Layout, Menu, Drawer } from 'antd';
import {
  DashboardOutlined,
  GlobalOutlined,
  TeamOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { usePermission } from '@/hooks/usePermission';
import { useUIStore } from '@/stores/uiStore';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { ROUTES } from '@/constants/routes';
import type { ItemType } from 'antd/es/menu/interface';

export function AppSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { can } = usePermission();
  const { sidebarCollapsed, setSidebarCollapsed } = useUIStore();
  const { isMobile } = useBreakpoint();

  const menuItems: ItemType[] = [
    { key: ROUTES.DASHBOARD, icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: ROUTES.MAP, icon: <GlobalOutlined />, label: 'Map' },
    ...(can('users:read')
      ? [{ key: ROUTES.ADMIN_USERS, icon: <TeamOutlined />, label: 'Users' }]
      : []),
    { key: ROUTES.PROFILE, icon: <SettingOutlined />, label: 'Settings' },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
    if (isMobile) setSidebarCollapsed(true);
  };

  const menuContent = (
    <Menu
      theme="dark"
      mode="inline"
      selectedKeys={[location.pathname]}
      items={menuItems}
      onClick={handleMenuClick}
    />
  );

  if (isMobile) {
    return (
      <Drawer
        placement="left"
        open={!sidebarCollapsed}
        onClose={() => setSidebarCollapsed(true)}
        styles={{ body: { padding: 0, background: '#001529' }, wrapper: { width: 240 } }}
        closable={false}
      >
        <div
          style={{
            height: 56,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <GlobalOutlined style={{ fontSize: 24, color: '#fff' }} />
        </div>
        {menuContent}
      </Drawer>
    );
  }

  return (
    <Layout.Sider
      collapsible
      collapsed={sidebarCollapsed}
      onCollapse={setSidebarCollapsed}
      breakpoint="lg"
      collapsedWidth={80}
      style={{ borderRight: '1px solid #f0f0f0' }}
    >
      <div
        style={{
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <GlobalOutlined style={{ fontSize: 24, color: '#fff' }} />
      </div>
      {menuContent}
    </Layout.Sider>
  );
}

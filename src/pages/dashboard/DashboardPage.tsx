import { Row, Col, Card, Statistic, Typography, Flex } from 'antd';
import {
  GlobalOutlined,
  TeamOutlined,
  AppstoreOutlined,
  DatabaseOutlined,
} from '@ant-design/icons';
import { useAuthStore } from '@/stores/authStore';
import { fullName } from '@/utils/formatters';

export function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <Flex vertical gap={24}>
      <div>
        <Typography.Title level={4}>
          Welcome back, {user ? fullName(user.first_name, user.last_name) : 'User'}
        </Typography.Title>
        <Typography.Text type="secondary">
          Here&apos;s an overview of your GIS platform
        </Typography.Text>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <Statistic
              title="Map Layers"
              value={0}
              prefix={<AppstoreOutlined />}
              valueStyle={{ color: '#1677ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <Statistic
              title="Features"
              value={0}
              prefix={<DatabaseOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <Statistic
              title="Users"
              value={0}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card hoverable>
            <Statistic
              title="Workspaces"
              value={0}
              prefix={<GlobalOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Quick Actions">
        <Typography.Text type="secondary">
          Navigate to the Map page to start exploring GIS data, or manage users from the Admin
          panel.
        </Typography.Text>
      </Card>
    </Flex>
  );
}

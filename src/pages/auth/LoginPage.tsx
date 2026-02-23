import { Card, Form, Input, Button, Typography, Flex, Collapse, Tag } from 'antd';
import { MailOutlined, LockOutlined, GlobalOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/constants/routes';
import type { LoginRequest } from '@/types/auth.types';
import { MOCK_USERS } from '@/mocks/users';

export function LoginPage() {
  const { login, isLoggingIn } = useAuth();
  const [form] = Form.useForm<LoginRequest>();

  const fillCredentials = (email: string, password: string) => {
    form.setFieldsValue({ email, password });
  };

  return (
    <Card
      style={{
        borderRadius: 12,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
      }}
    >
      <Flex vertical align="center" gap={8} style={{ marginBottom: 32 }}>
        <GlobalOutlined style={{ fontSize: 48, color: '#1677ff' }} />
        <Typography.Title level={3} style={{ margin: 0 }}>
          {import.meta.env.VITE_APP_NAME}
        </Typography.Title>
        <Typography.Text type="secondary">Sign in to your account</Typography.Text>
      </Flex>

      <Form<LoginRequest>
        form={form}
        onFinish={login}
        layout="vertical"
        size="large"
        requiredMark={false}
      >
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Email is required' },
            { type: 'email', message: 'Enter a valid email' },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="your@email.com" />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true, message: 'Password is required' }]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="Password" />
        </Form.Item>

        <Form.Item>
          <Flex justify="end">
            <Link to={ROUTES.FORGOT_PASSWORD}>
              <Typography.Link>Forgot password?</Typography.Link>
            </Link>
          </Flex>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={isLoggingIn} block>
            Sign In
          </Button>
        </Form.Item>
      </Form>

      <Collapse
        ghost
        size="small"
        items={[
          {
            key: 'demo',
            label: (
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                Demo accounts (click to fill)
              </Typography.Text>
            ),
            children: (
              <Flex vertical gap={6}>
                {MOCK_USERS.map((u) => (
                  <Flex
                    key={u.id}
                    justify="space-between"
                    align="center"
                    style={{
                      padding: '4px 8px',
                      borderRadius: 4,
                      cursor: 'pointer',
                      background: '#fafafa',
                    }}
                    onClick={() => fillCredentials(u.email, u.password)}
                  >
                    <Typography.Text style={{ fontSize: 12 }}>{u.email}</Typography.Text>
                    <Tag style={{ fontSize: 11, margin: 0 }}>{u.role}</Tag>
                  </Flex>
                ))}
              </Flex>
            ),
          },
        ]}
      />
    </Card>
  );
}

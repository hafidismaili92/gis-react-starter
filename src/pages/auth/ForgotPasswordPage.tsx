import { Card, Form, Input, Button, Typography, Flex } from 'antd';
import { MailOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { authApi } from '@/api/auth.api';
import { notify } from '@/services/notification.service';
import { ROUTES } from '@/constants/routes';

export function ForgotPasswordPage() {
  const resetMutation = useMutation({
    mutationFn: (values: { email: string }) => authApi.resetPassword(values.email),
    onSuccess: () => {
      notify.success('Reset email sent', 'Check your inbox for password reset instructions.');
    },
    onError: () => {
      notify.error('Failed', 'Could not send reset email. Try again.');
    },
  });

  return (
    <Card style={{ borderRadius: 12, boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)' }}>
      <Flex vertical align="center" gap={8} style={{ marginBottom: 32 }}>
        <Typography.Title level={3} style={{ margin: 0 }}>
          Reset Password
        </Typography.Title>
        <Typography.Text type="secondary">
          Enter your email to receive a reset link
        </Typography.Text>
      </Flex>

      <Form onFinish={resetMutation.mutate} layout="vertical" size="large" requiredMark={false}>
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

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={resetMutation.isPending}
            block
          >
            Send Reset Link
          </Button>
        </Form.Item>
      </Form>

      <Flex justify="center">
        <Link to={ROUTES.LOGIN}>
          <Button type="link" icon={<ArrowLeftOutlined />}>
            Back to Login
          </Button>
        </Link>
      </Flex>
    </Card>
  );
}

import { Card, Form, Input, Button, Typography, Tag, Flex, Divider } from 'antd';
import { useAuthStore } from '@/stores/authStore';
import { notify } from '@/services/notification.service';

export function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const [form] = Form.useForm();

  const handleSave = () => {
    notify.info('Profile update', 'Backend endpoint not yet configured.');
  };

  return (
    <Flex vertical gap={24}>
      <Typography.Title level={4} style={{ margin: 0 }}>
        Profile Settings
      </Typography.Title>

      <Card title="Account Information">
        <Form
          form={form}
          layout="vertical"
          initialValues={user ?? {}}
          onFinish={handleSave}
          style={{ maxWidth: 480 }}
        >
          <Form.Item name="first_name" label="First Name">
            <Input />
          </Form.Item>

          <Form.Item name="last_name" label="Last Name">
            <Input />
          </Form.Item>

          <Form.Item name="email" label="Email">
            <Input disabled />
          </Form.Item>

          <Form.Item label="Role">
            <Tag color="blue">{user?.role?.toUpperCase() ?? 'N/A'}</Tag>
          </Form.Item>

          <Divider />

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Save Changes
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </Flex>
  );
}

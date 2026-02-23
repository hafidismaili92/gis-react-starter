import { useEffect } from 'react';
import { Modal, Form, Input, Select } from 'antd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usersApi } from '@/api/users.api';
import { queryKeys } from '@/constants/queryKeys';
import { notify } from '@/services/notification.service';
import { Role, type User } from '@/types/auth.types';

interface UserFormModalProps {
  open: boolean;
  user: User | null;
  onClose: () => void;
}

export function UserFormModal({ open, user, onClose }: UserFormModalProps) {
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const isEditing = !!user;

  useEffect(() => {
    if (open && user) {
      form.setFieldsValue(user);
    } else if (open) {
      form.resetFields();
    }
  }, [open, user, form]);

  const mutation = useMutation({
    mutationFn: (values: Partial<User>) => {
      if (isEditing) {
        return usersApi.update(user.id, values);
      }
      // For creation, we'd use the Djoser endpoint - simplified here
      return usersApi.update('', values);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
      notify.success(isEditing ? 'User updated' : 'User created');
      onClose();
    },
    onError: () => notify.error('Failed to save user'),
  });

  return (
    <Modal
      title={isEditing ? 'Edit User' : 'Add User'}
      open={open}
      onCancel={onClose}
      onOk={() => form.submit()}
      confirmLoading={mutation.isPending}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={mutation.mutate}>
        <Form.Item
          name="first_name"
          label="First Name"
          rules={[{ required: true, message: 'Required' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="last_name"
          label="Last Name"
          rules={[{ required: true, message: 'Required' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Required' },
            { type: 'email', message: 'Invalid email' },
          ]}
        >
          <Input disabled={isEditing} />
        </Form.Item>

        <Form.Item
          name="role"
          label="Role"
          rules={[{ required: true, message: 'Required' }]}
          initialValue={Role.VIEWER}
        >
          <Select
            options={Object.values(Role).map((r) => ({
              value: r,
              label: r.charAt(0).toUpperCase() + r.slice(1),
            }))}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}

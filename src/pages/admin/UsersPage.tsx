import { useState } from 'react';
import { Table, Card, Tag, Button, Space, Typography, Popconfirm, Flex } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { usersApi } from '@/api/users.api';
import { queryKeys } from '@/constants/queryKeys';
import { notify } from '@/services/notification.service';
import { formatDate, fullName } from '@/utils/formatters';
import { Role, type User } from '@/types/auth.types';
import { UserFormModal } from './UserFormModal';
import { PermissionGate } from '@/components/common/PermissionGate';
import type { ColumnsType } from 'antd/es/table';

const roleColors: Record<Role, string> = {
  [Role.ADMIN]: 'red',
  [Role.MANAGER]: 'blue',
  [Role.OPERATOR]: 'green',
  [Role.VIEWER]: 'default',
};

export function UsersPage() {
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.users.all,
    queryFn: async () => {
      const { data } = await usersApi.list();
      return data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => usersApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
      notify.success('User deleted');
    },
    onError: () => notify.error('Failed to delete user'),
  });

  const columns: ColumnsType<User> = [
    {
      title: 'Name',
      key: 'name',
      render: (_, record) => fullName(record.first_name, record.last_name),
      responsive: ['sm'],
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role: Role) => <Tag color={roleColors[role]}>{role.toUpperCase()}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'is_active',
      key: 'is_active',
      render: (active: boolean) => (
        <Tag color={active ? 'success' : 'error'}>{active ? 'Active' : 'Inactive'}</Tag>
      ),
      responsive: ['md'],
    },
    {
      title: 'Created',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (date: string) => formatDate(date),
      responsive: ['lg'],
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <PermissionGate permission="users:update">
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={() => {
                setEditingUser(record);
                setModalOpen(true);
              }}
            />
          </PermissionGate>
          <PermissionGate permission="users:delete">
            <Popconfirm
              title="Delete this user?"
              onConfirm={() => deleteMutation.mutate(record.id)}
            >
              <Button size="small" danger icon={<DeleteOutlined />} />
            </Popconfirm>
          </PermissionGate>
        </Space>
      ),
    },
  ];

  return (
    <Flex vertical gap={16}>
      <Flex justify="space-between" align="center">
        <Typography.Title level={4} style={{ margin: 0 }}>
          User Management
        </Typography.Title>
        <PermissionGate permission="users:create">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingUser(null);
              setModalOpen(true);
            }}
          >
            Add User
          </Button>
        </PermissionGate>
      </Flex>

      <Card>
        <Table
          columns={columns}
          dataSource={data?.results ?? []}
          rowKey="id"
          loading={isLoading}
          pagination={{
            total: data?.count ?? 0,
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total ${total} users`,
          }}
          scroll={{ x: 600 }}
        />
      </Card>

      <UserFormModal
        open={modalOpen}
        user={editingUser}
        onClose={() => {
          setModalOpen(false);
          setEditingUser(null);
        }}
      />
    </Flex>
  );
}

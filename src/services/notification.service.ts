import { notification } from 'antd';

export const notify = {
  success: (message: string, description?: string) =>
    notification.success({ message, description, placement: 'topRight' }),

  error: (message: string, description?: string) =>
    notification.error({ message, description, placement: 'topRight' }),

  warning: (message: string, description?: string) =>
    notification.warning({ message, description, placement: 'topRight' }),

  info: (message: string, description?: string) =>
    notification.info({ message, description, placement: 'topRight' }),
};

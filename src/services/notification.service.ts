import { App } from 'antd';

let notificationApi: ReturnType<typeof App.useApp>['notification'] | null = null;

export function setNotificationApi(api: ReturnType<typeof App.useApp>['notification']) {
  notificationApi = api;
}

export const notify = {
  success: (title: string, description?: string) =>
    notificationApi?.success({ title, description, placement: 'topRight' }),

  error: (title: string, description?: string) =>
    notificationApi?.error({ title, description, placement: 'topRight' }),

  warning: (title: string, description?: string) =>
    notificationApi?.warning({ title, description, placement: 'topRight' }),

  info: (title: string, description?: string) =>
    notificationApi?.info({ title, description, placement: 'topRight' }),
};

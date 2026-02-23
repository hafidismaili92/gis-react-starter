import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ConfigProvider, App as AntApp } from 'antd';
import { AppRouter } from '@/routes';
import { lightTheme } from '@/styles/theme';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { setNotificationApi } from '@/services/notification.service';
import '@/styles/globals.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 30 * 1000,
    },
  },
});

function AppContent() {
  const { notification } = AntApp.useApp();

  useEffect(() => {
    setNotificationApi(notification);
  }, [notification]);

  return <AppRouter />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ConfigProvider theme={lightTheme}>
          <AntApp>
            <AppContent />
          </AntApp>
        </ConfigProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

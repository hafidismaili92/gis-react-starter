import { Spin, Flex } from 'antd';

interface LoadingSpinnerProps {
  tip?: string;
  fullScreen?: boolean;
}

export function LoadingSpinner({ tip = 'Loading...', fullScreen = false }: LoadingSpinnerProps) {
  if (fullScreen) {
    return (
      <Flex
        justify="center"
        align="center"
        style={{ width: '100%', height: '100vh' }}
      >
        <Spin size="large" tip={tip}>
          <div style={{ padding: 50 }} />
        </Spin>
      </Flex>
    );
  }

  return (
    <Flex justify="center" align="center" style={{ width: '100%', padding: 48 }}>
      <Spin size="large" tip={tip}>
        <div style={{ padding: 50 }} />
      </Spin>
    </Flex>
  );
}

import { Drawer, Switch, Slider, List, Typography, Button, Flex } from 'antd';
import { AppstoreOutlined, CloseOutlined } from '@ant-design/icons';
import { useMapStore } from '@/stores/mapStore';
import { useUIStore } from '@/stores/uiStore';
import { useBreakpoint } from '@/hooks/useBreakpoint';

export function LayerPanel() {
  const { layers, toggleLayerVisibility, setLayerOpacity } = useMapStore();
  const { layerPanelOpen, toggleLayerPanel } = useUIStore();
  const { isMobile } = useBreakpoint();

  return (
    <>
      {!layerPanelOpen && (
        <Button
          type="primary"
          icon={<AppstoreOutlined />}
          onClick={toggleLayerPanel}
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            zIndex: 100,
          }}
        >
          {!isMobile && 'Layers'}
        </Button>
      )}

      <Drawer
        title="Layers"
        placement="right"
        open={layerPanelOpen}
        onClose={toggleLayerPanel}
        mask={false}
        width={isMobile ? '80%' : 320}
        closeIcon={<CloseOutlined />}
        styles={{
          body: { padding: '8px 16px' },
          wrapper: { position: 'absolute' },
        }}
        getContainer={false}
      >
        {layers.length === 0 ? (
          <Typography.Text type="secondary">
            No layers available. Connect to GeoServer to load layers.
          </Typography.Text>
        ) : (
          <List
            dataSource={layers}
            renderItem={(layer) => (
              <List.Item style={{ padding: '12px 0' }}>
                <Flex vertical gap={8} style={{ width: '100%' }}>
                  <Flex justify="space-between" align="center">
                    <Typography.Text strong>{layer.name}</Typography.Text>
                    <Switch
                      size="small"
                      checked={layer.visible}
                      onChange={() => toggleLayerVisibility(layer.id)}
                    />
                  </Flex>
                  {layer.visible && (
                    <Flex align="center" gap={8}>
                      <Typography.Text type="secondary" style={{ fontSize: 12, minWidth: 50 }}>
                        Opacity
                      </Typography.Text>
                      <Slider
                        min={0}
                        max={1}
                        step={0.1}
                        value={layer.opacity}
                        onChange={(val) => setLayerOpacity(layer.id, val)}
                        style={{ flex: 1 }}
                      />
                    </Flex>
                  )}
                </Flex>
              </List.Item>
            )}
          />
        )}
      </Drawer>
    </>
  );
}

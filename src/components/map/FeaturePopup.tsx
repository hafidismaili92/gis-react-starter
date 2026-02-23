import { useEffect, useRef, useState } from 'react';
import Overlay from 'ol/Overlay';
import { Card, Descriptions, Typography } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { useMap } from '@/hooks/useMap';
import { useMapStore } from '@/stores/mapStore';
import { toLonLat, formatCoordinate } from '@/utils/mapUtils';
import type { Coordinate } from 'ol/coordinate';

export function FeaturePopup() {
  const map = useMap();
  const popupRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<Overlay | null>(null);
  const { selectedFeature, setSelectedFeature } = useMapStore();
  const [clickCoord, setClickCoord] = useState<Coordinate | null>(null);

  useEffect(() => {
    if (!popupRef.current) return;

    const overlay = new Overlay({
      element: popupRef.current,
      autoPan: { animation: { duration: 250 } },
      positioning: 'bottom-center',
      offset: [0, -10],
    });

    map.addOverlay(overlay);
    overlayRef.current = overlay;

    const handleClick = (evt: { coordinate: Coordinate }) => {
      const coord = evt.coordinate;
      const lonLat = toLonLat(coord);
      setClickCoord(lonLat);

      // Check for features at click location
      const features = map.getFeaturesAtPixel(map.getPixelFromCoordinate(coord));
      if (features && features.length > 0) {
        const feature = features[0];
        const props = feature.getProperties();
        delete props.geometry;
        setSelectedFeature({
          layerId: '',
          properties: props,
          geometry: null,
        });
        overlay.setPosition(coord);
      } else {
        setSelectedFeature(null);
        overlay.setPosition(undefined);
      }
    };

    map.on('singleclick', handleClick);

    return () => {
      map.un('singleclick', handleClick);
      map.removeOverlay(overlay);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map]);

  const handleClose = () => {
    setSelectedFeature(null);
    overlayRef.current?.setPosition(undefined);
  };

  return (
    <div ref={popupRef} style={{ position: 'absolute' }}>
      {selectedFeature && (
        <Card
          size="small"
          title="Feature Info"
          extra={<CloseOutlined onClick={handleClose} style={{ cursor: 'pointer' }} />}
          style={{ minWidth: 250, maxWidth: 350 }}
        >
          <Descriptions column={1} size="small">
            {clickCoord && (
              <Descriptions.Item label="Coordinates">
                <Typography.Text copyable style={{ fontSize: 12 }}>
                  {formatCoordinate(clickCoord)}
                </Typography.Text>
              </Descriptions.Item>
            )}
            {Object.entries(selectedFeature.properties).map(([key, value]) => (
              <Descriptions.Item key={key} label={key}>
                {String(value ?? 'N/A')}
              </Descriptions.Item>
            ))}
          </Descriptions>
        </Card>
      )}
    </div>
  );
}

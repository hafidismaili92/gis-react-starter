import { useEffect } from 'react';
import { MapContainer } from '@/components/map/MapContainer';
import { LayerPanel } from '@/components/map/LayerPanel';
import { FeaturePopup } from '@/components/map/FeaturePopup';
import { useGeoServerLayers } from '@/hooks/useGeoServerLayers';
import { useMapStore } from '@/stores/mapStore';

export function MapPage() {
  const { data: geoLayers } = useGeoServerLayers();
  const setLayers = useMapStore((s) => s.setLayers);

  useEffect(() => {
    if (geoLayers) setLayers(geoLayers);
  }, [geoLayers, setLayers]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <MapContainer>
        <LayerPanel />
        <FeaturePopup />
      </MapContainer>
    </div>
  );
}

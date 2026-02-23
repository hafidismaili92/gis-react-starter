import { useRef, useEffect, useState, type ReactNode } from 'react';
import OlMap from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import TileWMS from 'ol/source/TileWMS';
import VectorTileLayer from 'ol/layer/VectorTile';
import VectorTileSource from 'ol/source/VectorTile';
import MVT from 'ol/format/MVT';
import { ScaleLine, defaults as defaultControls } from 'ol/control';
import { MapContext } from '@/hooks/useMap';
import { useMapStore } from '@/stores/mapStore';
import { MAP_DEFAULTS } from '@/constants/mapDefaults';
import { ENDPOINTS } from '@/api/endpoints';
import 'ol/ol.css';
import '@/styles/map.css';

interface MapContainerProps {
  children?: ReactNode;
}

export function MapContainer({ children }: MapContainerProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapInstance, setMapInstance] = useState<OlMap | null>(null);
  const { layers, setCenter, setZoom } = useMapStore();

  // Initialize map once
  useEffect(() => {
    if (!mapRef.current) return;

    const map = new OlMap({
      target: mapRef.current,
      controls: defaultControls().extend([new ScaleLine({ units: 'metric' })]),
      layers: [
        new TileLayer({
          source: new OSM(),
          properties: { id: 'osm-base' },
        }),
      ],
      view: new View({
        center: MAP_DEFAULTS.center,
        zoom: MAP_DEFAULTS.zoom,
        minZoom: MAP_DEFAULTS.minZoom,
        maxZoom: MAP_DEFAULTS.maxZoom,
      }),
    });

    map.getView().on('change:center', () => {
      const center = map.getView().getCenter();
      if (center) setCenter(center);
    });
    map.getView().on('change:resolution', () => {
      setZoom(map.getView().getZoom() ?? MAP_DEFAULTS.zoom);
    });

    setMapInstance(map);

    return () => {
      map.setTarget(undefined);
      map.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync Zustand layers -> OL layers
  useEffect(() => {
    if (!mapInstance) return;

    const olLayers = mapInstance.getLayers().getArray();
    olLayers
      .filter((l) => l.get('id') !== 'osm-base')
      .forEach((l) => mapInstance.removeLayer(l));

    layers.forEach((layerConfig) => {
      if (!layerConfig.visible) return;

      if (layerConfig.type === 'wms') {
        const wmsLayer = new TileLayer({
          source: new TileWMS({
            url: ENDPOINTS.GEOSERVER.WMS,
            params: {
              LAYERS: `${layerConfig.workspace}:${layerConfig.name}`,
              TILED: true,
              FORMAT: 'image/png',
            },
            serverType: 'geoserver',
          }),
          opacity: layerConfig.opacity,
          properties: { id: layerConfig.id },
        });
        mapInstance.addLayer(wmsLayer);
      } else if (layerConfig.type === 'vectortile') {
        const vtLayer = new VectorTileLayer({
          source: new VectorTileSource({
            format: new MVT(),
            url:
              `${import.meta.env.VITE_GEOSERVER_URL}/gwc/service/tms/1.0.0/` +
              `${layerConfig.workspace}:${layerConfig.name}` +
              `@EPSG:3857@pbf/{z}/{x}/{-y}.pbf`,
          }),
          opacity: layerConfig.opacity,
          properties: { id: layerConfig.id },
        });
        mapInstance.addLayer(vtLayer);
      }
    });
  }, [mapInstance, layers]);

  return (
    <MapContext value={mapInstance}>
      <div ref={mapRef} className="map-container" />
      {mapInstance && children}
    </MapContext>
  );
}

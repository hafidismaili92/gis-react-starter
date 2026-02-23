import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Coordinate } from 'ol/coordinate';
import type { LayerConfig, SelectedFeature } from '@/types/map.types';
import { MAP_DEFAULTS } from '@/constants/mapDefaults';

interface MapState {
  center: Coordinate;
  zoom: number;
  layers: LayerConfig[];
  selectedFeature: SelectedFeature | null;
  activeDrawTool: 'Point' | 'LineString' | 'Polygon' | null;

  setCenter: (center: Coordinate) => void;
  setZoom: (zoom: number) => void;
  setLayers: (layers: LayerConfig[]) => void;
  toggleLayerVisibility: (layerId: string) => void;
  setLayerOpacity: (layerId: string, opacity: number) => void;
  setSelectedFeature: (feature: SelectedFeature | null) => void;
  setActiveDrawTool: (tool: 'Point' | 'LineString' | 'Polygon' | null) => void;
}

export const useMapStore = create<MapState>()(
  devtools(
    (set) => ({
      center: MAP_DEFAULTS.center,
      zoom: MAP_DEFAULTS.zoom,
      layers: [],
      selectedFeature: null,
      activeDrawTool: null,

      setCenter: (center) => set({ center }),
      setZoom: (zoom) => set({ zoom }),
      setLayers: (layers) => set({ layers }),

      toggleLayerVisibility: (layerId) =>
        set((state) => ({
          layers: state.layers.map((l) =>
            l.id === layerId ? { ...l, visible: !l.visible } : l,
          ),
        })),

      setLayerOpacity: (layerId, opacity) =>
        set((state) => ({
          layers: state.layers.map((l) => (l.id === layerId ? { ...l, opacity } : l)),
        })),

      setSelectedFeature: (feature) => set({ selectedFeature: feature }),
      setActiveDrawTool: (tool) => set({ activeDrawTool: tool }),
    }),
    { name: 'MapStore' },
  ),
);

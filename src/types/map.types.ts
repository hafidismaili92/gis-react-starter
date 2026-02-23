import type { Coordinate } from 'ol/coordinate';

export interface LayerConfig {
  id: string;
  name: string;
  workspace: string;
  type: 'wms' | 'wfs' | 'vectortile';
  visible: boolean;
  opacity: number;
  minZoom?: number;
  maxZoom?: number;
  style?: string;
}

export interface MapViewState {
  center: Coordinate;
  zoom: number;
  rotation: number;
}

export interface SelectedFeature {
  layerId: string;
  properties: Record<string, unknown>;
  geometry: unknown;
}

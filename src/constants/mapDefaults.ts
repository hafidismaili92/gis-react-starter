import { fromLonLat } from 'ol/proj';

export const MAP_DEFAULTS = {
  center: fromLonLat([-98.5795, 39.8283]),
  zoom: 5,
  minZoom: 2,
  maxZoom: 20,
  projection: 'EPSG:3857' as const,
};

export const GEOSERVER_WORKSPACE = 'energy';

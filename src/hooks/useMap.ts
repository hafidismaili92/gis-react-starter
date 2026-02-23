import { createContext, useContext } from 'react';
import type OlMap from 'ol/Map';

export const MapContext = createContext<OlMap | null>(null);

export function useMap(): OlMap {
  const map = useContext(MapContext);
  if (!map) {
    throw new Error('useMap must be used within a MapProvider (MapContainer)');
  }
  return map;
}

import axios from 'axios';
import { ENDPOINTS } from './endpoints';
import type { GeoServerLayer } from '@/types/geoserver.types';

const geoserverRest = axios.create({
  timeout: 10000,
});

export const geoserverApi = {
  getLayers: () =>
    geoserverRest.get<{ layers: { layer: GeoServerLayer[] } }>(ENDPOINTS.GEOSERVER.REST_LAYERS),
};

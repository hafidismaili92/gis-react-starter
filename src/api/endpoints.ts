const BASE = import.meta.env.VITE_API_URL;
const GS = import.meta.env.VITE_GEOSERVER_URL;

export const ENDPOINTS = {
  AUTH: {
    LOGIN: `${BASE}/auth/jwt/create/`,
    REFRESH: `${BASE}/auth/jwt/refresh/`,
    VERIFY: `${BASE}/auth/jwt/verify/`,
    ME: `${BASE}/auth/users/me/`,
    USERS: `${BASE}/auth/users/`,
    RESET_PASSWORD: `${BASE}/auth/users/reset_password/`,
  },
  USERS: {
    LIST: `${BASE}/users/`,
    DETAIL: (id: string) => `${BASE}/users/${id}/`,
  },
  GEOSERVER: {
    WMS: `${GS}/wms`,
    WFS: `${GS}/wfs`,
    WMTS: `${GS}/gwc/service/wmts`,
    REST_LAYERS: `${GS}/rest/layers.json`,
  },
} as const;

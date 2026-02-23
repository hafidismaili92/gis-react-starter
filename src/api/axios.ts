import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/stores/authStore';

// ============================================================
// Axios instance for real API calls (GeoServer, future backend).
// Auth is currently mocked - when connecting to a real backend,
// uncomment the 401 refresh interceptor below.
// ============================================================

const api = axios.create({
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// Request interceptor: attach access token
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// TODO: Uncomment when connecting to a real backend with JWT refresh
// api.interceptors.response.use(
//   (response) => response,
//   async (error: AxiosError) => {
//     const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;
//       try {
//         const refreshToken = useAuthStore.getState().refreshToken;
//         if (!refreshToken) throw new Error('No refresh token');
//         const { data } = await axios.post(
//           `${import.meta.env.VITE_API_URL}/auth/jwt/refresh/`,
//           { refresh: refreshToken },
//         );
//         useAuthStore.getState().setTokens(data.access, refreshToken);
//         originalRequest.headers.Authorization = `Bearer ${data.access}`;
//         return api(originalRequest);
//       } catch (refreshError) {
//         useAuthStore.getState().logout();
//         window.location.href = '/login';
//         return Promise.reject(refreshError);
//       }
//     }
//     return Promise.reject(error);
//   },
// );

export default api;

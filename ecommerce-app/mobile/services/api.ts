import axios from 'axios';
import { tokenService } from './tokenService';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use(async (config) => {
  const token = await tokenService.getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refreshToken = await tokenService.getRefreshToken();
      if (refreshToken) {
        try {
          const { data } = await axios.post(
            `${process.env.EXPO_PUBLIC_API_BASE_URL}/auth/refresh`,
            { refreshToken }
          );
          await tokenService.setAccessToken(data.accessToken);
          original.headers.Authorization = `Bearer ${data.accessToken}`;
          return api(original);
        } catch {
          await tokenService.clearTokens();
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;

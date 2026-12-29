
import axios from 'axios';

const rawApiUrl = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'
).replace(/\/+$/, '');

const baseURL = rawApiUrl.endsWith('/api/v1') ? rawApiUrl : `${rawApiUrl}/api/v1`;

const api = axios.create({
  baseURL,
  timeout: 15000,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
  (config) => {
    let token = localStorage.getItem('gym_token');
    if (!token) {
      try {
        const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
        token = storedUser?.token || null;
      } catch {
        token = null;
      }
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';
    const isAuthRequest =
      requestUrl.includes('/auth/login') ||
      requestUrl.includes('/auth/register') ||
      requestUrl.includes('/auth/me');

    if (status === 401 && !isAuthRequest && localStorage.getItem('gym_token')) {
      localStorage.removeItem('gym_token');
      localStorage.removeItem('gym_user');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
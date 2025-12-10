import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (data) => {
    return apiClient.post('/auth/register', data);
  },
  login: (data) => {
    return apiClient.post('/auth/login', data);
  },
};

export const predictionService = {
  predict: (data) => {
    return apiClient.post('/api/predict', data);
  },
  getHistory: (page = 1) => {
    return apiClient.get('/user/history', {
      params: { page }
    });
  },
};

export const userService = {
  getDashboard: () => {
    return apiClient.get('/user/dashboard');
  },
  getProfile: () => {
    return apiClient.get('/user/profile');
  },
  getHistory: (page = 1) => {
    return apiClient.get('/user/history', {
      params: { page }
    });
  },
};

export default apiClient;

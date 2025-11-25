import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token em todas requisições
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const authAPI = {
  register: (email: string, username: string, password: string) =>
    api.post('/auth/register', { email, username, password }),

  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),

  getProfile: () =>
    api.get('/auth/profile'),
};

// Characters
export const characterAPI = {
  create: (data: any) =>
    api.post('/characters', data),

  getAll: () =>
    api.get('/characters'),

  getOne: (id: string) =>
    api.get(`/characters/${id}`),

  update: (id: string, data: any) =>
    api.put(`/characters/${id}`, data),

  cultivate: (id: string) =>
    api.post(`/characters/${id}/cultivate`),

  delete: (id: string) =>
    api.delete(`/characters/${id}`),
};

export default api;

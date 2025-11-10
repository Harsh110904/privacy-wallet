import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me')
};

export const credentialAPI = {
  issue: (data: any) => api.post('/credentials', data),
  getAll: () => api.get('/credentials'),
  revoke: (id: string) => api.patch(`/credentials/${id}/revoke`)
};

export const verificationAPI = {
  createRequest: (data: any) => api.post('/verification/request', data),
  getRequests: () => api.get('/verification/requests'),
  submitProof: (data: any) => api.post('/verification/submit-proof', data)
};

export default api;

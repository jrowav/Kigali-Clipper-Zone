import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const appointmentAPI = {
  create: (data) => api.post('/appointments', data),
  getAll: () => api.get('/appointments'),
  getById: (id) => api.get(`/appointments/${id}`),
  updateStatus: (id, status) => api.put(`/appointments/${id}`, { status }),
  delete: (id) => api.delete(`/appointments/${id}`),
};

export const servicesAPI = {
  getAll: () => api.get('/services'),
  getById: (id) => api.get(`/services/${id}`),
};

export const testimonialsAPI = {
  getAll: () => api.get('/testimonials'),
};

export const barbersAPI = {
  getAll: () => api.get('/barbers'),
};

export const checkHealth = () => api.get('/health');

export default api;

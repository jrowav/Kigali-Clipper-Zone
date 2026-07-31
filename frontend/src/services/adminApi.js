import { adminApi } from '../context/AuthContext';

export const adminDashboardAPI = {
  getStats: () => adminApi.get('/dashboard/stats'),
  getAppointmentsByDate: (start, end) =>
    adminApi.get('/dashboard/appointments-by-date', { params: { start, end } }),
  getDailyReport: () => adminApi.get('/dashboard/daily-report'),
};

export const adminAppointmentAPI = {
  getAll: (params) => adminApi.get('/appointments', { params }),
  getById: (id) => adminApi.get(`/appointments/${id}`),
  updateStatus: (id, status) => adminApi.put(`/appointments/${id}/status`, { status }),
  delete: (id) => adminApi.delete(`/appointments/${id}`),
};

export const adminCustomerAPI = {
  getAll: (params) => adminApi.get('/customers', { params }),
  getByPhone: (phone) => adminApi.get(`/customers/${encodeURIComponent(phone)}`),
};

export const adminSettingsAPI = {
  get: () => adminApi.get('/settings'),
  update: (data) => adminApi.put('/settings', data),
};

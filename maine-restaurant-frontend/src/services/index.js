import api from './api';

export const menuService = {
  getAll: (category) => api.get(`/menu${category ? `?category=${category}` : ''}`),
  getById: (id) => api.get(`/menu/${id}`),
  create: (data) => api.post('/menu', data),
  update: (id, data) => api.put(`/menu/${id}`, data),
  delete: (id) => api.delete(`/menu/${id}`),
  seed: () => api.post('/menu/seed')
};

export const orderService = {
  create: (data) => api.post('/orders', data),
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
  getByEmail: (email) => api.get(`/orders/user/${email}`),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  updatePayment: (id, status, paymentId) => api.put(`/orders/${id}/payment`, { status, paymentId })
};

export const paymentService = {
  createIntent: (amount, orderId) => api.post('/payment/create-intent', { amount, orderId }),
  getConfig: () => api.get('/payment/config')
};

export const authService = {
  login: (data) => api.post('/auth/admin/login', data),
  logout: () => { localStorage.removeItem('adminToken'); localStorage.removeItem('adminInfo'); }
};

export const userAuthService = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  getMe: () => api.get('/auth/me'),
  logout: () => { localStorage.removeItem('userToken'); localStorage.removeItem('userInfo'); }
};

export const reservationService = {
  create: (data) => api.post('/reservations', data),
  getAll: () => api.get('/reservations'),
  updateStatus: (id, status) => api.put(`/reservations/${id}/status`, { status })
};

export const contactService = {
  create: (data) => api.post('/contact', data),
  getAll: () => api.get('/contact'),
  updateStatus: (id, status) => api.put(`/contact/${id}/status`, { status })
};
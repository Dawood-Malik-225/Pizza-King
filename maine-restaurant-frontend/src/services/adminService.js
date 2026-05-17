import api from './api';

export const loginAdmin = async (credentials) => {
  const response = await api.post('/admin/login', credentials);
  return response.data;
};

export const registerAdmin = async (adminData) => {
  const response = await api.post('/admin/register', adminData);
  return response.data;
};

export const getAdminProfile = async () => {
  const response = await api.get('/admin/profile');
  return response.data;
};
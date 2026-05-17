import api from './api';

export const getAllMenuItems = async () => {
  const response = await api.get('/menu');
  return response.data;
};

export const getMenuByCategory = async (category) => {
  const response = await api.get(`/menu/category/${category}`);
  return response.data;
};

export const getMenuItem = async (id) => {
  const response = await api.get(`/menu/${id}`);
  return response.data;
};

export const createMenuItem = async (menuData) => {
  const formData = new FormData();
  Object.keys(menuData).forEach(key => {
    formData.append(key, menuData[key]);
  });
  const response = await api.post('/menu', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const updateMenuItem = async (id, menuData) => {
  const formData = new FormData();
  Object.keys(menuData).forEach(key => {
    formData.append(key, menuData[key]);
  });
  const response = await api.put(`/menu/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

export const deleteMenuItem = async (id) => {
  const response = await api.delete(`/menu/${id}`);
  return response.data;
};
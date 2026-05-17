import api from './api';

export const getAllContacts = async () => {
  const response = await api.get('/contact');
  return response.data;
};

export const getContact = async (id) => {
  const response = await api.get(`/contact/${id}`);
  return response.data;
};

export const createContact = async (contactData) => {
  const response = await api.post('/contact', contactData);
  return response.data;
};

export const updateContact = async (id, data) => {
  const response = await api.put(`/contact/${id}`, data);
  return response.data;
};

export const deleteContact = async (id) => {
  const response = await api.delete(`/contact/${id}`);
  return response.data;
};
import api from './api';

export const getAllReservations = async () => {
  const response = await api.get('/reservations');
  return response.data;
};

export const getReservation = async (id) => {
  const response = await api.get(`/reservations/${id}`);
  return response.data;
};

export const createReservation = async (reservationData) => {
  const response = await api.post('/reservations', reservationData);
  return response.data;
};

export const updateReservation = async (id, data) => {
  const response = await api.put(`/reservations/${id}`, data);
  return response.data;
};

export const deleteReservation = async (id) => {
  const response = await api.delete(`/reservations/${id}`);
  return response.data;
};

export const getAvailableSlots = async (date) => {
  const response = await api.get(`/reservations/available-slots?date=${date}`);
  return response.data;
};
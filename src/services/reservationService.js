import api from './api';

const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const createReservation = async (reservationData, token) => {
  const response = await api.post('/reservations', reservationData, authHeader(token));
  return response.data;
};

export const getMyReservations = async (token) => {
  const response = await api.get('/reservations/mine', authHeader(token));
  return response.data;
};

export const getRestaurantReservations = async (token) => {
  const response = await api.get('/reservations/restaurant', authHeader(token));
  return response.data;
};

export const updateReservationStatus = async (reservationId, status, token) => {
  const response = await api.put(`/reservations/${reservationId}/status`, { status }, authHeader(token));
  return response.data;
};
export const cancelReservation = async (reservationId, token) => {
  const response = await api.put(`/reservations/${reservationId}/cancel`, {}, authHeader(token));
  return response.data;
};
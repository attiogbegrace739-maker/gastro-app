import api from './api';

const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const getMyNotifications = async (token) => {
  const response = await api.get('/notifications/mine', authHeader(token));
  return response.data;
};

export const markAsRead = async (notificationId, token) => {
  const response = await api.put(`/notifications/${notificationId}/read`, {}, authHeader(token));
  return response.data;
};

export const markAllAsRead = async (token) => {
  const response = await api.put('/notifications/read-all', {}, authHeader(token));
  return response.data;
};
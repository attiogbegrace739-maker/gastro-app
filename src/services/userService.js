import api from './api';

const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const getAllUsers = async (token) => {
  const response = await api.get('/users', authHeader(token));
  return response.data;
};

export const toggleUserStatus = async (userId, status, token) => {
  const response = await api.put(`/users/${userId}/status`, { status }, authHeader(token));
  return response.data;
};

export const deleteUser = async (userId, token) => {
  const response = await api.delete(`/users/${userId}`, authHeader(token));
  return response.data;
};
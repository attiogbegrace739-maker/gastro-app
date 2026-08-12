import api from './api';

const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const createOrder = async (orderData, token) => {
  const response = await api.post('/orders', orderData, authHeader(token));
  return response.data;
};

export const getMyOrders = async (token) => {
  const response = await api.get('/orders/mine', authHeader(token));
  return response.data;
};

export const getRestaurantOrders = async (token) => {
  const response = await api.get('/orders/restaurant', authHeader(token));
  return response.data;
};

export const getAvailableOrders = async (token) => {
  const response = await api.get('/orders/available', authHeader(token));
  return response.data;
};

export const getMyDeliveries = async (token) => {
  const response = await api.get('/orders/delivery/mine', authHeader(token));
  return response.data;
};

export const getDeliveryHistory = async (token) => {
  const response = await api.get('/orders/delivery/history', authHeader(token));
  return response.data;
};

export const getAllOrders = async (token) => {
  const response = await api.get('/orders/all', authHeader(token));
  return response.data;
};

export const updateOrderStatus = async (orderId, status, token) => {
  const response = await api.put(`/orders/${orderId}/status`, { status }, authHeader(token));
  return response.data;
};

export const assignDelivery = async (orderId, token) => {
  const response = await api.put(`/orders/${orderId}/assign`, {}, authHeader(token));
  return response.data;
};
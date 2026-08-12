import api from './api';

const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const getMyStocks = async (token) => {
  const response = await api.get('/stocks', authHeader(token));
  return response.data;
};

export const createStock = async (stockData, token) => {
  const response = await api.post('/stocks', stockData, authHeader(token));
  return response.data;
};

export const updateStock = async (id, stockData, token) => {
  const response = await api.put(`/stocks/${id}`, stockData, authHeader(token));
  return response.data;
};

export const deleteStock = async (id, token) => {
  const response = await api.delete(`/stocks/${id}`, authHeader(token));
  return response.data;
};
import api from './api';

const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const getMyCategories = async (token) => {
  const response = await api.get('/categories', authHeader(token));
  return response.data;
};

export const createCategory = async (name, token) => {
  const response = await api.post('/categories', { name }, authHeader(token));
  return response.data;
};

export const deleteCategory = async (id, token) => {
  const response = await api.delete(`/categories/${id}`, authHeader(token));
  return response.data;
};
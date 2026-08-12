import api from './api';

export const getMyDishes = async (token) => {
  const response = await api.get('/dishes', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const createDish = async (dishData, token) => {
  const response = await api.post('/dishes', dishData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const updateDish = async (id, dishData, token) => {
  const response = await api.put(`/dishes/${id}`, dishData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const deleteDish = async (id, token) => {
  const response = await api.delete(`/dishes/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
export const getAllDishes = async () => {
  const response = await api.get('/dishes/all');
  return response.data;
};
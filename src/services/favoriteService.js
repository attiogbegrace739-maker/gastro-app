import api from './api';

const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const getMyFavorites = async (token) => {
  const response = await api.get('/favorites/mine', authHeader(token));
  return response.data;
};

export const checkFavorite = async (restaurantId, token) => {
  const response = await api.get(`/favorites/check/${restaurantId}`, authHeader(token));
  return response.data;
};

export const addFavorite = async (restaurantId, token) => {
  const response = await api.post('/favorites', { restaurant_id: restaurantId }, authHeader(token));
  return response.data;
};

export const removeFavorite = async (favoriteId, token) => {
  const response = await api.delete(`/favorites/${favoriteId}`, authHeader(token));
  return response.data;
};
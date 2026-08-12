import api from './api';

const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const getRestaurantHours = async (restaurantId) => {
  const response = await api.get(`/opening-hours/restaurant/${restaurantId}`);
  return response.data;
};

export const getMyHours = async (token) => {
  const response = await api.get('/opening-hours/mine', authHeader(token));
  return response.data;
};

export const saveHours = async (days, token) => {
  const response = await api.post('/opening-hours', { days }, authHeader(token));
  return response.data;
};
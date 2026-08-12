import api from './api';

export const getAllRestaurants = async () => {
  const response = await api.get('/restaurants');
  return response.data;
};

export const getRestaurantById = async (id) => {
  const response = await api.get(`/restaurants/${id}`);
  return response.data;
};

export const getMyRestaurant = async (token) => {
  const response = await api.get('/restaurants/mine', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const createRestaurant = async (restaurantData, token) => {
  const response = await api.post('/restaurants', restaurantData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const updateRestaurant = async (id, restaurantData, token) => {
  const response = await api.put(`/restaurants/${id}`, restaurantData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
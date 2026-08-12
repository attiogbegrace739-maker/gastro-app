import api from './api';

const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const getRestaurantReviews = async (restaurantId) => {
  const response = await api.get(`/reviews/restaurant/${restaurantId}`);
  return response.data;
};

export const createReview = async (reviewData, token) => {
  const response = await api.post('/reviews', reviewData, authHeader(token));
  return response.data;
};

export const checkMyReview = async (restaurantId, token) => {
  const response = await api.get(`/reviews/mine/${restaurantId}`, authHeader(token));
  return response.data;
};
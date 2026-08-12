import api from './api';

const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const createCheckoutSession = async (items, deliveryFee, restaurantId, address, token) => {
  const response = await api.post(
    '/payments/create-checkout-session',
    {
      items,
      delivery_fee: deliveryFee,
      restaurant_id: restaurantId,
      address,
      origin: window.location.origin,
    },
    authHeader(token)
  );
  return response.data;
};

export const verifyPaymentSession = async (sessionId, token) => {
  const response = await api.get(`/payments/verify-session/${sessionId}`, authHeader(token));
  return response.data;
};
const API_BASE = 'http://localhost:8080/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    ...options
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Request failed');
  }

  return response.json();
}

export const fetchMenuItems = () => request('/menu-items');

export const createMenuItem = (payload) =>
  request('/menu-items', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

export const fetchOrders = () => request('/orders');

export const createOrder = (payload) =>
  request('/orders', {
    method: 'POST',
    body: JSON.stringify(payload)
  });

export const markOrderReady = (orderId) =>
  request(`/orders/${orderId}/ready`, {
    method: 'PATCH'
  });

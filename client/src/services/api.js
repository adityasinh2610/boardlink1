const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const request = async (path, options = {}) => {
  const token = localStorage.getItem('boardlink_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
};

export const fetchHealth = () => request('/health');

export const loginUser = (credentials) =>
  request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });

export const registerUser = (payload) =>
  request('/auth/register', { method: 'POST', body: JSON.stringify(payload) });

export const fetchBoards = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return request(`/boards${query ? `?${query}` : ''}`);
};

export const createBoard = (payload) =>
  request('/boards', { method: 'POST', body: JSON.stringify(payload) });

export const updateBoard = (id, payload) =>
  request(`/boards/${id}`, { method: 'PATCH', body: JSON.stringify(payload) });

export const deleteBoard = (id) =>
  request(`/boards/${id}`, { method: 'DELETE' });

export const fetchReservations = () => request('/reservations');

export const createReservation = (payload) =>
  request('/reservations', { method: 'POST', body: JSON.stringify(payload) });

export const cancelReservation = (id) =>
  request(`/reservations/${id}/cancel`, { method: 'PATCH' });

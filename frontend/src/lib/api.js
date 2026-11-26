import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// --- Rooms ---
export const fetchRooms = (params = {}) =>
  api.get('/rooms', { params }).then((r) => r.data.data);

export const fetchRoom = (slug) =>
  api.get(`/rooms/${slug}`).then((r) => r.data.data);

export const fetchAvailability = (roomId, params = {}) =>
  api.get(`/rooms/${roomId}/availability`, { params }).then((r) => r.data.data);

// --- Bookings ---
export const createBooking = (payload) =>
  api.post('/bookings', payload).then((r) => r.data);

export const fetchBooking = (reference) =>
  api.get(`/bookings/${reference}`).then((r) => r.data.data);

export default api;

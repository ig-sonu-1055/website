import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);
export const getMe = (token) => api.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } });
export const getMovies = () => api.get('/movies');
// Add more API calls as needed

export default api;

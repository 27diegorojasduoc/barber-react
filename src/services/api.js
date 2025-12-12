import axios from 'axios';

// Ajusta el baseURL según tus controladores.
// Si tienes @RequestMapping("/api") en tu backend, esto está bien:
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

// Interceptor: antes de cada request, agrega Authorization: Bearer <token>
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

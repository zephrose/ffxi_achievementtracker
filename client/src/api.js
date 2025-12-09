import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '' // vite proxy will forward /api to server
});

export default api;

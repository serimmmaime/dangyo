import axios from 'axios';
import { API_BASE_URL, JWT_TOKEN } from '@env';

const baseURL = API_BASE_URL;

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${JWT_TOKEN}`,
  },
});

export default api;
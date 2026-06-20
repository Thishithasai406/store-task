import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
});

export const registerUser = async (credentials) => {
  const response = await api.post('/register', credentials);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post('/login', credentials);
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post('/logout');
  return response.data;
};

export const fetchProducts = async () => {
  const response = await axios.get('https://fakestoreapi.com/products');
  return response.data;
};

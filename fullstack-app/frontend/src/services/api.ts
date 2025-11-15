import axios from 'axios';
import { AuthResponse, RegisterData, LoginData, Product, ProductData } from '../types';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data: RegisterData) => api.post<AuthResponse>('/auth/register', data),
  login: (data: LoginData) => api.post<AuthResponse>('/auth/login', data),
};

export const productAPI = {
  getAll: () => api.get<{ products: Product[] }>('/products'),
  getById: (id: number) => api.get<{ product: Product }>(`/products/${id}`),
  getMyProducts: () => api.get<{ products: Product[] }>('/products/my-products'),
  create: (data: ProductData) => api.post<{ message: string; product: Product }>('/products', data),
  update: (id: number, data: Partial<ProductData>) => 
    api.put<{ message: string; product: Product }>(`/products/${id}`, data),
  delete: (id: number) => api.delete<{ message: string }>(`/products/${id}`),
};

export default api;

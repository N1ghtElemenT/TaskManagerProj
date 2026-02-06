import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { AuthRequest, AuthResponse } from '../types';

const API_BASE_URL = (import.meta.env.VITE_API_URL as string) || 'http://localhost:5000/api';

class ApiService {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Set up interceptors
    this.setupInterceptors();

    // Load token from localStorage
    this.token = localStorage.getItem('token');
    if (this.token) {
      this.setAuthHeader();
    }
  }

  private setupInterceptors() {
    this.client.interceptors.request.use(
      config => {
        if (this.token) {
          config.headers.Authorization = `Bearer ${this.token}`;
        }
        return config;
      },
      error => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      response => response,
      error => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
    this.setAuthHeader();
  }

  private setAuthHeader() {
    if (this.token) {
      this.client.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
    }
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
    delete this.client.defaults.headers.common['Authorization'];
  }

  // Auth endpoints
  async register(data: AuthRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/register', data);
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    return response.data;
  }

  async login(data: AuthRequest): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>('/auth/login', data);
    if (response.data.token) {
      this.setToken(response.data.token);
    }
    return response.data;
  }

  // Todo endpoints
  async getTodos() {
    const response = await this.client.get('/todo');
    return response.data;
  }

  async getTodoById(id: number) {
    const response = await this.client.get(`/todo/${id}`);
    return response.data;
  }

  async getTodosByCategory(category: string) {
    const response = await this.client.get(`/todo/category/${category}`);
    return response.data;
  }

  async createTodo(data: any) {
    const response = await this.client.post('/todo', data);
    return response.data;
  }

  async updateTodo(id: number, data: any) {
    const response = await this.client.put(`/todo/${id}`, data);
    return response.data;
  }

  async deleteTodo(id: number) {
    await this.client.delete(`/todo/${id}`);
  }
}

export default new ApiService();
